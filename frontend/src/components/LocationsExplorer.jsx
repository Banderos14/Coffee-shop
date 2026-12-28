import { useState } from 'react';
import Map from './map';
import { LOCATIONS, directionsUrl } from '../data/site';

// Карта + карточки кофеен: клик по карточке/метке подсвечивает пару.
export default function LocationsExplorer() {
  const [activeId, setActiveId] = useState(null);

  // На телефоне карточки стоят над картой — прокручиваем к выбранной, если она за экраном
  const selectFromMap = (id) => {
    setActiveId(id);
    document.getElementById(`loc-${id}`)?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <div className="self-stretch grid grid-cols-1 lg:grid-cols-[minmax(0,588px)_1fr] gap-6 items-stretch">
      <div className="order-2 lg:order-1 flex"><Map locations={LOCATIONS} activeId={activeId} onSelect={selectFromMap} /></div>
      <div className="order-1 lg:order-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {LOCATIONS.map((loc) => {
          const active = loc.id === activeId;
          return (
            <article
              key={loc.id}
              id={`loc-${loc.id}`}
              onClick={() => setActiveId(loc.id)}
              className={`loc-card scroll-mt-28 scroll-mb-6 p-6 bg-[#fcf3d9] rounded-3xl flex flex-col gap-5 cursor-pointer ${
                active ? 'is-active' : ''
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
                  {loc.area}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h3 className="max-w-44 text-[#1d4e1a] text-base font-['Calistoga'] leading-snug tracking-tight">
                    {loc.address}
                  </h3>
                  <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
                    {loc.hours}
                  </div>
                </div>
              </div>
              <a
                href={directionsUrl(loc.address)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="btn btn-green w-full mt-auto"
              >
                Get Directions
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}
