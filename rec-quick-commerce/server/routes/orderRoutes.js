const express = require('express');
const { createOrder, getOrderByOrderId, downloadBillPdf } = require('../controllers/orderController');

const router = express.Router();

router.post('/', createOrder);
router.get('/:orderId', getOrderByOrderId);
router.get('/:orderId/bill', downloadBillPdf);

module.exports = router;

