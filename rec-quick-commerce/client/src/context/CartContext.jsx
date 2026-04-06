import { createContext, useMemo, useState } from 'react';

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // [{ product, quantity }]
  const [shopInfo, setShopInfo] = useState({}); // { shopId, shopName, shopSlug }

  const addToCart = (product) => {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.product._id === product._id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((x) => x.product._id !== productId));
  };

  const updateQuantity = (productId, qty) => {
    const q = Number(qty);
    if (Number.isNaN(q)) return;
    if (q <= 0) return removeFromCart(productId);
    setCart((prev) =>
      prev.map((x) => (x.product._id === productId ? { ...x, quantity: q } : x))
    );
  };

  const clearCart = () => setCart([]);

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, it) => sum + it.quantity, 0);
    const totalAmount = cart.reduce((sum, it) => sum + it.quantity * Number(it.product.price || 0), 0);
    return { totalItems, totalAmount };
  }, [cart]);

  const value = useMemo(
    () => ({
      cart,
      shopInfo,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      setShopInfo,
      totalItems: totals.totalItems,
      totalAmount: totals.totalAmount,
    }),
    [cart, shopInfo, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

