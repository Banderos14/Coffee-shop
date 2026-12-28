import { Link } from 'react-router-dom';
import Navbar from "../components/navbar";
import Order from "../components/order";
import Marquee from "../components/marquee";
import LocationsExplorer from "../components/LocationsExplorer";
import NeedHelp from "../components/NeedHelp";
import GoodVibes from "../components/GoodVibes";
import NewsCard from "../components/NewsCard";
import Reveal from "../components/Reveal";
import { NEWS } from "../data/news";

import cupBlack from '../assets/hero/cup-black_coffee.webp';
import cupEspresso from '../assets/hero/cup-espresso.webp';
import cupCold from '../assets/hero/cup-cold_brew.webp';
import QuoteIcon from "../components/QuoteIcon";
import { products } from "../data/productData";
import coffee_cup from "../assets/menu/webp/black_coffee.webp";
import cold_drink_cup from "../assets/menu/webp/virgin_mojito.webp";
import bakery_cup from "../assets/menu/webp/brownie.webp";
import cold_brew from "../assets/menu/webp/cold_brew.webp";
import iced_latte from "../assets/menu/webp/iced_latte.webp";
import macaroons from "../assets/menu/webp/macaroon.webp";
import cappuccino from "../assets/menu/webp/cappuccino.webp";
import coffee_left_block_5 from "../assets/photos/hq/review-left.webp";
import coffee_center_block_5 from "../assets/photos/hq/review-center.webp";
import coffee_right_block_5 from "../assets/photos/hq/review-right.webp";

const CATEGORY_TILES = [
  { id: "coffee", label: "Coffee", img: coffee_cup },
  { id: "cold-drinks", label: "Cold Drinks", img: cold_drink_cup },
  { id: "bakery", label: "Bakery", img: bakery_cup },
];

const POPULAR = [
  { id: "cold_brew", img: cold_brew },
  { id: "iced_latte", img: iced_latte },
  { id: "macaroon", img: macaroons },
  { id: "cappuccino", img: cappuccino },
];

const REVIEWS = [
  {
    text: "Brewhaus has spoiled other coffee shops for me – in the best way. Great espresso, fresh pastries, and a team that makes you feel like a regular from day one.",
    author: "Patrick M. – Espresso lover",
    photo: coffee_left_block_5,
  },
  {
    text: "I stop by every morning before work, and it's the best part of my day. The iced latte is my go-to, but I've honestly never had a bad drink here. Everything tastes handcrafted and full of care.",
    author: "Jordan T. – Iced latte addict",
    photo: coffee_center_block_5,
  },
  {
    text: "Always a warm, welcoming vibe — perfect for a quick coffee or a quiet read. The banana bread? Totally addictive.",
    author: "Sofia R. – Coffee fan",
    photo: coffee_right_block_5,
  },
];

