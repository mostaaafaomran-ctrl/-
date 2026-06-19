const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Item = require('../models/Item');
const User = require('../models/User');

// @route   GET api/market/items
router.get('/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   POST api/market/buy/:id
router.post('/buy/:id', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ msg: 'Item not found' });

    const user = await User.findById(req.user.id);
    if (user.coins < item.price) return res.status(400).json({ msg: 'Insufficient coins' });

    user.coins -= item.price;
    user.inventory.push({ item: item._id });
    await user.save();

    res.json({ msg: 'Purchase successful', coins: user.coins });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
