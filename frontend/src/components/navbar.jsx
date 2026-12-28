import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Logo from '../assets/Logo.svg';
import { BANNER_TEXT, NAV_LEFT, NAV_RIGHT, NAV_ALL } from '../data/site';

const BANNER_KEY = 'brewhaus:banner-closed';

const linkClass = ({ isActive }) =>
  `nav-link text-[#ffecb8] text-base font-['Cabin_Condensed'] leading-tight tracking-tight ${
    isActive ? 'is-active' : ''
  }`;

const NavItem = ({ to, label }) => (
  <div className="px-2 pt-0.5 pb-1 flex justify-center items-center">
    <NavLink to={to} className={linkClass}>
      {label}
    </NavLink>
  </div>
);

// Сама «таблетка» навигации + выпадающее меню на мобильном.
function CartButton({ className = '' }) {
  const { count, openCart } = useCart();
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
      className={`flex items-center justify-center rounded-full text-[#ffecb8] transition-colors hover:bg-white/10 ${className}`}
    >
      <ShoppingBag size={22} />
      {count > 0 && (
        <span key={count} className="cart-badge absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ffecb8] text-[#1d4e1a] text-[11px] leading-[18px] font-['Cabin_Condensed'] font-bold text-center">
          {count}
        </span>
      )}
    </button>
  );
}

function Pill() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="flex flex-col items-center w-full">
      <nav
        aria-label="Main"
        className="pointer-events-auto relative p-3 bg-[#1d4e1a] rounded-full flex items-center gap-5 md:gap-10 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
      >
        {/* Телефон: корзина — логотип — меню, с равными отступами */}
        <CartButton className="relative w-10 h-10 md:hidden" />

        <div className="hidden md:flex items-center gap-8">
          {NAV_LEFT.map((l) => (
            <NavItem key={l.to} {...l} />
          ))}
        </div>

        <Link
          to="/"
          aria-label="Brewhaus — home"
          className="logo-link block"
          onClick={(e) => {
          if (pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0 });
          }
        }}
        >
          <img src={Logo} alt="Brewhaus" width="40" height="40" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_RIGHT.map((l) => (
            <NavItem key={l.to} {...l} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-full text-[#ffecb8] hover:bg-white/10 transition-colors"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
        <CartButton className="hidden md:flex absolute left-full ml-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1d4e1a] shadow-[0_10px_30px_rgba(0,0,0,0.18)]" />
      </nav>

      {open && (
        <div className="pointer-events-auto md:hidden mt-3 w-full max-w-sm bg-[#1d4e1a] rounded-3xl p-3 flex flex-col animate-fade-down shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
          {NAV_ALL.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-2xl text-[#ffecb8] font-['Calistoga'] text-xl hover:bg-white/10 transition-colors ${
                  isActive ? 'bg-white/10' : ''
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

const Navbar = ({ banner = true }) => {
  const [showBanner, setShowBanner] = useState(() => {
    try {
      return sessionStorage.getItem(BANNER_KEY) !== '1';
    } catch {
      return true; // хранилище заблокировано браузером
    }
  });
  const [floating, setFloating] = useState(false);
  const staticRef = useRef(null);

  const closeBanner = () => {
    try {
      sessionStorage.setItem(BANNER_KEY, '1');
    } catch {
      /* хранилище недоступно — баннер вернётся после перезагрузки */
    }
    setShowBanner(false);
  };

  // Навбар не липнет при прокрутке вниз. Как только пользователь начинает
  // прокручивать вверх — закреплённая копия плавно выезжает сверху и остаётся,
  // пока на экране не окажется обычное (естественное) положение навбара.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const naturalBottom = staticRef.current?.getBoundingClientRect().bottom ?? 0;

      if (naturalBottom > 0) {
        setFloating(false); // обычный навбар на экране — копия не нужна
        last = y;
        return;
      }
      const delta = y - last;
      if (delta < -6) {
        setFloating(true); // прокрутка вверх
        last = y;
      } else if (delta > 6) {
        setFloating(false); // прокрутка вниз
        last = y;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {banner && showBanner && (
        <div className="w-full bg-[#ffecb8] border-b border-green-900/10 px-1 py-1.5 flex items-center relative animate-fade-down">
          <div className="flex-1 text-center text-[#1d4e1a] text-sm font-['Cabin_Condensed'] leading-none tracking-wide px-6 [text-wrap:balance]">
            {BANNER_TEXT}
          </div>
          <button
            type="button"
            onClick={closeBanner}
            className="p-1.5 mr-1 rounded-full hover:bg-[#1d4e1a]/10 transition-colors"
            aria-label="Close banner"
          >
            <X size={12} color="#1d4e1a" />
          </button>
        </div>
      )}

      {/* Обычный навбар — уезжает вместе со страницей */}
      <div ref={staticRef} className="relative z-40 flex flex-col items-center mt-8 mb-[60px] px-4">
        <Pill />
      </div>

      {/* Закреплённая копия — выезжает при прокрутке вверх */}
      <div
        aria-hidden={!floating}
        inert={!floating}
        className={`fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          floating ? 'translate-y-0 opacity-100' : '-translate-y-[140%] opacity-0'
        }`}
      >
        <div className="w-full max-w-[1200px] flex justify-center">
          <Pill />
        </div>
      </div>
    </>
  );
};

export default Navbar;
