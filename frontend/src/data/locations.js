// Brewhaus cafés — all located in Nice, France.
export const locations = [
  { id: 'vieux-nice', area: 'Vieux-Nice', address: '12 Rue Saint-François-de-Paule, 06300 Nice', hours: 'Open daily: 7AM – 7PM', coords: [43.69665, 7.27415] },
  { id: 'promenade', area: 'Promenade des Anglais', address: '45 Promenade des Anglais, 06000 Nice', hours: 'Open daily: 7AM – 8PM', coords: [43.69510, 7.25650] },
  { id: 'jean-medecin', area: 'Jean Médecin', address: '39 Av. Jean Médecin, 06000 Nice', hours: 'Open daily: 6AM – 8PM', coords: [43.70368, 7.26581] },
  { id: 'carre-or', area: "Carré d'Or", address: '47 Rue de France, 06000 Nice', hours: 'Open daily: 7AM – 7PM', coords: [43.69984, 7.25591] },
  { id: 'port', area: 'Port Lympia', address: '8 Quai des Deux Emmanuel, 06300 Nice', hours: 'Open daily: 8AM – 6PM', coords: [43.69550, 7.28450] },
  { id: 'garibaldi', area: 'Place Garibaldi', address: '3 Place Garibaldi, 06300 Nice', hours: 'Open daily: 8AM – 7PM', coords: [43.70470, 7.28120] },
];

export const directionsUrl = (loc) => `https://www.google.com/maps/dir/?api=1&destination=${loc.coords[0]},${loc.coords[1]}`;
