const bcrypt = require('bcryptjs');
const OTP = require('../models/OTP');

const randomOtp = () => String(Math.floor(100000 + Math.random() * 900000));

const sendOtp = async (req, res, next) => {
  try {
    const { rollNo } = req.body;
    if (!rollNo) return res.status(400).json({ message: 'rollNo is required' });

    const normalizedRollNo = String(rollNo).toUpperCase();

    // 1. Generate a random 6-digit OTP number
    const otp = randomOtp();

    // 2. Log OTP clearly for dev/testing
    console.log(`🔐 OTP for ${normalizedRollNo}: ${otp}`);

    // 3. Hash the OTP using bcryptjs
    const hashedOTP = await bcrypt.hash(otp, 10);

    // 4. Delete any existing OTP records for this rollNo
    await OTP.deleteMany({ rollNo: normalizedRollNo });

    // 5. Save the new hashed OTP with expiresAt (current time + 5 minutes), used: false
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await OTP.create({ rollNo: normalizedRollNo, hashedOTP, expiresAt, used: false });

    // 6. Return JSON response
    return res.json({ success: true, message: 'OTP sent' });
  } catch (e) {
    next(e);
  }
};

const verifyOtp = async (req, res, next) => {
  try {
    const { rollNo, otp } = req.body;
    if (!rollNo || !otp) return res.status(400).json({ message: 'rollNo and otp are required' });

    const normalizedRollNo = String(rollNo).toUpperCase();

    // 1. Find OTP record by rollNo where used is false and expiresAt is in the future
    const record = await OTP.findOne({
      rollNo: normalizedRollNo,
      used: false,
      expiresAt: { $gt: new Date() },
    }).sort({ _id: -1 });

    if (!record) return res.status(400).json({ message: 'Invalid OTP' });

    // 2. Compare the incoming plain OTP against the hashedOTP using bcrypt.compare
    const ok = await bcrypt.compare(String(otp), record.hashedOTP);

    // 3. If invalid → return 400 with message 'Invalid OTP'
    if (!ok) return res.status(400).json({ message: 'Invalid OTP' });

    // 4. If valid → mark the OTP record as used: true, then return { success: true }
    record.used = true;
    await record.save();
    return res.json({ success: true });
  } catch (e) {
    next(e);
  }
};

module.exports = { sendOtp, verifyOtp };

