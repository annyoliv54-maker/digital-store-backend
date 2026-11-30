import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('digital-store-cart') || '[]'); } catch { return []; } });
  useEffect(() => localStorage.setItem('digital-store-cart', JSON.stringify(cart)), [cart]);
  const add = (product) => setCart((old) => { const found = old.find((i) => i.id === product.id); return found ? old.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) : [...old, { ...product, quantity: 1 }]; });
  const remove = (id) => setCart((old) => old.filter((i) => i.id !== id));
  const quantity = (id, value) => setCart((old) => old.map((i) => i.id === id ? { ...i, quantity: Math.max(1, value) } : i));
  const clear = () => setCart([]);
  const count = cart.reduce((n, i) => n + i.quantity, 0);
  const total = cart.reduce((n, i) => n + Number(i.price_with_discount || i.price) * i.quantity, 0);
  const value = useMemo(() => ({ cart, add, remove, quantity, clear, count, total }), [cart, count, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
