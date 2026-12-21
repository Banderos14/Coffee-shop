import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

const CartContext = createContext(null);
const KEY = 'brewhaus-cart-v1';

const lineKey = (i) => [i.id, i.size, i.syrup || '', i.milk || ''].join('|');

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const key = lineKey(a.item);
      const found = state.find((l) => l.key === key);
      if (found) return state.map((l) => (l.key === key ? { ...l, qty: l.qty + (a.item.qty || 1) } : l));
      return [...state, { ...a.item, key, qty: a.item.qty || 1 }];
    }
    case 'qty':
      return state.map((l) => (l.key === a.key ? { ...l, qty: Math.max(0, l.qty + a.delta) } : l)).filter((l) => l.qty > 0);
    case 'remove': return state.filter((l) => l.key !== a.key);
    case 'clear': return [];
    default: return state;
  }
}

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], load);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0); // increments on add → navbar badge animates
  const [pickup, setPickupState] = useState(() => localStorage.getItem('brewhaus-pickup') || 'umi');
  const setPickup = (id) => { setPickupState(id); try { localStorage.setItem('brewhaus-pickup', id); } catch { /* ignore */ } };

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ } }, [items]);

  const value = useMemo(() => {
    const count = items.reduce((n, l) => n + l.qty, 0);
    const subtotal = items.reduce((n, l) => n + l.qty * l.unitPrice, 0);
    return {
      items, count, subtotal, open, bump, pickup, setPickup,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      add: (item, { openDrawer = false } = {}) => { dispatch({ type: 'add', item }); setBump((b) => b + 1); if (openDrawer) setOpen(true); },
      changeQty: (key, delta) => dispatch({ type: 'qty', key, delta }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    };
  }, [items, open, bump, pickup]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
