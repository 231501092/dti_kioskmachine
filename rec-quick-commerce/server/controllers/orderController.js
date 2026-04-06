const Order = require('../models/Order');
const Shop = require('../models/Shop');
const generateOrderId = require('../utils/generateOrderId');
const { generateBillPdfBuffer } = require('../utils/generateBill');

const createOrder = async (req, res, next) => {
  try {
    const { shopId, items, totalAmount, paymentMethod, transactionId, studentRollNo } = req.body;
    if (!shopId) return res.status(400).json({ message: 'shopId is required' });
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'items are required' });
    if (!totalAmount || Number(totalAmount) <= 0) return res.status(400).json({ message: 'totalAmount invalid' });
    if (!paymentMethod || !['UPI', 'SWIFT'].includes(paymentMethod)) return res.status(400).json({ message: 'paymentMethod invalid' });

    const shop = await Shop.findById(shopId);
    const shopName = shop?.name || '';

    // Ensure unique orderId (retry a few times)
    let orderId = generateOrderId();
    for (let i = 0; i < 5; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      const exists = await Order.findOne({ orderId });
      if (!exists) break;
      orderId = generateOrderId();
    }

    const normalizedItems = items.map((it) => ({
      productId: it.productId || it._id || it.id,
      name: it.name,
      price: Number(it.price),
      quantity: Number(it.quantity),
    }));

    const order = await Order.create({
      orderId,
      shopId,
      shopName,
      items: normalizedItems,
      totalAmount: Number(totalAmount),
      paymentMethod,
      paymentStatus: 'PAID',
      transactionId: transactionId || '',
      studentRollNo: studentRollNo ? String(studentRollNo).toUpperCase() : undefined,
    });

    return res.status(201).json(order);
  } catch (e) {
    next(e);
  }
};

const getOrderByOrderId = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ orderId });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    return res.json(order);
  } catch (e) {
    next(e);
  }
};

const downloadBillPdf = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ orderId });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const buffer = await generateBillPdfBuffer(order);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="REC-BILL-${orderId}.pdf"`);
    return res.send(buffer);
  } catch (e) {
    next(e);
  }
};

module.exports = { createOrder, getOrderByOrderId, downloadBillPdf };

