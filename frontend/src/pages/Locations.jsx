import { useState } from 'react';
import Navbar from '../components/navbar';
import Marquee from '../components/marquee';
import Footer from '../components/footer';
import Map from '../components/map';
import { locations, directionsUrl } from '../data/locations';

const contacts = [
  ['General Inquiries', '+1 (212) 555-0198'], ['Customer Support', '+1 (718) 555-0243'],
  ['General Email', 'hello@bhaus.com'], ['Support Email', 'support@bhaus.com'],
];

export default function Locations() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="bg-cream">
      <div className="bg-forest">
        <Navbar />
        <div className="w-full px-4 sm:px-10 pb-16 md:pb-24 flex flex-col items-center">
          <div className="w-full max-w-[1200px] flex flex-col items-center gap-3 text-butter text-center">
            <h1 className="w-full max-w-[680px] heading-hero font-display animate-fade-up">Locations</h1>
            <p className="w-full max-w-[440px] text-lg font-body leading-snug tracking-tight animate-fade-up" style={{ animationDelay: '.1s' }}>Find your nearest Brewhaus location.</p>
          </div>
        </div>

        <div className="w-full px-4 sm:px-10 pb-24 lg:pb-40 flex justify-center">
          <div className="w-full max-w-[1200px] flex flex-col gap-16 lg:gap-[104px]">
            <div className="flex flex-col lg:flex-row gap-6 lg:items-stretch">
              <div className="reveal lg:flex-1 min-w-0 flex">
                <Map locations={locations} selectedId={selected} onSelect={setSelected} className="h-[320px] sm:h-[420px] lg:h-auto lg:min-h-[560px] !w-full" />
              </div>
              <div className="lg:flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {locations.map((loc, i) => (
                  <article
                    key={loc.id} onClick={() => setSelected(loc.id)} style={{ '--d': `${(i % 2) * 90}ms` }}
                    className={`reveal p-6 bg-cream rounded-3xl flex flex-col gap-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${selected === loc.id ? 'ring-2 ring-caramel ring-offset-2 ring-offset-forest' : ''}`}
                  >
                    <div className="flex flex-col gap-4">
                      <p className="text-forest/70 text-sm font-body leading-tight tracking-wider">{loc.area}</p>
                      <div className="flex flex-col gap-1.5">
                        <h2 className="text-forest text-base font-display leading-snug tracking-tight">{loc.address}</h2>
                        <p className="text-forest/70 text-sm font-body leading-tight tracking-wider">{loc.hours}</p>
                      </div>
                    </div>
                    <a href={directionsUrl(loc)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="btn-primary !bg-forest !text-butter w-full mt-auto">Get Directions</a>
                  </article>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-10">
              <h2 className="reveal text-butter text-[32px] font-display leading-tight tracking-tight text-center">Need Help?</h2>
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {contacts.map(([k, v], i) => (
                  <div key={k} style={{ '--d': `${i * 70}ms` }} className="reveal p-6 bg-cream/[0.07] rounded-[20px] flex flex-col gap-2 text-butter transition-colors duration-300 hover:bg-cream/[0.12]">
                    <p className="text-sm font-body leading-tight tracking-wider">{k}</p>
                    <p className="text-xl lg:text-lg xl:text-xl font-display leading-tight tracking-tight break-words">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Marquee />
      <Footer />
    </div>
  );
}
