const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true }, // "REC-2847"
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop' },
  shopName: { type: String },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      name: String,
      price: Number,
      quantity: Number,
    },
  ],
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['UPI', 'SWIFT'] },
  paymentStatus: { type: String, enum: ['PAID', 'FAILED'], default: 'PAID' },
  transactionId: { type: String },
  studentRollNo: { type: String },
  createdAt: { type: Date, default: Date.now },
});
module.exports = mongoose.model('Order', OrderSchema);

