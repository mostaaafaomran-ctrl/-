const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// @route   GET api/user/me
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password').populate('inventory.item');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/user/daily
router.post('/daily', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const now = new Date();
    if (user.lastDaily && now - user.lastDaily < 24 * 60 * 60 * 1000) {
      return res.status(400).json({ msg: 'Daily reward already claimed' });
    }
    user.coins += user.vip ? 150 : 50; // VIP bonus
    user.lastDaily = now;
    await user.save();
    res.json({ coins: user.coins, msg: user.vip ? 'Claimed 150 coins (VIP)!' : 'Claimed 50 coins!' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   GET api/user/leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const users = await User.find().sort({ coins: -1 }).limit(10).select('username coins level');
    res.json(users);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   POST api/user/equip/:id
router.post('/equip/:id', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const item = user.inventory.id(req.params.id);
        if (!item) return res.status(404).json({ msg: 'Item not found' });

        item.equipped = !item.equipped;
        await user.save();
        res.json(user.inventory);
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route   POST api/user/purchase-coins
router.post('/purchase-coins', auth, async (req, res) => {
    const { pack } = req.body; // e.g., 'small', 'medium', 'large'
    try {
        const user = await User.findById(req.user.id);
        let amount = 0;
        if (pack === 'small') amount = 500;
        else if (pack === 'medium') amount = 1500;
        else if (pack === 'large') amount = 5000;

        user.coins += amount;
        await user.save();
        res.json({ coins: user.coins, msg: `Purchased ${amount} coins!` });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route   POST api/user/upgrade-vip
router.post('/upgrade-vip', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (user.coins < 1000) return res.status(400).json({ msg: 'Insufficient coins for VIP (Costs 1000)' });

        user.coins -= 1000;
        user.vip = true;
        await user.save();
        res.json({ vip: true, coins: user.coins, msg: 'Upgraded to VIP!' });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

// @route   POST api/user/transfer
router.post('/transfer', auth, async (req, res) => {
  const { recipientUsername, amount } = req.body;

  // Security: Validate amount is a positive finite number
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ msg: 'Invalid transfer amount' });
  }

  try {
    const sender = await User.findById(req.user.id);
    if (sender.coins < amount) return res.status(400).json({ msg: 'Insufficient coins' });

    // Security: Explicitly cast recipientUsername to string to prevent NoSQL injection
    const recipient = await User.findOne({ username: String(recipientUsername) });
    if (!recipient) return res.status(404).json({ msg: 'Recipient not found' });

    // Prevent self-transfer (security/logic cleanup)
    if (sender.id === recipient.id) {
      return res.status(400).json({ msg: 'Cannot transfer to yourself' });
    }

    sender.coins -= amount;
    recipient.coins += amount;

    await sender.save();
    await recipient.save();

    res.json({ msg: 'Transfer successful', coins: sender.coins });
  } catch (err) {
    console.error('Transfer error:', err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
