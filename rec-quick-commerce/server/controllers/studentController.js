const Student = require('../models/Student');

const getStudentByRollNo = async (req, res, next) => {
  try {
    const { rollNo } = req.params;
    const student = await Student.findOne({ rollNo: String(rollNo).toUpperCase() });
    if (!student) {
      return res.status(404).json({ message: 'Roll number not registered' });
    }
    return res.json({ rollNo: student.rollNo, name: student.name, balance: student.balance, phone: student.phone });
  } catch (e) {
    next(e);
  }
};

module.exports = { getStudentByRollNo };

