import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Marquee from './marquee';
import Footer from './footer';
import ScrollToTop from './scrollToTop';
import CartDrawer from './CartDrawer';

const TITLES = {
  '/': 'Brewhaus — Life Begins After Coffee',
  '/menu': 'Menu — Brewhaus',
  '/locations': 'Locations — Brewhaus',
  '/about': 'About Us — Brewhaus',
  '/news': 'News — Brewhaus',
  '/licenses': 'Licenses — Brewhaus',
  '/changelog': 'Changelog — Brewhaus',
};

// Общая обёртка: страница + бегущая лента + футер. Плавное появление при смене страницы.
export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const known = TITLES[pathname];
    if (known) document.title = known;
    else if (pathname.startsWith('/product/')) document.title = 'Product — Brewhaus';
    else if (pathname.startsWith('/news/')) document.title = 'News — Brewhaus';
    else document.title = 'Not Found — Brewhaus';
  }, [pathname]);
  return (
    <>
      <ScrollToTop />
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Marquee />
      <Footer compact={pathname === '/'} />
      <CartDrawer />
    </>
  );
}
