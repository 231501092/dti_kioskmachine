export default function CategoryChip({ label, active, onClick }) {
  return (
    <button type="button" className={active ? 'chip chipActive' : 'chip'} onClick={onClick}>
      {label}
    </button>
  );
}

