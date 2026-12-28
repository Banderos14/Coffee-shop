import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Положение прокрутки для каждой записи истории (живёт до перезагрузки).
const positions = new Map();

// Новая страница — наверх; #якорь — плавно к нему; «Назад/Вперёд» — туда, где были.
export default function ScrollToTop() {
  const { key, pathname, hash } = useLocation();
  const navType = useNavigationType();

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useLayoutEffect(() => {
    let timer;
    const saved = navType === 'POP' ? positions.get(key) : undefined;

    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else if (hash) {
      // даём странице отрисоваться
      timer = setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110 });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const save = () => positions.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', save);
    };
  }, [key, pathname, hash, navType]);

  return null;
}
