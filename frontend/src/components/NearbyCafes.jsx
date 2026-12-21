import { useState } from 'react';
import Map from './map';
import { locations, directionsUrl } from '../data/locations';

// Home "Nearby Cafés": same map + cards as the Locations page, first four cafés.
export default function NearbyCafes() {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <Map locations={locations} selectedId={selected} onSelect={setSelected} />
      <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {locations.slice(0, 4).map((loc) => (
          <article
            key={loc.id} onClick={() => setSelected(loc.id)}
            className={`p-6 bg-cream rounded-3xl flex flex-col gap-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${selected === loc.id ? 'ring-2 ring-caramel ring-offset-2 ring-offset-forest' : ''}`}
          >
            <div className="flex flex-col gap-4">
              <p className="text-forest/70 text-sm font-body leading-tight tracking-wider">{loc.area}</p>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-forest text-base font-display leading-snug tracking-tight">{loc.address}</h3>
                <p className="text-forest/70 text-sm font-body leading-tight tracking-wider">{loc.hours}</p>
              </div>
            </div>
            <a href={directionsUrl(loc)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="btn-primary w-full mt-auto">Get Directions</a>
          </article>
        ))}
      </div>
    </>
  );
}
