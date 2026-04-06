const mongoose = require('mongoose');
const OTPSchema = new mongoose.Schema({
  rollNo: { type: String, required: true },
  hashedOTP: { type: String, required: true },
  expiresAt: { type: Date, required: true }, // createdAt + 5 minutes
  used: { type: Boolean, default: false },
});
module.exports = mongoose.model('OTP', OTPSchema);

