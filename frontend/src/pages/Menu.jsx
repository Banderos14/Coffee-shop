import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { products } from '../data/productData';
import { useCart } from '../context/CartContext';

import Navbar from "../components/navbar";
import Order from "../components/order";
import Marquee from "../components/marquee";
import Footer from "../components/footer";

import logo_coffee from "../assets/menu/logo_coffee.png";
import logo_bakery from "../assets/menu/logo_bakery.png";
import logo_cold_drinks from "../assets/menu/logo_cold_drinks.png";

const categories = [
  { id: 'coffee', name: 'Coffee', icon: logo_coffee },
  { id: 'cold-drinks', name: 'Cold Drinks', icon: logo_cold_drinks },
  { id: 'bakery', name: 'Bakery', icon: logo_bakery },
];
const catOf = (name) => name.toLowerCase().replace(' ', '-');

const ProductCard = ({ product, index }) => {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const quickAdd = (e) => {
    e.preventDefault(); e.stopPropagation();
    add({
      id: product.id, name: product.name, image: product.image, size: 'Small',
      hasSizes: Object.keys(product.price).length > 1,
      syrup: null, milk: null, unitPrice: product.price.Small,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="reveal group flex flex-col gap-3" style={{ '--d': `${(index % 3) * 80}ms` }}>
      <div className="relative w-full aspect-square lg:aspect-auto lg:h-72 transition-all duration-500 group-hover:-translate-y-1.5">
        <Link to={`/product/${product.id}`} className="block w-full h-full bg-forest rounded-3xl overflow-hidden transition-shadow duration-500 group-hover:shadow-lift" aria-label={product.name}>
          <img className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" src={product.image} alt="" loading="lazy" />
        </Link>
        {product.isNew && (
          <div className="pointer-events-none px-2 pt-0.5 pb-1 left-3 top-3 sm:left-4 sm:top-4 absolute bg-butter rounded-full outline outline-1 -outline-offset-1 outline-forest/10">
            <span className="text-forest text-sm font-body leading-none tracking-wide">New</span>
          </div>
        )}
        <button
          type="button" onClick={quickAdd} aria-label={`Add ${product.name} to cart`}
          className={`absolute right-3 bottom-3 w-11 h-11 rounded-full grid place-items-center shadow-card transition-all duration-300 active:scale-90
            ${added ? 'bg-caramel text-white scale-110' : 'bg-butter text-forest hover:bg-cream'} lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0`}
        >
          {added
            ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>}
        </button>
      </div>
      <Link to={`/product/${product.id}`} className="w-full px-1 sm:px-2 flex flex-wrap justify-between items-baseline gap-x-2">
        <span className="min-w-0 text-forest text-base sm:text-xl font-display leading-normal tracking-tight link-u">{product.name}</span>
        <span className="shrink-0 text-forest/80 text-base sm:text-xl font-display leading-normal tracking-tight">${product.price?.Small?.toFixed(2)}</span>
      </Link>
    </div>
  );
};

const Menu = () => {
  const { hash } = useLocation();
  const sectionRefs = useRef({});
  const [active, setActive] = useState('coffee');

  const scrollToCat = (id) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 110, behavior: 'smooth' });
  };

  // Deep links such as /menu#bakery
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const t = setTimeout(() => scrollToCat(id), 120);
    return () => clearTimeout(t);
  }, [hash]);

  // Scroll-spy for the category list
  useEffect(() => {
    const onScroll = () => {
      let cur = categories[0].id;
      categories.forEach((c) => {
        const el = sectionRefs.current[c.id];
        if (el && el.getBoundingClientRect().top < 180) cur = c.id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-forest">
      <Navbar />
      <div className="w-full px-4 text-butter flex flex-col items-center gap-3 mb-8">
        <h1 className="w-full max-w-[680px] text-center heading-hero font-display animate-fade-up">Menu</h1>
        <p className="w-full max-w-96 text-center text-lg font-body leading-normal tracking-tight animate-fade-up" style={{ animationDelay: '.1s' }}>Handcrafted drinks and fresh pastries.</p>
      </div>
      <div className="w-full px-4 flex flex-wrap justify-center gap-2.5 mb-16 md:mb-28 lg:mb-[178px] animate-fade-up" style={{ animationDelay: '.2s' }}>
        <Link to="/locations" className="btn-light">Our Locations</Link>
        <Link to="/about" className="btn-ghost-light">About Us</Link>
      </div>
      <Marquee />

      <div className="w-full bg-cream px-4 sm:px-10 pt-12 md:pt-20 lg:pt-28 pb-20 md:pb-28 lg:pb-40 flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex flex-col lg:flex-row items-stretch lg:items-start gap-8 lg:gap-6">
          {/* Category list — sticky with scroll-spy */}
          <div className="w-full lg:flex-1 lg:max-w-72 lg:sticky lg:top-28 z-10">
            <div className="flex flex-wrap lg:flex-col justify-center lg:justify-start gap-x-3 gap-y-2 lg:gap-3 sticky top-20 lg:static bg-cream/90 backdrop-blur py-2 lg:py-0">
              {categories.map((c) => (
                <button
                  key={c.id} onClick={() => scrollToCat(c.id)} aria-current={active === c.id}
                  className={`lg:self-stretch inline-flex items-center gap-3 lg:gap-4 rounded-full lg:rounded-2xl pr-4 lg:pr-5 py-1.5 transition-all duration-300 ${active === c.id ? 'bg-forest text-butter shadow-card' : 'text-forest hover:bg-forest/5'}`}
                >
                  <img src={c.icon} alt="" className={`w-10 h-10 lg:w-14 lg:h-14 rounded-full transition-transform duration-300 ${active === c.id ? 'scale-105' : ''}`} />
                  <span className="text-lg lg:text-xl font-display">{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-16">
            {categories.map((c) => {
              const list = products.filter((p) => catOf(p.category) === c.id);
              return (
                <section key={c.id} id={c.id} ref={(el) => (sectionRefs.current[c.id] = el)} className="flex flex-col gap-10">
                  <div className="pt-10 border-t border-forest/10 flex items-end gap-5">
                    <h2 className="flex-1 text-forest text-3xl font-display leading-9 tracking-tight">{c.name}</h2>
                    <span className="text-forest text-sm font-body leading-none tracking-wide">{list.length} Items</span>
                  </div>
                  <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-6">
                    {list.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
      <Order />
      <Marquee />
      <Footer />
    </div>
  );
};

export default Menu;
