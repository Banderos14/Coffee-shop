import { useCart } from '../context/CartContext';

// Appears only once something is in the cart, so the Figma navbar stays untouched.
export default function FloatingCart() {
  const { count, subtotal, openCart, bump, open } = useCart();
  if (count === 0 || open) return null;
  return (
    <button
      key={bump} onClick={openCart} aria-label={`Open cart, ${count} items`}
      className="fixed z-[60] right-4 bottom-4 sm:right-8 sm:bottom-8 flex items-center gap-3 pl-4 pr-5 py-3 rounded-full bg-forest text-butter shadow-lift ring-1 ring-butter/20 animate-pop hover:-translate-y-1 active:scale-95 transition-transform duration-300"
    >
      <span className="relative">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8h12l-1 11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
        <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-caramel text-white text-[11px] font-semibold grid place-items-center">{count}</span>
      </span>
      <span className="font-body text-base tracking-tight">View order · ${subtotal.toFixed(2)}</span>
    </button>
  );
}
