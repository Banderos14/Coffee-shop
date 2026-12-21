import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { locations as defaultLocations } from '../data/locations';

// Brand pin as an inline-SVG divIcon: no image files and no third-party CDN.
const pin = (active) => L.divIcon({
  className: 'bh-pin',
  iconSize: [40, 52],
  iconAnchor: [20, 50],
  popupAnchor: [0, -46],
  html: `<svg width="40" height="52" viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 6px 6px rgba(0,0,0,.3));transition:transform .3s;transform:${active ? 'scale(1.25) translateY(-3px)' : 'none'};transform-origin:50% 100%">
    <path d="M20 50C20 50 3 31 3 19a17 17 0 0 1 34 0c0 12-17 31-17 31z" fill="${active ? '#c8791f' : '#1d4e1a'}" stroke="#fcf3d9" stroke-width="2.5"/>
    <rect x="12" y="13" width="16" height="4.5" rx="2.2" fill="#ffecb8"/><rect x="14.5" y="20" width="11" height="4.5" rx="2.2" fill="#ffecb8"/></svg>`,
});

function Fly({ target }) {
  const map = useMap();
  useEffect(() => { if (target) map.flyTo(target, 16, { duration: 0.8 }); }, [target, map]);
  return null;
}

function Fit({ locations }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(L.latLngBounds(locations.map((l) => l.coords)), { padding: [40, 40], maxZoom: 15 });
    setTimeout(() => map.invalidateSize(), 200);
  }, [locations, map]);
  return null;
}

export default function Map({ locations = defaultLocations, selectedId, onSelect, className = '' }) {
  const sel = locations.find((l) => l.id === selectedId);
  const icons = useMemo(() => ({ on: pin(true), off: pin(false) }), []);
  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border border-cream/10 z-0 ${className || 'lg:w-[48%] xl:w-[588px] lg:shrink-0 h-[300px] sm:h-[380px] lg:h-[432px]'}`}>
      <MapContainer center={[43.7, 7.265]} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%', background: '#e8e2cf' }}>
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Fit locations={locations} />
        <Fly target={sel?.coords} />
        {locations.map((loc) => (
          <Marker key={loc.id} position={loc.coords} icon={loc.id === selectedId ? icons.on : icons.off} eventHandlers={{ click: () => onSelect?.(loc.id) }}>
            <Popup><b style={{ fontFamily: 'Calistoga' }}>Brewhaus {loc.area}</b><br />{loc.address}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
