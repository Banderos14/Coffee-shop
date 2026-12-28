import mapImage from '../assets/photos/nyc-map.webp';

// Карта как в макете: иллюстрация + кликабельные метки поверх неё.
// pin: [x%, y%] — центр головки метки на картинке.
export default function Map({ locations, activeId, onSelect }) {
  return (
    <div className="brew-map relative w-full aspect-[588/444] rounded-3xl overflow-hidden bg-[#fcf3d9]">
      <img
        src={mapImage}
        alt="Map of Brewhaus cafés in New York"
        loading="lazy"
        width="588"
        height="444"
        className="absolute inset-0 w-full h-full object-cover select-none"
        draggable="false"
      />
      {locations.map((loc) => {
        const active = loc.id === activeId;
        return (
          <button
            key={loc.id}
            type="button"
            onClick={() => onSelect(loc.id)}
            aria-label={`${loc.area} — ${loc.address}`}
            aria-pressed={active}
            style={{ left: `${loc.pin[0]}%`, top: `${loc.pin[1]}%` }}
            className={`map-pin absolute w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full ${
              active ? 'is-active' : ''
            }`}
          />
        );
      })}
    </div>
  );
}
