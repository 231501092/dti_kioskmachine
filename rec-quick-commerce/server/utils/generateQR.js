const QRCode = require('qrcode');

// Returns a UPI intent string and a QR data URL for rendering if needed
const generateUPIQR = async ({ amount, txnId, payeeName = 'Rajalakshmi Engg College', upiId = 'rec@swift' }) => {
  const upiString =
    `upi://pay?pa=${encodeURIComponent(upiId)}` +
    `&pn=${encodeURIComponent(payeeName)}` +
    `&am=${encodeURIComponent(Number(amount).toFixed(2))}` +
    `&cu=INR` +
    `&tr=${encodeURIComponent(txnId)}`;

  const qrDataUrl = await QRCode.toDataURL(upiString, { margin: 1, width: 280 });
  return { upiString, qrDataUrl };
};

module.exports = { generateUPIQR };

