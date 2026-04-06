import { createContext, useMemo, useState } from 'react';

export const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orderId, setOrderId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null); // "UPI" | "SWIFT"

  const value = useMemo(
    () => ({
      orderId,
      paymentMethod,
      setOrderId,
      setPaymentMethod,
    }),
    [orderId, paymentMethod]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

