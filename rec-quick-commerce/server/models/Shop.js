const mongoose = require('mongoose');
const ShopSchema = new mongoose.Schema({
  name: { type: String, required: true }, // "REC MART"
  slug: { type: String, required: true, unique: true }, // "rec-mart"
  image: { type: String },
  tagline: { type: String }, // "Essentials"
  category: { type: String },
  isOpen: { type: Boolean, default: true },
  waitTime: { type: Number, default: 5 }, // minutes
});
module.exports = mongoose.model('Shop', ShopSchema);

