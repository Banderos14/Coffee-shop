import { Link } from 'react-router-dom';
import { Heart, House, Smile, Leaf, Zap, Coffee, HandHeart, Sprout } from 'lucide-react';
import Navbar from '../components/navbar';
import PageHeader from '../components/PageHeader';
import Marquee from '../components/marquee';
import Order from '../components/order';
import GoodVibes from '../components/GoodVibes';
import Reveal from '../components/Reveal';

import latte from '../assets/photos/hq/about-latte.webp';
import couple from '../assets/photos/hq/about-couple.webp';
import barista from '../assets/photos/hq/about-barista.webp';
import milkPour from '../assets/photos/hq/about-milk-pour.webp';

const StatCard = ({ value, label, TopIcon, BottomIcon, className = '' }) => (
  <div
    className={`stat-card relative bg-[#1d4e1a] rounded-3xl min-h-[220px] md:min-h-[360px] flex flex-col items-center justify-center text-[#fcf3d9] ${className}`}
  >
    <TopIcon size={22} className="absolute top-5 right-5 opacity-90" aria-hidden="true" />
    <BottomIcon size={16} className="absolute bottom-5 left-5 opacity-80" aria-hidden="true" />
    <div className="text-5xl md:text-6xl font-['Calistoga'] leading-none tracking-tight">{value}</div>
    <div className="mt-2 text-sm font-['Calistoga'] tracking-tight">{label}</div>
  </div>
);

const Photo = ({ src, alt, className = '' }) => (
  // Высоту задаёт рамка, а не сама картинка: иначе в Safari фото вылезает из сетки на соседние
  <div className={`relative min-h-[220px] md:min-h-[360px] rounded-3xl overflow-hidden border border-[#1d4e1a]/10 ${className}`}>
    <img src={src} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
  </div>
);

const VALUES = [
  { Icon: Coffee, title: 'Quality First', text: 'We never compromise on flavor or freshness.' },
  { Icon: HandHeart, title: 'Warm Hospitality', text: 'Everyone is welcome here, no matter the reason or time.' },
  { Icon: Sprout, title: 'Sustainability', text: 'Ethically sourced beans and eco-conscious choices.' },
];

export default function About() {
  return (
    <>
      <div className="bg-[#1d4e1a] pb-16">
        <Navbar />
        <PageHeader tone="green" title="About Us" subtitle="Learn who we are and what we brew for." />
      </div>
      <Marquee />

      <div className="bg-[#fcf3d9]">
        {/* Intro */}
        <section className="px-6 md:px-10 pt-24 md:pt-40 flex justify-center">
          <Reveal className="max-w-[640px] flex flex-col items-center gap-6 text-center">
            <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="40" height="40" />
            <p className="text-[#1d4e1a] text-2xl md:text-[32px] font-['Calistoga'] leading-snug tracking-tight">
              Brewhaus is where flavor meets craft. From bean to cup, we focus on quality, speed, and
              simplicity — perfect for busy mornings or laid-back afternoons.
            </p>
            <div className="flex gap-2.5">
              <Link to="/locations" className="btn btn-green">Our Locations</Link>
              <Link to="/news" className="btn btn-outline-green">Our News</Link>
            </div>
          </Reveal>
        </section>

        {/* Stats + photos */}
        <section className="px-6 md:px-10 pt-16 md:pt-24 pb-24 md:pb-40 flex justify-center">
          <div className="w-full max-w-[1200px] flex flex-col gap-6">
            <Reveal className="grid grid-cols-2 md:grid-cols-[588fr_282fr_282fr] gap-6">
              <StatCard value="10K+" label="Happy Customers" TopIcon={Heart} BottomIcon={Leaf} className="col-span-2 md:col-span-1" />
              <Photo src={latte} alt="Iced latte in a glass" className="xl:min-h-[422px]" />
              <StatCard value="4" label="Cafés" TopIcon={House} BottomIcon={Zap} />
            </Reveal>
            <Reveal delay={90} className="grid grid-cols-2 md:grid-cols-[282fr_282fr_588fr] gap-6">
              <Photo src={couple} alt="Two guests chatting in the café" className="xl:min-h-[393px]" />
              <StatCard value="20" label="Products" TopIcon={Smile} BottomIcon={Coffee} />
              <Photo src={barista} alt="Brewhaus barista at the bar" className="col-span-2 md:col-span-1" />
            </Reveal>
          </div>
        </section>
      </div>

      {/* Philosophy */}
      <div className="bg-[#fcf3d9] px-6 md:px-10 pb-24 md:pb-40 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-16">
          <Reveal as="h2" className="text-center text-[#1d4e1a] text-5xl md:text-6xl font-['Calistoga'] leading-tight max-w-[480px]">
            The Heart of Brewhaus
          </Reveal>
          <div className="w-full flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VALUES.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 90} className="value-card p-6 bg-[#1d4e1a]/5 rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 flex flex-col items-center text-center gap-3">
                  <Icon size={22} color="#1d4e1a" aria-hidden="true" />
                  <h3 className="text-[#1d4e1a] text-base font-['Calistoga'] tracking-tight">{title}</h3>
                  <p className="max-w-[220px] text-[#1d4e1a]/80 text-sm font-['Cabin_Condensed'] leading-snug">{text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <img
                src={milkPour}
                alt="Barista pouring steamed milk into a handmade mug"
                loading="lazy"
                className="w-full aspect-[1200/720] object-cover rounded-[32px] border border-[#1d4e1a]/10"
              />
            </Reveal>
          </div>
        </div>
      </div>

      <GoodVibes className="pb-24 md:pb-40" />
      <Order />
    </>
  );
}
