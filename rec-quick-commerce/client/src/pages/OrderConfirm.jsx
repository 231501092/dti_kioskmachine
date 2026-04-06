import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

import Loader from '../components/Loader.jsx';
import Bill from '../components/Bill.jsx';
import useCart from '../hooks/useCart.js';
import { billDownloadUrl, fetchOrder } from '../services/orderService.js';
import '../styles/OrderConfirm.css';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

export default function OrderConfirm() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { clearCart, setShopInfo } = useCart();
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [rating, setRating] = useState(() => Number(localStorage.getItem(`rating:${orderId}`) || 0));

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchOrder(orderId)
      .then((data) => {
        if (!active) return;
        setOrder(data);
      })
      .catch(() => toast.error('Order not found'))
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderId]);

  useEffect(() => {
    localStorage.setItem(`rating:${orderId}`, String(rating || 0));
  }, [orderId, rating]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderId);
      toast.success('Copied');
    } catch {
      toast.error('Copy failed');
    }
  };

  const stars = useMemo(() => [1, 2, 3, 4, 5], []);

  const onOrderAgain = () => {
    clearCart();
    setShopInfo({});
    navigate('/');
  };

  if (loading) return <Loader label="Fetching order..." />;
  if (!order) return null;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="orderConfirm"
    >
      <div className="successBanner">
        <motion.div
          className="checkCircle"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          ✓
        </motion.div>
        <div className="successTitle">Order Confirmed! 🎉</div>
        <div className="orderIdPill">
          #{orderId}
          <button className="copyBtn" onClick={onCopy} aria-label="Copy order id">
            ⧉
          </button>
        </div>
      </div>

      <div className="page">
        <div className="pickupBox">
          <div className="pickupTitle">🏪 Show this bill at the counter to collect your order.</div>
          <div className="pickupSub">Your items will be ready in 10–15 minutes.</div>
        </div>

        <Bill order={order} />

        <div className="rateWrap">
          <div className="rateTitle">Rate your experience</div>
          <div className="starRow">
            {stars.map((s) => (
              <button
                key={s}
                type="button"
                className={rating >= s ? 'star starOn' : 'star'}
                onClick={() => setRating(s)}
                aria-label={`${s} stars`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="actionRow">
          <a className="dlBtn" href={billDownloadUrl(orderId)}>
            Download Bill
          </a>
          <button type="button" className="againBtn" onClick={onOrderAgain}>
            Order Again
          </button>
        </div>
      </div>

      <div className="bottomNav">
        <div className="navItem navActive">
          <div className="navIcon">🏠</div>
          <div className="navLbl">Home</div>
        </div>
        <div className="navItem">
          <div className="navIcon">🧾</div>
          <div className="navLbl">Orders</div>
        </div>
        <div className="navItem">
          <div className="navIcon">💳</div>
          <div className="navLbl">Wallet</div>
        </div>
        <div className="navItem">
          <div className="navIcon">👤</div>
          <div className="navLbl">Profile</div>
        </div>
      </div>
    </motion.div>
  );
}

