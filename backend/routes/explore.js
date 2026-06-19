const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Simple exploration logic
router.post('/explore', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.energy < 10) return res.status(400).json({ msg: 'Not enough energy' });

    user.energy -= 10;

    // Rarity logic based on luck skill
    const roll = Math.random() * 100 + (user.skills.luck * 2);
    let reward = { name: 'Nothing', rarity: 'common', value: 0 };

    if (roll > 95) {
      reward = { name: 'Ancient Relic', rarity: 'legendary', value: 500 };
    } else if (roll > 80) {
      reward = { name: 'Golden Idol', rarity: 'epic', value: 200 };
    } else if (roll > 60) {
      reward = { name: 'Silver Coin', rarity: 'rare', value: 50 };
    } else if (roll > 30) {
      reward = { name: 'Old Boot', rarity: 'common', value: 5 };
    }

    user.coins += reward.value;
    user.xp += 10;

    // Level up logic
    if (user.xp >= user.level * 100) {
      user.xp -= user.level * 100;
      user.level += 1;
      user.maxEnergy += 10;
      user.energy = user.maxEnergy;
    }

    await user.save();
    res.json({ reward, energy: user.energy, coins: user.coins, level: user.level });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
