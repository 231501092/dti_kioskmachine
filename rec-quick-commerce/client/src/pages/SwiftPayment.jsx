import { useState, useEffect, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import useCart from '../hooks/useCart.js';
import { OrderContext } from '../context/OrderContext.jsx';
import toast from 'react-hot-toast';
import api from '../services/api.js';
import { createOrder } from '../services/orderService.js';
import '../styles/SwiftPayment.css';

export default function SwiftPayment() {
  const navigate = useNavigate();
  const { cart, totalAmount, shopInfo, clearCart } = useCart();
  const { setOrderId, setPaymentMethod } = useContext(OrderContext);

  const [rollNo, setRollNo] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [studentData, setStudentData] = useState(null);
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const otpRefs = useRef([]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const interval = setInterval(() => {
      setResendTimer((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [resendTimer]);

  const otpComplete = otpDigits.every((d) => d !== '');
  const otp = otpDigits.join('');

  const handleSendOTP = async () => {
    if (!/^[0-9]{9}$/.test(rollNo)) {
      toast.error('Enter a valid 9-digit roll number (e.g. 211501092)');
      return;
    }

    setLoading(true);
    try {
      const studentRes = await api.get(`/student/${rollNo}`);
      const student = studentRes.data;

      if (Number(student.balance) < Number(totalAmount)) {
        toast.error(`Insufficient Swift balance. Available: ₹${student.balance}`);
        setLoading(false);
        return;
      }

      setStudentData(student);
      await api.post('/otp/send', { rollNo });

      setOtpSent(true);
      setResendTimer(28);
      setOtpDigits(['', '', '', '', '', '']);
      toast.success('OTP sent successfully!');

      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      if (err.response?.status === 404) {
        toast.error('Roll number not registered in Swift Wallet');
      } else {
        toast.error(err.response?.data?.message || 'Something went wrong. Try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/[^0-9]/g, '').slice(-1);
    const newDigits = [...otpDigits];
    newDigits[index] = digit;
    setOtpDigits(newDigits);

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (otpDigits[index] === '' && index > 0) {
        otpRefs.current[index - 1]?.focus();
      } else {
        const newDigits = [...otpDigits];
        newDigits[index] = '';
        setOtpDigits(newDigits);
      }
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    try {
      await api.post('/otp/send', { rollNo });
      setResendTimer(28);
      setOtpDigits(['', '', '', '', '', '']);
      toast.success('OTP resent!');
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch {
      toast.error('Failed to resend OTP');
    }
  };

  const handleConfirmPayment = async () => {
    if (!otpComplete) return;
    setConfirming(true);

    try {
      await api.post('/otp/verify', { rollNo, otp });

      const payRes = await api.post('/payment/swift', {
        rollNo,
        amount: totalAmount,
      });

      const order = await createOrder({
        shopId: shopInfo.shopId,
        items: cart.map((c) => ({
          productId: c.product._id,
          name: c.product.name,
          price: c.product.price,
          quantity: c.quantity,
        })),
        totalAmount,
        paymentMethod: 'SWIFT',
        transactionId: payRes.data.transactionId,
        studentRollNo: rollNo,
      });

      const newOrderId = order.orderId;

      setOrderId(newOrderId);
      setPaymentMethod('SWIFT');
      clearCart();

      toast.success('Payment successful!');
      navigate(`/order/${newOrderId}`);
    } catch (err) {
      if (err.response?.status === 400) {
        toast.error(err.response?.data?.message || 'Incorrect OTP. Please try again.');
        setOtpDigits(['', '', '', '', '', '']);
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      } else {
        toast.error(err.response?.data?.message || 'Payment failed. Please try again.');
      }
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="swift-page">
      <div className="swift-navbar">
        <button type="button" className="swift-back-btn" onClick={() => navigate(-1)}>
          ←
        </button>
        <span className="swift-navbar-title">REC Quick Commerce</span>
        <div style={{ width: 40 }} />
      </div>

      <div className="swift-content">
        {studentData && (
          <div className="wallet-card">
            <div className="wallet-left">
              <span className="wallet-label">REC Swift Wallet</span>
              <span className="wallet-balance">
                ₹{Number(studentData.balance).toFixed(2)}
              </span>
              <div className="wallet-available-row">
                <span className="wallet-green-dot" />
                <span>Available Balance</span>
              </div>
            </div>
            <div className="wallet-icon-box">💳</div>
          </div>
        )}

        <div className="swift-section">
          <label className="swift-label" htmlFor="roll-input">
            Enter Roll Number
          </label>
          <div className="roll-input-row">
            <input
              id="roll-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={9}
              className="roll-number-input"
              placeholder="e.g. 211501092"
              value={rollNo}
              onChange={(e) => {
                const val = e.target.value.replace(/[^0-9]/g, '');
                setRollNo(val);
              }}
              disabled={otpSent}
            />
            <button
              type="button"
              className="send-otp-btn"
              onClick={handleSendOTP}
              disabled={loading || rollNo.length !== 9}
            >
              {loading ? '...' : otpSent ? 'Resend' : 'Send OTP'}
            </button>
          </div>
        </div>

        {otpSent && (
          <div className="swift-section">
            <label className="swift-label">Enter 6-digit OTP</label>
            <div className="otp-boxes-row">
              {otpDigits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (otpRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  className={`otp-box ${digit ? 'filled' : ''}`}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  aria-label={`OTP digit ${i + 1}`}
                />
              ))}
            </div>
            <p className="resend-timer-text">
              {resendTimer > 0 ? (
                <>
                  Resend in <span className="resend-countdown">{resendTimer}s</span>
                </>
              ) : (
                <button
                  type="button"
                  className="resend-now"
                  onClick={handleResend}
                >
                  Resend OTP
                </button>
              )}
            </p>
          </div>
        )}

        <div className="deduction-info-box">
          <span className="deduction-info-icon">ℹ</span>
          <span>
            <span className="deduction-amount">₹{Number(totalAmount).toFixed(2)}</span>
            {' '}will be deducted from your Swift balance
          </span>
        </div>

        <div style={{ height: 100 }} />
      </div>

      <div className="swift-footer">
        <button
          type="button"
          className={`swift-confirm-btn ${otpComplete && !confirming ? 'active' : ''}`}
          onClick={handleConfirmPayment}
          disabled={!otpComplete || confirming}
        >
          {confirming ? 'Processing...' : 'Confirm Payment'}
        </button>
        <button
          type="button"
          className="swift-cancel-link"
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
