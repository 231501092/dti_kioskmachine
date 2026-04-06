import formatCurrency from '../utils/formatCurrency';

export default function OrderSummary({ totalItems, totalAmount }) {
  return (
    <div className="summary">
      <div className="summaryTitle">Order Summary</div>
      <div className="summaryRow">
        <div className="summaryLabel">Total Items</div>
        <div className="summaryValue">{totalItems}</div>
      </div>
      <div className="summaryRow">
        <div className="summaryLabel">Total Amount</div>
        <div className="summaryValue">{formatCurrency(totalAmount).replace('.00', '')}</div>
      </div>
      <div className="summaryRow summaryGrand">
        <div className="summaryLabel">Grand Total</div>
        <div className="summaryValue">{formatCurrency(totalAmount)}</div>
      </div>
    </div>
  );
}

