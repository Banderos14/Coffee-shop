import { Link } from 'react-router-dom';
import { Heart, House, Zap, Smile, Crown, Coffee, HandHeart, Sprout } from 'lucide-react';
import Navbar from '../components/navbar';
import Order from '../components/order';
import Marquee from '../components/marquee';
import Footer from '../components/footer';
import GoodVibes from '../components/GoodVibes';
import Logo from '../assets/Logo.svg';
import latte from '../assets/figma/about-latte.jpg';
import friends from '../assets/figma/about-friends.jpg';
import barista from '../assets/figma/about-barista-cup.jpg';
import pour from '../assets/figma/about-pour.jpg';

const Stat = ({ value, label, icon, icon2, className = '', delay = 0 }) => {
  const A = icon, B = icon2;
  return (
  <div style={{ '--d': `${delay}ms` }} className={`reveal group relative overflow-hidden rounded-3xl bg-forest text-butter flex flex-col items-center justify-center text-center p-6 min-h-[200px] sm:min-h-[260px] lg:min-h-[360px] transition-transform duration-500 hover:-translate-y-1.5 ${className}`}>
    <A className="absolute top-5 right-5 opacity-80 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6" size={22} strokeWidth={1.6} aria-hidden />
    <B className="absolute bottom-5 left-5 opacity-80 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6" size={20} strokeWidth={1.6} aria-hidden />
    <p className="font-display text-4xl sm:text-5xl lg:text-6xl leading-none tracking-tight">{value}</p>
    <p className="font-display text-base sm:text-lg mt-3 tracking-tight">{label}</p>
  </div>
  );
};

const Photo = ({ src, className = '', delay = 0, pos = 'center' }) => (
  <div style={{ '--d': `${delay}ms` }} className={`reveal overflow-hidden rounded-3xl min-h-[200px] sm:min-h-[260px] lg:min-h-[360px] ${className}`}>
    <img src={src} alt="" loading="lazy" style={{ objectPosition: pos }} className="w-full h-full object-cover transition-transform duration-[900ms] ease-out hover:scale-[1.06]" />
  </div>
);

const values = [
  { icon: HandHeart, title: 'Quality First', text: 'We never compromise on flavor or freshness.' },
  { icon: Smile, title: 'Warm Hospitality', text: 'Everyone is welcome here, no matter the reason or time.' },
  { icon: Sprout, title: 'Sustainability', text: 'Ethically sourced beans and eco-conscious choices.' },
];

export default function About() {
  return (
    <div className="bg-cream">
      <div className="bg-forest">
        <Navbar />
        <div className="w-full px-4 pb-16 md:pb-24 flex flex-col items-center gap-3 text-butter text-center">
          <h1 className="w-full max-w-[680px] heading-hero font-display animate-fade-up">About Us</h1>
          <p className="w-full max-w-[440px] text-lg font-body leading-snug tracking-tight animate-fade-up" style={{ animationDelay: '.1s' }}>Learn who we are and what we brew for.</p>
        </div>
        <Marquee />
      </div>

      {/* Intro + bento */}
      <section className="w-full px-4 sm:px-10 pt-20 md:pt-28 lg:pt-40 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-16 lg:gap-24">
          <div className="reveal flex flex-col items-center gap-8 text-center">
            <Link to="/" aria-label="Brewhaus home" className="hover:rotate-[-10deg] hover:scale-110 transition-transform duration-300"><img src={Logo} alt="Brewhaus" width="48" height="48" /></Link>
            <p className="max-w-[640px] text-forest text-2xl sm:text-3xl font-display leading-snug tracking-tight">Brewhaus is where flavor meets craft. From bean to cup, we focus on quality, speed, and simplicity – perfect for busy mornings or laid-back afternoons.</p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <Link to="/locations" className="btn-primary">Our Locations</Link>
              <Link to="/news" className="btn-outline">Our News</Link>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <Stat value="10K+" label="Happy Customers" icon={Heart} icon2={Coffee} className="col-span-2" />
            <Photo src={latte} pos="center 40%" delay={80} />
            <Stat value="4" label="Cafés" icon={House} icon2={Zap} delay={160} />
            <Photo src={friends} delay={0} />
            <Stat value="20" label="Products" icon={Smile} icon2={Crown} delay={80} />
            <Photo src={barista} className="col-span-2" pos="60% center" delay={160} />
          </div>
        </div>
      </section>

      {/* Heart of Brewhaus */}
      <section className="w-full px-4 sm:px-10 pt-24 lg:pt-40 pb-4 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-12 lg:gap-16">
          <h2 className="reveal max-w-[480px] text-center text-forest heading-section font-display">The Heart of Brewhaus</h2>
          <div className="w-full flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {values.map(({ icon, title, text }, i) => {
                const Icon = icon;
                return (
                <div key={title} style={{ '--d': `${i * 90}ms` }} className="reveal p-6 rounded-3xl bg-[#f4ecd6] border border-forest/10 flex flex-col items-center text-center gap-2 text-forest transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <Icon size={20} strokeWidth={1.6} aria-hidden />
                  <h3 className="text-lg font-display tracking-tight">{title}</h3>
                  <p className="text-base font-body leading-snug tracking-tight max-w-[220px]">{text}</p>
                </div>
                );
              })}
            </div>
            <div className="reveal overflow-hidden rounded-3xl aspect-[4/3] sm:aspect-[5/3]">
              <img src={pour} alt="A barista pouring steamed milk into a ceramic mug" loading="lazy" className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.04]" />
            </div>
          </div>
        </div>
      </section>

      <GoodVibes />
      <div className="pt-16 md:pt-24" />
      <Order />
      <Marquee />
      <Footer />
    </div>
  );
}
