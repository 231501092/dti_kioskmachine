import { useNavigate } from 'react-router-dom';

export default function Navbar({ title, showBack = false, right = null, onBack }) {
  const navigate = useNavigate();
  const handleBack = () => {
    if (onBack) return onBack();
    navigate(-1);
    return undefined;
  };

  return (
    <div className="rcNav">
      <div className="rcNavLeft">
        {showBack ? (
          <button className="rcNavIconBtn" onClick={handleBack} aria-label="Back">
            ←
          </button>
        ) : (
          <span className="rcNavIcon" aria-hidden="true">
            🛍
          </span>
        )}
        <div className="rcNavTitle">{title}</div>
      </div>
      <div className="rcNavRight">{right}</div>
    </div>
  );
}

