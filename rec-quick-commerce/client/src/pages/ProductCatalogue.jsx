import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';
import useCart from '../hooks/useCart.js';
import { fetchProducts } from '../services/productService.js';
import '../styles/ProductCatalogue.css';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

export default function ProductCatalogue() {
  const { shopSlug } = useParams();
  const navigate = useNavigate();
  const { shopInfo, cart, addToCart, updateQuantity, totalItems, totalAmount, clearCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [activeCat, setActiveCat] = useState('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!shopInfo?.shopId) {
      navigate('/');
      return;
    }
    if (shopInfo.shopSlug && shopInfo.shopSlug !== shopSlug) {
      // URL mismatch, align to context
      navigate(`/shop/${shopInfo.shopSlug}`, { replace: true });
      return;
    }

    let active = true;
    setLoading(true);
    fetchProducts(shopInfo.shopId)
      .then((data) => {
        if (!active) return;
        setProducts(data);
      })
      .catch(() => toast.error('Failed to load products'))
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [shopInfo?.shopId, shopInfo?.shopSlug, shopSlug, navigate]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['ALL', ...Array.from(set)];
  }, [products]);

  const qtyById = useMemo(() => {
    const map = new Map();
    cart.forEach((it) => map.set(it.product._id, it.quantity));
    return map;
  }, [cart]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => (activeCat === 'ALL' ? true : p.category === activeCat))
      .filter((p) => (q ? p.name.toLowerCase().includes(q) : true));
  }, [products, activeCat, query]);

  const getCategoryEmoji = (category) => {
    const map = {
      'ALL': '🔲',
      'CHOCOLATES': '🍫',
      'COLD BEVERAGES': '🥤',
      'BISCUITS': '🍪',
      'CAKES': '🎂',
      'CHIPS': '🥔',
      'SNACKS': '🍟',
      'MEALS': '🍱',
      'COFFEE': '☕',
      'TEA': '🍵',
      'JUICE': '🧃',
      'COMBOS': '🎁',
      'SANDWICHES': '🥪',
      'ROLLS': '🌯',
      'BURGERS': '🍔',
      'ESSENTIALS': '🛒',
    };
    return map[category] || '🏷️';
  };

  const right = (
    <div className="cartBadgeWrap" onClick={() => navigate('/cart')} role="button" tabIndex={0}>
      🛒
      {totalItems > 0 ? <span className="cartBadge">{totalItems}</span> : null}
    </div>
  );

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Navbar title={shopInfo?.shopName || 'SHOP'} showBack right={right} />

      <div className="page">
        <div className="searchBar">
          <span className="searchIcon" aria-hidden="true">
            🔍
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="searchInput"
          />
        </div>

        <div className="chips-row">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`category-chip-circle ${activeCat === c ? 'active' : ''}`}
              onClick={() => setActiveCat(c)}
            >
              <div className="chip-circle-icon">{getCategoryEmoji(c)}</div>
              <span className="chip-circle-label">{c}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <Loader label="Fetching products..." />
        ) : (
          <div className="productGrid">
            {visible.map((p) => {
              const qty = qtyById.get(p._id) || 0;
              return (
                <ProductCard
                  key={p._id}
                  product={p}
                  quantity={qty}
                  onAdd={() => addToCart(p)}
                  onInc={() => updateQuantity(p._id, qty + 1)}
                  onDec={() => updateQuantity(p._id, qty - 1)}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="stickyBar">
        <button type="button" className="cancelBtn" onClick={() => (clearCart(), navigate('/'))}>
          ✕ Cancel Order
        </button>
        <div className="stickyMid">
          <span aria-hidden="true">🛒</span>
          <span className="stickyTotal">₹{Math.round(totalAmount)}</span>
        </div>
        <button
          type="button"
          className="checkoutBtn"
          disabled={totalItems === 0}
          onClick={() => navigate('/cart')}
        >
          Checkout →
        </button>
      </div>
    </motion.div>
  );
}

