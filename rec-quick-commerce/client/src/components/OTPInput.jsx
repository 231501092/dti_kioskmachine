import { useEffect, useMemo, useRef, useState } from 'react';

export default function OTPInput({ length = 6, onComplete, resetSignal = 0, disabled = false }) {
  const [values, setValues] = useState(Array.from({ length }, () => ''));
  const refs = useRef([]);

  useEffect(() => {
    setValues(Array.from({ length }, () => ''));
    refs.current?.[0]?.focus?.();
  }, [length, resetSignal]);

  const otp = useMemo(() => values.join(''), [values]);

  useEffect(() => {
    if (otp.length === length && !otp.includes('')) onComplete?.(otp);
  }, [otp, length, onComplete]);

  const setAt = (idx, val) => {
    setValues((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
  };

  const onChange = (idx, e) => {
    const v = e.target.value.replace(/\D/g, '').slice(-1);
    if (!v) {
      setAt(idx, '');
      return;
    }
    setAt(idx, v);
    if (idx < length - 1) refs.current[idx + 1]?.focus?.();
  };

  const onKeyDown = (idx, e) => {
    if (e.key === 'Backspace') {
      if (values[idx]) {
        setAt(idx, '');
        return;
      }
      if (idx > 0) refs.current[idx - 1]?.focus?.();
    }
  };

  const onPaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!text) return;
    e.preventDefault();
    setValues(text.split('').concat(Array.from({ length: length - text.length }, () => '')));
    if (text.length === length) onComplete?.(text);
  };

  return (
    <div className="otpRow" onPaste={onPaste}>
      {values.map((v, idx) => (
        <input
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          className={v ? 'otpBox otpFilled' : 'otpBox'}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          value={v}
          onChange={(e) => onChange(idx, e)}
          onKeyDown={(e) => onKeyDown(idx, e)}
          disabled={disabled}
        />
      ))}
    </div>
  );
}

