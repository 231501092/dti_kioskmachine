const PDFDocument = require('pdfkit');

const generateBillPdfBuffer = async (order) =>
  new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 40 });
      const chunks = [];

      doc.on('data', (d) => chunks.push(d));
      doc.on('end', () => resolve(Buffer.concat(chunks)));

      doc.fontSize(18).text('REC Quick Commerce', { align: 'center' });
      doc.moveDown(0.3);
      doc.fontSize(12).text(`Order ID: ${order.orderId}`, { align: 'center' });
      doc.moveDown(0.5);

      doc.fontSize(12).text(`Shop: ${order.shopName || ''}`);
      doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`);
      doc.text(`Payment: ${order.paymentMethod} (${order.paymentStatus})`);
      doc.text(`Transaction ID: ${order.transactionId || ''}`);
      doc.moveDown();

      doc.fontSize(12).text('Items', { underline: true });
      doc.moveDown(0.5);

      order.items.forEach((it) => {
        doc.text(`${it.quantity}x ${it.name}  —  ₹${Number(it.price).toFixed(2)}`);
      });

      doc.moveDown();
      doc.fontSize(14).text(`Grand Total: ₹${Number(order.totalAmount).toFixed(2)}`, { align: 'right' });

      doc.end();
    } catch (e) {
      reject(e);
    }
  });

module.exports = { generateBillPdfBuffer };

