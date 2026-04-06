const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true }, // "23AD001"
  name: { type: String, required: true },
  balance: { type: Number, default: 0 },
  phone: { type: String, required: true },
});
module.exports = mongoose.model('Student', StudentSchema);

