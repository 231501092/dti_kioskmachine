const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  category: { type: String, required: true }, // "CHOCOLATES", "COLD BEVERAGES"
  isVeg: { type: Boolean, default: true },
  inStock: { type: Boolean, default: true },
  description: { type: String },
});
module.exports = mongoose.model('Product', ProductSchema);

