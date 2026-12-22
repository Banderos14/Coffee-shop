import { Link } from 'react-router-dom';
import { Camera, Coffee, Shapes, Type, Map, FileText } from 'lucide-react';
import Navbar from '../components/navbar';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CONTACTS } from '../data/site';

const ITEMS = [
  {
    Icon: Camera,
    title: 'Images',
    text: 'Photography on this website is used under licenses that allow personal and commercial use.',
  },
  {
    Icon: Coffee,
    title: 'Illustrations',
    text: 'Drink and pastry illustrations, the logo and brand marks are original artwork created for Brewhaus.',
  },
  {
    Icon: Shapes,
    title: 'Icons',
    text: 'Interface icons come from Lucide, an open-source icon set released under the ISC license.',
  },
  {
    Icon: Type,
    title: 'Fonts',
    text: 'We chose Calistoga and Cabin Condensed from Google Fonts, free to use under the SIL Open Font License.',
  },
  {
    Icon: Map,
    title: 'Maps',
    text: 'Interactive maps are powered by Leaflet with map tiles provided by Esri.',
  },
  {
    Icon: FileText,
    title: 'Content',
    text: 'Names, addresses and articles on this website are fictional and were written for demonstration purposes.',
  },
];

export default function Licenses() {
  return (
    <div className="bg-[#fcf3d9]">
      <Navbar />
      <PageHeader
        title="Licenses"
        subtitle="Everything on this website is used under a license that allows personal and commercial use. Check the details below."
      >
        <Link to="/menu" className="btn btn-green">Explore Menu</Link>
        <a href={`mailto:${CONTACTS.email}`} className="btn btn-outline-green">Contact Us</a>
      </PageHeader>
      <div className="px-6 md:px-10 pt-16 pb-24 md:pb-40 flex justify-center">
        <div className="w-full max-w-[960px] grid grid-cols-1 md:grid-cols-2 gap-4">
          {ITEMS.map(({ Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={(i % 2) * 90}
              className="value-card p-6 bg-[#1d4e1a]/5 rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 flex flex-col items-center text-center gap-3"
            >
              <Icon size={22} color="#1d4e1a" aria-hidden="true" />
              <h2 className="text-[#1d4e1a] text-base font-['Calistoga'] tracking-tight">{title}</h2>
              <p className="max-w-xs text-[#1d4e1a]/80 text-sm font-['Cabin_Condensed'] leading-snug">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