const Home = () => {
  return (
    <>
      {/* Блок с зеленым фоном */}
      <div className="bg-[#1d4e1a]">
        <Navbar />
        <div className="w-full text-[#ffecb8] flex flex-col items-center gap-3 px-6">
          <h1 className="text-center max-w-[680px] text-5xl md:text-[80px] lg:text-[96px] font-normal font-['Calistoga'] leading-[1.1]">Life Begins After Coffee</h1>
          <p className="text-center max-w-96 text-lg font-['Cabin_Condensed'] leading-normal tracking-tight">Because great coffee is the start of something even greater.</p>
        </div>
        <div className="w-full mx-auto max-w-[312px] sm:max-w-none px-0 sm:px-6 mt-8 flex flex-col sm:flex-row justify-center gap-2.5">
          <Link to="/menu" className="btn btn-cream">Explore Menu</Link>
          <Link to="/locations" className="btn btn-outline-cream">Our Locations</Link>
        </div>
        <div className="mt-10 md:mt-16 flex justify-center overflow-hidden px-6 md:px-0">
          <div className="hero-cups hidden md:block relative w-full max-w-[1312px] aspect-[1312/440] cup-rise" role="img" aria-label="Three Brewhaus coffee cups: Black Coffee, Espresso and Cold Brew">
            <img src={cupBlack} alt="" width="972" height="972" className="hero-cup hero-cup--left" />
            <img src={cupEspresso} fetchPriority="high" alt="" width="972" height="972" className="hero-cup hero-cup--center" />
            <img src={cupCold} alt="" width="972" height="972" className="hero-cup hero-cup--right" />
          </div>
          <div className="md:hidden relative w-[264px] h-[280px] overflow-hidden cup-rise">
            <img src={cupEspresso} fetchPriority="high" alt="Brewhaus Espresso cup" width="972" height="972" className="absolute max-w-none w-[372px] -left-[54px] -top-[92px]" />
          </div>
        </div>
        <Marquee />


      {/* Категории */}
      <div className="w-full bg-[#fcf3d9] flex justify-center py-[104px] md:py-40 px-6 md:px-10">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-12 md:gap-20">
          <Reveal as="h2" className="max-w-[480px] text-center text-[#1d4e1a] text-5xl md:text-6xl font-normal font-['Calistoga'] leading-tight">Find and Get What You Love</Reveal>
          <div className="self-stretch grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {CATEGORY_TILES.map((c, i) => (
              <Reveal key={c.id} delay={i * 90}>
                <Link to={`/menu#${c.id}`} className="cat-tile group flex md:flex-col items-center gap-5 md:gap-8 md:px-5 lg:px-12">
                  <div className="shrink-0 w-[126px] md:w-full aspect-square rounded-full bg-[#1d4e1a] overflow-hidden">
                    <img src={c.img} alt={c.label} loading="lazy" className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" />
                  </div>
                  <div className="md:self-stretch md:text-center text-[#1d4e1a] text-2xl md:text-3xl font-normal font-['Calistoga'] leading-9 tracking-tight">{c.label}</div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Популярное */}
      <div className="w-full bg-[#fcf3d9] border-t border-b border-[#1d4e1a]/10 flex justify-center py-[104px] md:py-40 px-6 md:px-10">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-12 md:gap-16">
          <div className="self-stretch flex flex-col items-center gap-3">
            <h2 className="max-w-[480px] text-center text-[#1d4e1a] text-5xl md:text-6xl font-normal font-['Calistoga'] leading-tight">Loved by Locals</h2>
            <p className="max-w-96 text-center text-[#1d4e1a] text-lg font-['Cabin_Condensed'] leading-normal tracking-tight">Local go-to's everyone loves — handpicked and always fresh.</p>
          </div>
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 md:gap-y-10">
            {POPULAR.map((item, i) => {
              const product = products.find((p) => p.id === item.id);
              if (!product) return null;
              return (
                <Reveal key={item.id} delay={i * 80}>
                  <Link to={`/product/${product.id}`} className="product-card group flex flex-col gap-3">
                    <div className="relative aspect-square w-full bg-[#1d4e1a] rounded-3xl overflow-hidden">
                      <img src={item.img} alt={product.name} loading="lazy" className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" />
                      {product.isNew && (
                        <span className="absolute left-4 top-4 px-2 pt-0.5 pb-1 bg-[#fcf3d9] rounded-full outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 text-[#1d4e1a] text-sm font-['Cabin_Condensed'] leading-none tracking-wide">New</span>
                      )}
                    </div>
                    <div className="px-2 flex items-center gap-5">
                      <span className="product-name flex-1 text-[#1d4e1a] text-xl font-['Calistoga'] leading-normal tracking-tight">{product.name}</span>
                      <span className="text-[#1d4e1a]/70 text-xl font-['Calistoga'] leading-normal tracking-tight">${product.price.Small.toFixed(2)}</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Link to="/menu" className="btn btn-green">Explore Menu</Link>
        </div>
      </div>

      <GoodVibes />

      {/* Отзывы */}
      <div className="bg-[#fcf3d9] w-full px-6 md:px-10 py-[104px] md:py-40 flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-12 md:gap-16">
          <Reveal as="h2" className="max-w-[480px] text-center text-[#1d4e1a] text-5xl md:text-6xl font-normal font-['Calistoga'] leading-tight">What People Love About Us</Reveal>
          <div className="self-stretch grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {REVIEWS.map((r, i) => (
              <Reveal key={r.author} delay={i * 90} className={`flex flex-col md:grid md:grid-cols-2 lg:flex gap-4 md:gap-6 lg:h-[640px] ${i === 1 ? 'lg:flex-col-reverse' : 'lg:flex-col'}`}>
                <figure className="review-card px-5 md:px-6 py-7 md:py-8 bg-[#1d4e1a]/5 rounded-3xl outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 flex flex-col gap-5">
                  <QuoteIcon />
                  <blockquote className="max-w-80 text-[#1d4e1a] text-base font-normal font-['Calistoga'] leading-snug tracking-tight">{r.text}</blockquote>
                  <figcaption className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed'] leading-none tracking-wide">{r.author}</figcaption>
                </figure>
                <img src={r.photo} alt="" loading="lazy" className="w-full aspect-[4/3] md:aspect-auto md:h-full lg:h-auto lg:flex-1 min-h-0 object-cover rounded-3xl border border-[#1d4e1a]/10" />
              </Reveal>
            ))}
          </div>
          <Link to="/locations" className="btn btn-green">Our Locations</Link>
        </div>
      </div>

      {/* Блок с картой */}
      <div className="w-full px-6 md:px-10 py-[104px] md:py-40 bg-[#1d4e1a] flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex flex-col gap-[104px]">
          <div className="flex flex-col gap-16">
            <div className="flex flex-col items-center gap-3">
              <h2 className="max-w-[480px] text-center text-[#fcf3d9] text-5xl md:text-6xl font-normal font-['Calistoga'] leading-tight">Nearby Cafés</h2>
              <p className="max-w-96 text-center text-[#fcf3d9] text-lg font-['Cabin_Condensed'] leading-normal tracking-tight">Find a Brewhaus nearby and stop in for your favorite drink.</p>
            </div>
            <LocationsExplorer />
          </div>
          <NeedHelp />
        </div>
      </div>

      {/* Блок "Что нового?" */}
      <div className="w-full bg-[#fcf3d9] self-stretch px-6 md:px-10 py-24 md:py-40 inline-flex flex-col justify-start items-center">
        <div className="w-full max-w-[1200px] flex flex-col justify-start items-start gap-16">
          <div className="self-stretch flex flex-col md:flex-row md:justify-between md:items-end gap-6">
            <h2 className="flex-1 max-w-[480px] text-[#1d4e1a] text-5xl md:text-6xl font-normal font-['Calistoga'] leading-tight">What's New at Our Coffee Shop</h2>
            <Link to="/news" className="btn btn-green self-start md:self-auto">View All</Link>
          </div>
          <div className="self-stretch grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
                <NewsCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      <Order />
      </div>
    </>
  );
};

export default Home;
