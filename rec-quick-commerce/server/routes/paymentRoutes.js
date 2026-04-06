const express = require('express');
const { upiPayment, swiftPayment } = require('../controllers/paymentController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.post('/upi', validateRequest(['amount']), upiPayment);
router.post('/swift', validateRequest(['rollNo', 'amount']), swiftPayment);

module.exports = router;

