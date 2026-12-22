import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';

const RELEASES = [
  {
    version: 'v1.2',
    date: 'December 2026',
    text: 'A working cart with a demo checkout, an interactive locations map with directions, the News section with full articles, and layouts tuned for tablet and mobile.',
  },
  {
    version: 'v1.1',
    date: 'September 2025',
    text: 'Product pages with milk, syrup and size options, live price calculation and smart “You’ll love these too” recommendations.',
  },
  {
    version: 'v1.0',
    date: 'April 2025',
    text: 'Our site went live in April 2025, featuring updates and new features designed to enhance user experience and simplify navigation.',
  },
];

export default function Changelog() {
  return (
    <div className="bg-[#fcf3d9]">
      <Navbar />
      <PageHeader
        title="Changelog"
        subtitle="Stay updated on the latest improvements, enhancements, bug fixes, new features, design updates, and performance upgrades included in every release."
      >
        <Link to="/menu" className="btn btn-green">Explore Menu</Link>
        <Link to="/locations" className="btn btn-outline-green">Our Locations</Link>
      </PageHeader>
      <div className="px-6 md:px-10 pt-16 pb-24 md:pb-40 flex justify-center">
        <div className="w-full max-w-[960px] flex flex-col">
          {RELEASES.map((r, i) => (
            <Reveal
              key={r.version}
              delay={i * 90}
              className="py-8 border-t border-[#1d4e1a]/10 grid grid-cols-1 md:grid-cols-[1fr_3fr] gap-3 md:gap-8"
            >
              <div className="flex md:flex-col gap-3 md:gap-1 items-baseline md:items-start">
                <span className="text-[#1d4e1a] text-base font-['Calistoga'] tracking-tight">{r.version}</span>
                <span className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed'] tracking-wide">{r.date}</span>
              </div>
              <p className="text-[#1d4e1a] text-base font-['Cabin_Condensed'] leading-relaxed tracking-tight max-w-xl">
                {r.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
