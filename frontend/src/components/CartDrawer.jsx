import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { LOCATIONS } from '../data/site';

const money = (n) => `$${n.toFixed(2)}`;

// Панель корзины: список -> оформление (демо, без оплаты) -> «заказ принят».
export default function CartDrawer() {
  const { items, total, count, open, closeCart, openerRef, setQty, remove, clear } = useCart();
  const [step, setStep] = useState('cart'); // cart | checkout | done
  const [orderId, setOrderId] = useState('');
  const [form, setForm] = useState({ name: '', email: '', location: LOCATIONS[0].id });
  const titleRef = useRef(null);

  // Esc закрывает, фон не прокручивается
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const opener = openerRef.current;
    titleRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [open, closeCart, openerRef]);

  // После закрытия возвращаем панель к списку (но «заказ принят» оставляем до закрытия)
  useEffect(() => {
    if (open) return undefined;
    const t = setTimeout(() => setStep((s) => (s === 'done' || items.length === 0 ? 'cart' : s)), 400);
    return () => clearTimeout(t);
  }, [open, items.length]);

  // Нажатая кнопка исчезает вместе с шагом — переносим фокус на заголовок
  const goTo = (next) => {
    setStep(next);
    titleRef.current?.focus();
  };

  const submit = (e) => {
    e.preventDefault();
    setOrderId(`BH-${Math.floor(1000 + Math.random() * 9000)}`);
    clear();
    goTo('done');
  };

  const place = LOCATIONS.find((l) => l.id === form.location) ?? LOCATIONS[0];
  const field =
    "w-full h-11 px-3 rounded-lg bg-white/60 border border-[#1d4e1a]/20 text-[#1d4e1a] font-['Cabin_Condensed'] text-base focus:outline-none focus:border-[#1d4e1a] focus:ring-2 focus:ring-[#1d4e1a]/20";

  return (
    <>
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/45 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        aria-hidden={!open}
        inert={!open}
        className={`fixed top-0 right-0 bottom-0 z-[70] w-full max-w-[420px] bg-[#fcf3d9] text-[#1d4e1a] flex flex-col transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          open ? 'translate-x-0 shadow-[-20px_0_60px_rgba(0,0,0,.25)]' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between px-6 h-[72px] border-b border-[#1d4e1a]/10 shrink-0">
          <h2 ref={titleRef} tabIndex={-1} className="font-['Calistoga'] text-2xl focus:outline-none">
            {step === 'checkout' ? 'Checkout' : step === 'done' ? 'Thank you!' : 'Your cart'}
            {step === 'cart' && count > 0 && <span className="ml-2 text-base text-[#1d4e1a]/60">({count})</span>}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 -mr-2 rounded-full hover:bg-[#1d4e1a]/10 transition-colors"
          >
            <X size={22} />
          </button>
        </header>

        {step === 'done' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 px-8">
            <div className="w-16 h-16 rounded-full bg-[#1d4e1a] text-[#ffecb8] flex items-center justify-center">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12.5l5 5L20 6.5" />
              </svg>
            </div>
            <p className="font-['Calistoga'] text-3xl">Order accepted</p>
            <p className="font-['Cabin_Condensed'] text-lg leading-snug">
              Order <b>{orderId}</b> will be ready for pickup at
              <br />
              {place.address}.
            </p>
            <p className="font-['Cabin_Condensed'] text-sm text-[#1d4e1a]/60">This is a demo — no payment was taken.</p>
            <button type="button" onClick={closeCart} className="btn btn-green mt-2">
              Back to the site
            </button>
          </div>
        )}

        {step === 'cart' && items.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 px-8">
            <ShoppingBag size={44} strokeWidth={1.4} />
            <p className="font-['Calistoga'] text-2xl">Your cart is empty</p>
            <p className="font-['Cabin_Condensed'] text-lg text-[#1d4e1a]/70">Pick a drink or a treat from the menu.</p>
            <Link to="/menu" onClick={closeCart} className="btn btn-green mt-2">Explore Menu</Link>
          </div>
        )}

        {step === 'cart' && items.length > 0 && (
          <>
            <ul className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4 pb-4 border-b border-[#1d4e1a]/10 last:border-0">
                  <img src={i.image} alt="" className="w-20 h-20 rounded-xl bg-[#1d4e1a] object-cover shrink-0" />
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex justify-between gap-2">
                      <span className="font-['Calistoga'] text-lg leading-tight">{i.name}</span>
                      <button type="button" onClick={() => remove(i.key)} aria-label={`Remove ${i.name}`} className="p-2 -mt-2 -mr-2 rounded-full hover:bg-[#1d4e1a]/10 transition-colors shrink-0">
                        <X size={16} />
                      </button>
                    </div>
                    <span className="font-['Cabin_Condensed'] text-sm text-[#1d4e1a]/70">
                      {[i.size, i.milk && `${i.milk} milk`, i.syrup && `${i.syrup} syrup`].filter(Boolean).join(' · ')}
                    </span>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#1d4e1a]/20">
                        <button type="button" onClick={() => setQty(i.key, i.qty - 1)} aria-label="Decrease quantity" className="p-2.5 rounded-full hover:bg-[#1d4e1a]/10 transition-colors"><Minus size={14} /></button>
                        <span className="w-7 text-center font-['Cabin_Condensed'] text-base" aria-live="polite">{i.qty}</span>
                        <button type="button" onClick={() => setQty(i.key, i.qty + 1)} aria-label="Increase quantity" className="p-2.5 rounded-full hover:bg-[#1d4e1a]/10 transition-colors"><Plus size={14} /></button>
                      </div>
                      <span className="font-['Calistoga'] text-lg">{money(i.price * i.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="px-6 py-5 border-t border-[#1d4e1a]/10 flex flex-col gap-4 shrink-0">
              <div className="flex justify-between font-['Calistoga'] text-xl">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
              <button type="button" onClick={() => goTo('checkout')} className="btn btn-green w-full justify-center">
                Checkout
              </button>
            </footer>
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={submit} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 px-6 py-5 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 font-['Cabin_Condensed'] text-base">
                Name
                <input className={field} required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="flex flex-col gap-1.5 font-['Cabin_Condensed'] text-base">
                Email
                <input className={field} type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
              <label className="flex flex-col gap-1.5 font-['Cabin_Condensed'] text-base">
                Pick up at
                <select className={field} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
                  {LOCATIONS.map((l) => (
                    <option key={l.id} value={l.id}>{l.area} — {l.address}</option>
                  ))}
                </select>
              </label>
              <p className="font-['Cabin_Condensed'] text-sm text-[#1d4e1a]/60">Demo checkout: no payment details are needed and nothing is charged.</p>
            </div>
            <footer className="px-6 py-5 border-t border-[#1d4e1a]/10 flex flex-col gap-3 shrink-0">
              <div className="flex justify-between font-['Calistoga'] text-xl">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
              <button type="submit" className="btn btn-green w-full justify-center">Place order</button>
              <button type="button" onClick={() => goTo('cart')} className="font-['Cabin_Condensed'] text-base underline underline-offset-4 hover:opacity-70 transition-opacity">
                Back to cart
              </button>
            </footer>
          </form>
        )}
      </aside>
    </>
  );
}
