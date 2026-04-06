export default function Loader({ label = 'Loading...' }) {
  return (
    <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-secondary)' }}>
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 999,
          border: '3px solid var(--border)',
          borderTopColor: 'var(--primary)',
          margin: '0 auto 10px',
          animation: 'spin 0.9s linear infinite',
        }}
      />
      <div style={{ fontWeight: 600 }}>{label}</div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

