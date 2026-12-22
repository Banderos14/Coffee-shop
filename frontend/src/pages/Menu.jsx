import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/productData';

import Navbar from '../components/navbar';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import Order from '../components/order';
import Marquee from '../components/marquee';
import Reveal from '../components/Reveal';

import logo_coffee from '../assets/menu/logo_coffee.png';
import logo_bakery from '../assets/menu/logo_bakery.png';
import logo_cold_drinks from '../assets/menu/logo_cold_drinks.png';

const CATEGORIES = [
  { id: 'coffee', label: 'Coffee', match: 'Coffee', icon: logo_coffee },
  { id: 'cold-drinks', label: 'Cold Drinks', match: 'Cold Drinks', icon: logo_cold_drinks },
  { id: 'bakery', label: 'Bakery', match: 'Bakery', icon: logo_bakery },
];

const Menu = () => {
  const [active, setActive] = useState('coffee');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  // Подсветка текущей категории при прокрутке
  useEffect(() => {
    const els = CATEGORIES.map((c) => document.getElementById(c.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="bg-[#1d4e1a] pb-[104px]">
        <Navbar />
        <PageHeader tone="green" title="Menu" subtitle="Handcrafted drinks and fresh pastries.">
          <Link to="/locations" className="btn btn-cream">Our Locations</Link>
          <Link to="/about" className="btn btn-outline-cream">About Us</Link>
        </PageHeader>
      </div>
      <Marquee />

      <div className="w-full bg-[#fcf3d9] px-6 md:px-10 pt-16 xl:pt-[120px] pb-[104px] md:pb-40 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col xl:flex-row gap-16 xl:gap-6 items-start">
          {/* Навигация по категориям */}
          <nav
            aria-label="Menu categories"
            className="w-full xl:w-[282px] xl:sticky xl:top-28 flex xl:flex-col gap-7 md:gap-8 xl:gap-5 overflow-x-auto xl:overflow-visible pb-2 xl:pb-0 -mx-6 px-6 md:mx-0 md:px-0"
          >
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollTo(c.id)}
                aria-current={active === c.id ? 'true' : undefined}
                className={`cat-nav shrink-0 xl:self-stretch flex items-center gap-4 h-12 md:h-14 transition-opacity duration-300 ${
                  active === c.id ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={c.icon} alt="" width="48" height="48" className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover" />
                <span className="text-[#1d4e1a] text-xl font-['Calistoga'] whitespace-nowrap">{c.label}</span>
              </button>
            ))}
          </nav>

          {/* Каталог */}
          <div className="flex-1 w-full flex flex-col gap-16">
            {CATEGORIES.map((c) => {
              const items = products.filter((p) => p.category === c.match);
              return (
                <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="flex flex-col gap-8 md:gap-10">
                  <div className="pt-8 md:pt-10 border-t border-[#1d4e1a]/10 flex items-end gap-4 md:gap-5">
                    <h2 id={`${c.id}-title`} className="flex-1 text-[#1d4e1a] text-2xl md:text-3xl font-['Calistoga'] leading-9 tracking-tight">
                      {c.label}
                    </h2>
                    <span className="text-[#1d4e1a] text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
                      {items.length} Items
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-8 md:gap-y-10">
                    {items.map((p, i) => (
                      <Reveal key={p.id} delay={(i % 3) * 70}>
                        <ProductCard product={p} />
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      <Order />
    </>
  );
};

export default Menu;
