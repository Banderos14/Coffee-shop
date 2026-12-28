import { useRef, useState, useEffect } from 'react';

const ANIM_MS = 1700; // чашка падает в корзину, корзина уезжает вправо
const ADDED_MS = 1500; // «Added!»

/**
 * AddToCartButton — корзина стоит на месте иконки. По клику надпись исчезает,
 * сверху в корзину падает чашка, корзина уезжает вправо, появляется «Added!».
 */
export default function AddToCartButton({
  label = 'Add to cart',
  onAdd = () => {},
  disabled = false,
}) {
  const [phase, setPhase] = useState('idle'); // idle | animating | added
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function handleClick() {
    if (disabled || phase === 'animating') return;
    timers.current.forEach(clearTimeout);
    setPhase('animating');
    try {
      onAdd();
    } catch {
      /* ошибка добавления не должна ломать анимацию */
    }
    timers.current = [
      setTimeout(() => setPhase('added'), ANIM_MS),
      setTimeout(() => setPhase('idle'), ANIM_MS + ADDED_MS),
    ];
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-live="polite"
      className={`a2c ${phase === 'animating' ? 'is-animating' : ''} ${phase === 'added' ? 'is-added' : ''}`}
    >
      <span className="a2c-label">
        <span className="a2c-cart" aria-hidden="true">
          <svg className="a2c-cup" viewBox="0 0 12 15" width="12" height="15">
            <rect x="0.5" y="0" width="11" height="3" rx="1.2" fill="#ffecb8" />
            <path d="M1.6 3h8.8l-1.1 10.6a1.2 1.2 0 0 1-1.2 1H3.9a1.2 1.2 0 0 1-1.2-1L1.6 3Z" fill="#ffecb8" />
            <rect x="3.8" y="6" width="4.4" height="5" rx=".8" fill="#1d4e1a" />
          </svg>
          <svg className="a2c-cart-svg" viewBox="0 0 28 24" width="28" height="24" fill="none" stroke="#ffecb8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1.5 2h3.8l2.6 12.4a1.6 1.6 0 0 0 1.6 1.3h11.2a1.6 1.6 0 0 0 1.6-1.2L24.4 6H6.2" />
            <circle className="a2c-wheel" cx="10.5" cy="20.2" r="1.9" fill="#ffecb8" stroke="none" />
            <circle className="a2c-wheel" cx="20" cy="20.2" r="1.9" fill="#ffecb8" stroke="none" />
          </svg>
        </span>
        <span className="a2c-text">{label}</span>
      </span>

      <span className="a2c-added" aria-hidden={phase !== 'added'}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
        Added!
      </span>
    </button>
  );
}
