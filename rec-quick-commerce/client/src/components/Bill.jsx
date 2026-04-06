import formatCurrency from '../utils/formatCurrency';

export default function Bill({ order }) {
  return (
    <div className="receipt card">
      <div className="paidWatermark">PAID</div>
      <div className="receiptHeader">
        <div className="receiptBrand">
          <span className="receiptLogo">REC</span>
          <span className="receiptShop">{order.shopName}</span>
          <span className="receiptType">RECEIPT</span>
        </div>
        <div className="receiptDate">{new Date(order.createdAt).toLocaleString()}</div>
      </div>

      <div className="receiptItems">
        {order.items.map((it, idx) => (
          <div key={`${it.name}-${idx}`} className="receiptItemRow">
            <div className="receiptItemName">
              {it.quantity}x {it.name}
            </div>
            <div className="receiptItemPrice">{formatCurrency(it.price * it.quantity).replace('.00', '')}</div>
          </div>
        ))}
      </div>

      <div className="receiptDivider" />

      <div className="receiptTotalRow">
        <div className="receiptTotalLabel">Grand Total</div>
        <div className="receiptTotalValue">{formatCurrency(order.totalAmount).replace('.00', '')}</div>
      </div>

      <div className="paidPill">{order.paymentMethod === 'SWIFT' ? 'Paid via Swift ✓' : 'Paid via UPI ✓'}</div>
    </div>
  );
}

