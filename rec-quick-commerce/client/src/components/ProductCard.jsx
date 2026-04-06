import formatCurrency from '../utils/formatCurrency';

export default function ProductCard({ product, quantity = 0, onAdd, onInc, onDec }) {
  return (
    <div className="productCard">
      <div className="productImgWrap">
        <img
          className="productImg"
          src={product.image || 'https://picsum.photos/300/200?blur=2'}
          alt={product.name}
          loading="lazy"
        />
        <div className="priceBadge">{formatCurrency(product.price).replace('.00', '')}</div>
        <div className="infoDot" title={product.description || product.category}>
          i
        </div>
      </div>
      <div className="productName">{product.name}</div>
      <div className="productAction">
        {quantity > 0 ? (
          <div className="stepper">
            <button type="button" className="stepBtn stepBtnGrey" onClick={onDec}>
              −
            </button>
            <div className="stepQty">{quantity}</div>
            <button type="button" className="stepBtn stepBtnPurple" onClick={onInc}>
              +
            </button>
          </div>
        ) : (
          <button type="button" className="addBtn" onClick={onAdd}>
            ADD TO CART
          </button>
        )}
      </div>
    </div>
  );
}

