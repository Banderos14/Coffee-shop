import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const FREE_PASTRY_AT = 25;

export default function CartDrawer() {
  const { open, closeCart, items, subtotal, count, changeQty, remove, clear } = useCart();
  const [done, setDone] = useState(null);
  const placeOrder = () => { setDone({ total: subtotal, n: Math.floor(1000 + Math.random() * 9000) }); clear(); };
  useEffect(() => { if (!open) { const t = setTimeout(() => setDone(null), 500); return () => clearTimeout(t); } }, [open]);
  const { pathname } = useLocation();

  useEffect(() => { closeCart(); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, closeCart]);

  const left = Math.max(0, FREE_PASTRY_AT - subtotal);
  const pct = Math.min(100, (subtotal / FREE_PASTRY_AT) * 100);

  return (
    <div className={`fixed inset-0 z-[100] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div onClick={closeCart} className={`absolute inset-0 bg-forest-dark/60 backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside
        role="dialog" aria-modal="true" aria-label="Your order"
        className={`absolute right-0 top-0 h-full w-full max-w-[460px] bg-cream rounded-l-[28px] shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 pt-7 pb-5 border-b border-forest/10">
          <h2 className="font-display text-3xl text-forest">Your Order <span className="font-body text-lg text-forest/60">· {count} {count === 1 ? 'item' : 'items'}</span></h2>
          <button onClick={closeCart} aria-label="Close cart" className="w-10 h-10 rounded-full border border-forest/20 grid place-items-center hover:bg-forest hover:text-cream transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 2l10 10M12 2L2 12" /></svg>
          </button>
        </div>

        {done ? (
          <div className="flex-1 grid place-items-center px-8 text-center animate-fade-in">
            <div>
              <div className="mx-auto w-20 h-20 rounded-full bg-forest text-butter grid place-items-center mb-5 animate-pop">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </div>
              <p className="font-display text-3xl text-forest">Order #BH-{done.n}</p>
              <p className="text-forest/75 text-lg mt-2 mb-6">Thank you! Your ${done.total.toFixed(2)} order will be ready for pickup in about 10 minutes.</p>
              <button onClick={closeCart} className="btn-primary">Back to browsing</button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 grid place-items-center px-8 text-center">
            <div>
              <div className="mx-auto w-20 h-20 rounded-full bg-forest text-butter grid place-items-center mb-5">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8h12l-1 11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              </div>
              <p className="font-display text-2xl text-forest">Your cart is empty</p>
              <p className="text-forest/70 text-lg mt-1 mb-6">Pick something delicious from the menu.</p>
              <Link to="/menu" className="btn-primary">Explore Menu</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mx-6 sm:mx-8 mt-5 p-4 rounded-2xl bg-forest/5">
              <p className="text-forest text-base">
                {left > 0 ? <>Add <b>${left.toFixed(2)}</b> more for a free pastry 🥐</> : <b>You unlocked a free pastry! 🎉 Ask at pickup.</b>}
              </p>
              <div className="h-2 rounded-full bg-forest/10 mt-2.5 overflow-hidden"><div className="h-full bg-forest rounded-full transition-all duration-700" style={{ width: `${pct}%` }} /></div>
            </div>
            <ul className="flex-1 overflow-y-auto px-6 sm:px-8 py-2">
              {items.map((l) => (
                <li key={l.key} className="flex gap-4 py-4 border-b border-forest/10 last:border-0 animate-fade-in">
                  <Link to={`/product/${l.id}`} className="w-20 h-20 shrink-0 rounded-2xl bg-forest overflow-hidden"><img src={l.image} alt="" className="w-full h-full object-cover" /></Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-3">
                      <p className="font-display text-xl text-forest leading-tight">{l.name}</p>
                      <p className="font-display text-lg text-forest">${(l.unitPrice * l.qty).toFixed(2)}</p>
                    </div>
                    <p className="text-sm text-forest/70 mt-0.5">{[l.size !== 'Small' || l.hasSizes ? l.size : null, l.syrup && `${l.syrup} syrup`, l.milk && `${l.milk} milk`].filter(Boolean).join(' · ') || 'Classic'}</p>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center rounded-full border border-forest/20">
                        <button onClick={() => changeQty(l.key, -1)} aria-label={`Decrease ${l.name}`} className="w-9 h-9 rounded-full hover:bg-forest hover:text-cream transition-colors text-lg">−</button>
                        <span className="w-7 text-center text-base" aria-live="polite">{l.qty}</span>
                        <button onClick={() => changeQty(l.key, 1)} aria-label={`Increase ${l.name}`} className="w-9 h-9 rounded-full hover:bg-forest hover:text-cream transition-colors text-lg">+</button>
                      </div>
                      <button onClick={() => remove(l.key)} className="text-sm text-forest/60 link-u hover:text-forest">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="px-6 sm:px-8 pt-5 pb-7 border-t border-forest/10 bg-butter/40 rounded-bl-[28px]">
              <div className="flex justify-between text-lg text-forest/80 mb-1"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-lg text-forest/80"><span>Pickup</span><span>Free</span></div>
              <div className="flex justify-between font-display text-2xl text-forest mt-3 mb-5"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
              <button onClick={placeOrder} className="btn-primary w-full !py-4 text-lg">Place pickup order</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
