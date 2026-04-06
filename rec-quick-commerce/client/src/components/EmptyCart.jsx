import { useNavigate } from 'react-router-dom';

export default function EmptyCart() {
  const navigate = useNavigate();
  return (
    <div className="card" style={{ padding: 18, textAlign: 'center' }}>
      <div style={{ fontSize: 42, marginBottom: 8 }}>🛒</div>
      <div style={{ fontWeight: 800, marginBottom: 6 }}>Your cart is empty</div>
      <div style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>Add items to continue.</div>
      <button className="btn" style={{ background: 'var(--primary)', color: '#fff' }} onClick={() => navigate('/')}>
        Go to shops
      </button>
    </div>
  );
}

