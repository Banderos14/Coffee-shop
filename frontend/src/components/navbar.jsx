import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from '../assets/Logo.svg';

const leftItems = [{ label: 'Menu', to: '/menu' }, { label: 'Locations', to: '/locations' }];
const rightItems = [{ label: 'About Us', to: '/about' }, { label: 'News', to: '/news' }];

const Item = ({ item, onClick, mobile }) => (
  <NavLink
    to={item.to}
    onClick={onClick}
    className={({ isActive }) =>
      `relative text-butter font-body tracking-tight leading-tight transition-all duration-300 rounded-full
       ${mobile ? 'min-h-12 px-4 flex items-center text-lg hover:bg-butter/10 active:bg-butter/10' : 'px-2 pt-0.5 pb-1 text-base hover:bg-butter/10 hover:-translate-y-px'}
       ${isActive ? (mobile ? 'bg-butter/10' : 'font-semibold') : ''}`
    }
  >
    {({ isActive }) => (
      <>
        {item.label}
        {!mobile && <span aria-hidden className={`absolute left-1/2 -translate-x-1/2 -bottom-1 h-0.5 rounded-full bg-butter transition-all duration-300 ${isActive ? 'w-4' : 'w-0'}`} />}
      </>
    )}
  </NavLink>
);

const Navbar = ({ showBanner: bannerEnabled = true, className = "mb-10 lg:mb-[60px]" }) => {
  const [showBanner, setShowBanner] = useState(() => bannerEnabled && sessionStorage.getItem('bh-banner') !== '0');
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeBanner = () => { sessionStorage.setItem('bh-banner', '0'); setShowBanner(false); };
  const closeMenu = () => setMenuOpen(false);

  return (
    // The sticky wrapper spans the full width; let clicks pass through its empty areas.
    <div className={`sticky top-0 z-50 w-full flex flex-col items-center pointer-events-none ${className}`}>
      {showBanner && (
        <div className="pointer-events-auto w-full bg-butter border-b border-forest/10 px-6 py-1.5 flex items-center justify-center relative animate-fade-in">
          <p className="max-w-[800px] text-center text-forest text-sm font-body leading-snug tracking-wider pr-5">
            Buy one coffee, get one free — this week only (April 14–20)
          </p>
          <button type="button" onClick={closeBanner} className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-forest/10 transition-colors" aria-label="Close banner">
            <svg width="12" height="12" viewBox="0 0 12 12" stroke="#1d4e1a" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" /></svg>
          </button>
        </div>
      )}

      {/* Desktop / tablet pill */}
      <nav aria-label="Main" className="pointer-events-auto hidden md:flex relative mt-8 p-[18px] bg-forest rounded-full items-center gap-[120px] shadow-[0_14px_40px_-14px_rgba(0,0,0,.55)] ring-1 ring-butter/10">
        <div className="flex items-center gap-8">{leftItems.map((i) => <Item key={i.to} item={i} />)}</div>
        <div className="flex items-center gap-8">{rightItems.map((i) => <Item key={i.to} item={i} />)}</div>
        <Link to="/" aria-label="Brewhaus home" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hover:scale-110 hover:-rotate-6 transition-transform duration-300">
          <img src={Logo} alt="Brewhaus" width="40" height="40" />
        </Link>
      </nav>

      {/* Phone pill: logo left, burger right */}
      <nav aria-label="Main" className="pointer-events-auto md:hidden relative mt-6 w-[250px] max-w-[calc(100vw-2rem)] p-2 bg-forest rounded-full flex items-center justify-between shadow-[0_14px_40px_-14px_rgba(0,0,0,.55)]">
        <Link to="/" onClick={closeMenu} aria-label="Brewhaus home"><img src={Logo} alt="Brewhaus" width="40" height="40" /></Link>
        <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-controls="mobile-nav-panel" aria-label={menuOpen ? "Close navigation" : "Open navigation"} className="w-10 h-10 flex items-center justify-center rounded-full bg-butter text-forest active:scale-90 transition-transform">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 8h14M5 12h14M5 16h14" />}
          </svg>
        </button>
        <div id="mobile-nav-panel" className={`absolute top-full left-0 right-0 mt-2 p-2 bg-forest rounded-3xl ring-1 ring-butter/15 shadow-[0_16px_40px_rgba(0,0,0,0.35)] flex flex-col origin-top transition-all duration-300 ${menuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
          {[...leftItems, ...rightItems].map((item, i) => (
            <div key={item.to} style={{ transitionDelay: menuOpen ? `${60 + i * 50}ms` : '0ms' }} className={`transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
              <Item item={item} onClick={closeMenu} mobile />
            </div>
          ))}
        </div>
      </nav>

      {menuOpen && <div className="pointer-events-auto md:hidden fixed inset-0 -z-10" aria-hidden="true" onClick={closeMenu} />}
    </div>
  );
};

export default Navbar;
