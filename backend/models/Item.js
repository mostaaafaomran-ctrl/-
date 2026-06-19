const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  rarity: {
    type: String,
    enum: ['common', 'rare', 'epic', 'legendary'],
    default: 'common'
  },
  price: { type: Number, required: true },
  imageUrl: { type: String },
  type: { type: String, default: 'decoration' } // decoration, tool, etc.
}, { timestamps: true });

module.exports = mongoose.model('Item', ItemSchema);
