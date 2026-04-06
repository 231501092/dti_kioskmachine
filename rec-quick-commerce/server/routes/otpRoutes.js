const express = require('express');
const { sendOtp, verifyOtp } = require('../controllers/otpController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

router.post('/send', validateRequest(['rollNo']), sendOtp);
router.post('/verify', validateRequest(['rollNo', 'otp']), verifyOtp);

module.exports = router;

