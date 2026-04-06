const express = require('express');
const { getStudentByRollNo } = require('../controllers/studentController');

const router = express.Router();

router.get('/:rollNo', getStudentByRollNo);

module.exports = router;

