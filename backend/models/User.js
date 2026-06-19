const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  coins: { type: Number, default: 100 },
  energy: { type: Number, default: 100 },
  maxEnergy: { type: Number, default: 100 },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  skills: {
    luck: { type: Number, default: 1 },
    speed: { type: Number, default: 1 },
    detection: { type: Number, default: 1 }
  },
  inventory: [{
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
    equipped: { type: Boolean, default: false }
  }],
  lobbySize: { type: Number, default: 1 },
  lastDaily: { type: Date },
  vip: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
