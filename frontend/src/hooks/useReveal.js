import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll-reveal for any element with the `.reveal` class.
 * Re-scans on route change so new pages animate in too.
 */
export default function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    // Wait a tick so freshly mounted route content is in the DOM.
    const t = setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach((e) => io.observe(e)), 30);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [pathname]);
}
