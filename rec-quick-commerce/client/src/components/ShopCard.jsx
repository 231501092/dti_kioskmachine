export default function ShopCard({ shop, onClick }) {
  return (
    <button className="shopTile" onClick={onClick} type="button">
      <div className="shopGhost" aria-hidden="true">
        🎓
      </div>
      <div className="shopName">{shop.name}</div>
      <div className="shopBottomRow">
        <span className="shopTagline">{String(shop.tagline || '').toUpperCase()}</span>
        <span className="shopArrow" aria-hidden="true">
          →
        </span>
      </div>
    </button>
  );
}

