import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar.jsx';
import QRCodeDisplay from '../components/QRCodeDisplay.jsx';
import Loader from '../components/Loader.jsx';
import useCart from '../hooks/useCart.js';
import { createOrder } from '../services/orderService.js';
import { generateUPIQR } from '../services/paymentService.js';
import '../styles/Payment.css';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

const START_SECONDS = 179; // 02:59

export default function Payment() {
  const navigate = useNavigate();
  const { cart, shopInfo, totalAmount, clearCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [qrString, setQrString] = useState('');
  const [txnId, setTxnId] = useState('');
  const [seconds, setSeconds] = useState(START_SECONDS);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    if (!cart.length) navigate('/', { replace: true });
  }, [cart.length, navigate]);

  const mmss = useMemo(() => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }, [seconds]);

  const loadQr = async () => {
    try {
      setLoading(true);
      setExpired(false);
      setSeconds(START_SECONDS);
      const data = await generateUPIQR(totalAmount);
      setQrString(data.qrString);
      setTxnId(data.transactionId);
    } catch {
      toast.error('Failed to generate QR');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQr();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (loading) return;
    if (expired) return;
    if (seconds <= 0) {
      setExpired(true);
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, loading, expired]);

  const onConfirm = async () => {
    try {
      const items = cart.map((it) => ({
        productId: it.product._id,
        name: it.product.name,
        price: it.product.price,
        quantity: it.quantity,
      }));
      const order = await createOrder({
        shopId: shopInfo.shopId,
        items,
        totalAmount,
        paymentMethod: 'UPI',
        transactionId: txnId,
      });
      toast.success('Order created');
      clearCart();
      navigate(`/order/${order.orderId}`);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to create order');
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Navbar title="REC Quick Commerce" showBack />
      <div className="page payPage">
        {loading ? (
          <Loader label="Generating UPI QR..." />
        ) : (
          <>
            <div className="payCollege">Rajalakshmi Engg College</div>

            {!expired ? (
              <>
                <QRCodeDisplay value={qrString} />
                <div className="payAmount">₹{totalAmount.toFixed(2)}</div>
                <div className="payTxn">Txn: {txnId}</div>

                <div className={seconds < 30 ? 'payTimer payTimerWarn' : 'payTimer'}>{mmss}</div>
                <div className="payHint">Complete payment in time</div>

                <div className="appRow">
                  <span>UPI</span>
                  <span>GPay</span>
                  <span>PhonePe</span>
                  <span>Paytm</span>
                </div>

                <div className="powered">──── Powered by Swift ────</div>

                <button type="button" className="confirmBtn" onClick={onConfirm}>
                  Payment Done? Confirm →
                </button>
                <button type="button" className="textBtn" onClick={() => navigate('/cart')}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <div className="expiredBox card">
                  <div className="expiredTitle">QR Expired</div>
                  <div className="expiredSub">Regenerate to continue payment.</div>
                </div>
                <button type="button" className="confirmBtn" onClick={loadQr}>
                  Regenerate
                </button>
              </>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}

