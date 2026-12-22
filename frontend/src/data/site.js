// Общие данные сайта: навигация, контакты, локации, соцсети.

export const BANNER_TEXT =
  'Buy one coffee, get one free — this week only (April 14–20)';

export const NAV_LEFT = [
  { label: 'Menu', to: '/menu' },
  { label: 'Locations', to: '/locations' },
];

export const NAV_RIGHT = [
  { label: 'About Us', to: '/about' },
  { label: 'News', to: '/news' },
];

export const NAV_ALL = [...NAV_LEFT, ...NAV_RIGHT];

export const FOOTER_MAIN = NAV_ALL;

export const FOOTER_CATEGORIES = [
  { label: 'Coffee', to: '/menu#coffee' },
  { label: 'Cold Drinks', to: '/menu#cold-drinks' },
  { label: 'Bakery', to: '/menu#bakery' },
];

export const CONTACTS = {
  phone: '+1 (212) 555-0198',
  phoneHref: 'tel:+12125550198',
  support: '+1 (718) 555-0243',
  supportHref: 'tel:+17185550243',
  email: 'hello@bhaus.com',
  supportEmail: 'support@bhaus.com',
};

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'X', href: 'https://x.com/' },
];

export const DELIVERY = [
  { name: 'Uber Eats', href: 'https://www.ubereats.com/' },
  { name: 'Grubhub', href: 'https://www.grubhub.com/' },
  { name: 'DoorDash', href: 'https://www.doordash.com/' },
];

export const LOCATIONS = [
  {
    id: 'brooklyn',
    pin: [45.9, 72.5],
    area: 'Brooklyn',
    address: '123 Bedford Ave, Brooklyn, NY 11211',
    hours: 'Open daily: 7AM – 7PM',
    coords: [40.7173, -73.9573],
  },
  {
    id: 'manhattan',
    pin: [38.8, 34.2],
    area: 'Manhattan',
    address: '456 Spring St, New York, NY 10012',
    hours: 'Open daily: 7AM – 8PM',
    coords: [40.7247, -74.0016],
  },
  {
    id: 'queens',
    pin: [59.4, 41.9],
    area: 'Queens',
    address: '789 Broadway, Queens, NY 11106',
    hours: 'Open daily: 7AM – 6PM',
    coords: [40.7616, -73.9254],
  },
  {
    id: 'flushing',
    pin: [68.7, 54.1],
    area: 'Queens',
    address: '134-16 36th Road, Flushing, NY 11354',
    hours: 'Open daily: 8AM – 6PM',
    coords: [40.7589, -73.831],
  },
];

export const directionsUrl = (address) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
