import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { products, priceOf } from '../data/productData';

const STORAGE_KEY = 'brewhaus:cart';
const CartContext = createContext(null);

const MAX_QTY = 20;
const itemKey = (i) => [i.id, i.size, i.milk, i.syrup].join('|');

// Сохранённая позиция → актуальные имя, фото и цена из каталога. Испорченные данные отбрасываем.
function restore(saved) {
  const product = products.find((p) => p.id === saved?.id);
  const qty = Math.floor(Number(saved?.qty));
  if (!product || !(qty >= 1)) return [];
  const item = {
    id: product.id,
    name: product.name,
    image: product.image,
    size: Object.keys(product.price).length > 1 ? (saved.size in product.price ? saved.size : 'Small') : '',
    milk: product.milkOptions?.includes(saved.milk) ? saved.milk : '',
    syrup: product.syrupOptions?.includes(saved.syrup) ? saved.syrup : '',
  };
  return [{ ...item, key: itemKey(item), price: priceOf(product, item), qty: Math.min(qty, MAX_QTY) }];
}

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    const items = raw.flatMap(restore);
    return items.filter((i, n) => items.findIndex((x) => x.key === i.key) === n);
  } catch {
    return [];
  }
}

// Корзина: хранится в localStorage, одинаковые позиции (товар + размер + добавки) складываются.
export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* хранилище недоступно — корзина живёт до перезагрузки */
    }
  }, [items]);

  const add = useCallback((item) => {
    const key = itemKey(item);
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + 1, MAX_QTY) } : i));
      return [...prev, { ...item, key, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, MAX_QTY) } : i)),
    );
  }, []);

  const remove = useCallback((key) => setItems((prev) => prev.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const openerRef = useRef(null); // куда вернуть фокус после закрытия
  const openCart = useCallback(() => {
    openerRef.current = document.activeElement;
    setOpen(true);
  }, []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((sum, i) => sum + i.price * i.qty, 0),
      open,
      add,
      setQty,
      remove,
      clear,
      openCart,
      closeCart,
      openerRef,
    }),
    [items, open, add, setQty, remove, clear, openCart, closeCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
