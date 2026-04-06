import formatCurrency from '../utils/formatCurrency';

export default function CartItem({ item, onInc, onDec, onRemove }) {
  const { product, quantity } = item;
  const total = Number(product.price || 0) * quantity;

  return (
    <div className="cartItem card">
      <img
        className="cartItemImg"
        src={product.image || 'https://picsum.photos/200/200?blur=2'}
        alt={product.name}
        loading="lazy"
      />
      <div className="cartItemMid">
        <div className="cartItemName">{product.name}</div>
        <div className="cartItemTag">{product.category}</div>
        <div className="cartItemMeta">
          {formatCurrency(product.price)} x {quantity}
        </div>
      </div>
      <div className="cartItemRight">
        <div className="cartItemTotal">{formatCurrency(total)}</div>
        <div className="cartStepper">
          <button type="button" className="trashBtn" onClick={onRemove} aria-label="Remove">
            🗑
          </button>
          <button type="button" className="miniBtn" onClick={onDec} aria-label="Decrease">
            −
          </button>
          <div className="miniQty">{quantity}</div>
          <button type="button" className="miniBtn miniBtnPurple" onClick={onInc} aria-label="Increase">
            +
          </button>
        </div>
      </div>
    </div>
  );
}

