const Student = require('../models/Student');
const { generateUPIQR } = require('../utils/generateQR');

const upiPayment = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const amt = Number(amount);
    if (!amt || amt <= 0) return res.status(400).json({ message: 'Invalid amount' });

    const transactionId = `TXN${Date.now()}${Math.floor(100 + Math.random() * 900)}`;
    const { upiString } = await generateUPIQR({ amount: amt, txnId: transactionId });
    res.json({ qrString: upiString, transactionId });
  } catch (e) {
    next(e);
  }
};

const swiftPayment = async (req, res, next) => {
  try {
    const { rollNo, amount } = req.body;
    const amt = Number(amount);
    if (!rollNo) return res.status(400).json({ message: 'rollNo is required' });
    if (!amt || amt <= 0) return res.status(400).json({ message: 'Invalid amount' });

    const student = await Student.findOne({ rollNo: String(rollNo).toUpperCase() });
    if (!student) return res.status(404).json({ message: 'Roll number not registered' });

    if (student.balance < amt) {
      return res.status(400).json({ message: `Insufficient Swift balance (₹${student.balance} available)` });
    }

    student.balance = Number((student.balance - amt).toFixed(2));
    await student.save();

    const transactionId = `SWIFT${Date.now()}${Math.floor(100 + Math.random() * 900)}`;
    return res.json({ success: true, transactionId, newBalance: student.balance });
  } catch (e) {
    next(e);
  }
};

module.exports = { upiPayment, swiftPayment };

