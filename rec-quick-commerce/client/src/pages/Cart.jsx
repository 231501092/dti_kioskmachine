import { useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar.jsx';
import CartItem from '../components/CartItem.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import useCart from '../hooks/useCart.js';
import { OrderContext } from '../context/OrderContext.jsx';
import formatCurrency from '../utils/formatCurrency.js';
import '../styles/Cart.css';

const pageVariants = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

export default function Cart() {
  const navigate = useNavigate();
  const { cart, shopInfo, updateQuantity, removeFromCart, totalItems, totalAmount } = useCart();
  const { paymentMethod, setPaymentMethod } = useContext(OrderContext);
  const [method, setMethod] = useState(paymentMethod || 'UPI');

  useEffect(() => {
    setPaymentMethod(method);
  }, [method, setPaymentMethod]);

  const payLabel = useMemo(() => {
    const via = method === 'SWIFT' ? 'Swift' : 'UPI';
    return `Pay ${formatCurrency(totalAmount)} via ${via} →`;
  }, [method, totalAmount]);

  const onPay = () => {
    if (!method) return toast.error('Select a payment method');
    if (totalItems === 0) return toast.error('Cart is empty');
    if (method === 'UPI') navigate('/payment');
    else navigate('/payment/swift');
  };

  const right = (
    <button className="addItemsBtn" onClick={() => navigate(`/shop/${shopInfo.shopSlug}`)}>
      Add Items +
    </button>
  );

  if (cart.length === 0) {
    return (
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="cart-page"
      >
        <div className="cart-navbar">
          <button className="back-btn" onClick={() => navigate(-1)} type="button">←</button>
          <h1 className="cart-navbar-title">Your Order</h1>
          <div style={{ width: '80px' }} />
        </div>
        <div className="empty-cart-state">
          <div className="empty-cart-icon">🛒</div>
          <h2 className="empty-cart-heading">Your cart is empty</h2>
          <p className="empty-cart-subtext">Go back and add some items to get started</p>
          <button
            className="browse-products-btn"
            onClick={() => navigate(-1)}
            type="button"
          >
            Browse Products
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Navbar title="Your Order" showBack right={right} />
      <div className="page">
        <>
            <div className="cartList">
              {cart.map((it) => (
                <CartItem
                  key={it.product._id}
                  item={it}
                  onInc={() => updateQuantity(it.product._id, it.quantity + 1)}
                  onDec={() => updateQuantity(it.product._id, it.quantity - 1)}
                  onRemove={() => removeFromCart(it.product._id)}
                />
              ))}
            </div>

            <div className="card summaryCard">
              <OrderSummary totalItems={totalItems} totalAmount={totalAmount} />

              <div className="payToggle">
                <button
                  type="button"
                  className={method === 'UPI' ? 'toggleBtn toggleActive' : 'toggleBtn'}
                  onClick={() => setMethod('UPI')}
                >
                  {method === 'UPI' ? '✓ ' : ''}
                  UPI
                </button>
                <button
                  type="button"
                  className={method === 'SWIFT' ? 'toggleBtn toggleActive' : 'toggleBtn'}
                  onClick={() => setMethod('SWIFT')}
                >
                  {method === 'SWIFT' ? '✓ ' : ''}
                  Swift Wallet
                </button>
              </div>

              <button type="button" className="payBtn" disabled={!method} onClick={onPay}>
                {payLabel}
              </button>
            </div>
          </>
      </div>
    </motion.div>
  );
}

