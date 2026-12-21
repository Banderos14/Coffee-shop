import { Link } from 'react-router-dom';
import { Image, Box, Layers, PenTool, Type, FileText } from 'lucide-react';
import Navbar from '../components/navbar';
import Marquee from '../components/marquee';
import Footer from '../components/footer';

const items = [
  { icon: Image, title: 'Images', text: 'All images have been carefully sourced from Freepik and are completely free to use for both personal and commercial purposes.' },
  { icon: Box, title: 'Mockups', text: 'All mockups have been carefully sourced from Mockups-Design and are completely free to use for personal and commercial purposes.' },
  { icon: Layers, title: 'Icons', text: 'All icons are carefully sourced from Phosphor Icons and are completely free to use for both personal and commercial design projects.' },
  { icon: PenTool, title: 'Illustrations', text: 'All illustrations are sourced from Free Vector Elements by Streamline and are free to use for personal and commercial design projects.' },
  { icon: Type, title: 'Fonts', text: 'We chose Calistoga and Cabin Condensed typefaces that are completely free to use for both personal and commercial projects.' },
  { icon: FileText, title: 'Content', text: 'The text on this website was created with ChatGPT, an advanced AI language model developed by OpenAI itself for content generation.' },
];

export default function Licenses() {
  return (
    <div className="bg-cream">
      <Navbar />
      <div className="w-full px-4 sm:px-10 pb-24 lg:pb-40 flex flex-col items-center gap-16">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-8 text-forest text-center">
          <div className="flex flex-col items-center gap-3">
            <h1 className="heading-hero font-display animate-fade-up">Licenses</h1>
            <p className="max-w-[560px] text-lg font-body leading-snug tracking-tight animate-fade-up" style={{ animationDelay: '.1s' }}>All graphical assets in this template are licensed for personal and commercial use. If You'd like to use a specific asset, please check the licenses below.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 animate-fade-up" style={{ animationDelay: '.2s' }}>
            <Link to="/" className="btn-primary">Our Templates</Link>
            <Link to="/" className="btn-outline">Our Website</Link>
          </div>
        </div>
        <div className="w-full max-w-[920px] grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map(({ icon, title, text }, i) => {
            const Icon = icon;
            return (
            <div key={title} style={{ '--d': `${(i % 2) * 90}ms` }} className="reveal p-8 pt-9 rounded-3xl bg-[#f4ecd6] border border-forest/10 flex flex-col items-center gap-3 text-center text-forest transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
              <Icon size={22} strokeWidth={1.5} aria-hidden />
              <h2 className="text-xl font-display tracking-tight">{title}</h2>
              <p className="text-base font-body leading-snug tracking-tight max-w-[320px]">{text}</p>
            </div>
            );
          })}
        </div>
      </div>
      <Marquee />
      <Footer />
    </div>
  );
}
