import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar.jsx';
import ShopCard from '../components/ShopCard.jsx';
import Loader from '../components/Loader.jsx';
import useCart from '../hooks/useCart.js';
import { fetchShops } from '../services/shopService.js';
import '../styles/ShopSelect.css';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

export default function ShopSelect() {
  const navigate = useNavigate();
  const { setShopInfo, clearCart } = useCart();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchShops()
      .then((data) => {
        if (!active) return;
        setShops(data);
      })
      .catch(() => toast.error('Failed to load shops'))
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const onSelect = (shop) => {
    clearCart();
    setShopInfo({ shopId: shop._id, shopName: shop.name, shopSlug: shop.slug });
    navigate(`/shop/${shop.slug}`);
  };

  return (
    <motion.div
      className="shopSelect"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Navbar title="REC QUICK COMMERCE" right={<span aria-hidden="true">🎓</span>} />
      <div className="page">
        {loading ? (
          <Loader label="Fetching shops..." />
        ) : (
          <>
            <div className="shopTiles">
              {shops.map((shop) => (
                <ShopCard key={shop._id} shop={shop} onClick={() => onSelect(shop)} />
              ))}
            </div>
            <div className="shopFooter">Powered by REC × Swift Pay</div>
          </>
        )}
      </div>
    </motion.div>
  );
}

