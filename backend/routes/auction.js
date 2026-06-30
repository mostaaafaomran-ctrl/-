const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Auction = require('../models/Auction');
const User = require('../models/User');
const Item = require('../models/Item');

// @route   GET api/auction
router.get('/', async (req, res) => {
  try {
    const auctions = await Auction.find({ status: 'active' }).populate('item').populate('seller', 'username');
    res.json(auctions);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   POST api/auction/list
router.post('/list', auth, async (req, res) => {
  const { itemId, startPrice, durationHours } = req.body;

  // SECURITY FIX: Validate startPrice and durationHours are positive finite numbers
  if (!Number.isFinite(startPrice) || startPrice <= 0 || !Number.isFinite(durationHours) || durationHours <= 0) {
    return res.status(400).json({ msg: 'Invalid price or duration' });
  }

  try {
    const user = await User.findById(req.user.id);
    const itemIndex = user.inventory.findIndex(i => i.item.toString() === itemId);
    if (itemIndex === -1) return res.status(400).json({ msg: 'Item not in inventory' });

    const auction = new Auction({
      seller: req.user.id,
      item: itemId,
      startPrice,
      currentBid: startPrice,
      endTime: new Date(Date.now() + durationHours * 3600000)
    });

    // Remove item from user inventory for the duration of auction
    user.inventory.splice(itemIndex, 1);
    await user.save();
    await auction.save();

    res.json(auction);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   POST api/auction/bid/:id
router.post('/bid/:id', auth, async (req, res) => {
  const { amount } = req.body;

  // SECURITY FIX: Validate amount is a positive finite number
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ msg: 'Invalid bid amount' });
  }

  try {
    const auction = await Auction.findById(req.params.id);
    if (!auction || auction.status !== 'active') return res.status(404).json({ msg: 'Auction not active' });
    if (new Date() > auction.endTime) {
        auction.status = 'ended';
        await auction.save();
        return res.status(400).json({ msg: 'Auction has ended' });
    }

    if (amount <= auction.currentBid) return res.status(400).json({ msg: 'Bid must be higher than current bid' });

    const bidder = await User.findById(req.user.id);
    if (bidder.coins < amount) return res.status(400).json({ msg: 'Insufficient coins' });

    // Refund previous bidder
    if (auction.highestBidder) {
      const prevBidder = await User.findById(auction.highestBidder);
      if (prevBidder) {
        prevBidder.coins += auction.currentBid;
        await prevBidder.save();
      }
    }

    bidder.coins -= amount;
    await bidder.save();

    auction.currentBid = amount;
    auction.highestBidder = req.user.id;
    await auction.save();

    res.json(auction);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
