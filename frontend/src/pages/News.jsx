import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import Marquee from '../components/marquee';
import Footer from '../components/footer';
import { news } from '../data/news';

export const NewsCard = ({ item, i = 0 }) => (
  <Link to={`/news/${item.slug}`} style={{ '--d': `${(i % 3) * 90}ms` }} className="reveal group flex flex-col gap-4">
    <div className="overflow-hidden rounded-3xl border border-forest/10">
      <img src={item.image} alt="" loading="lazy" className="w-full h-56 sm:h-72 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
    </div>
    <div className="px-2 flex flex-col gap-2">
      <p className="text-forest/70 text-sm font-body leading-tight tracking-wider">{item.date}</p>
      <h3 className="text-forest text-xl font-display leading-snug tracking-tight">
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1.5px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">{item.title}</span>
      </h3>
    </div>
  </Link>
);

export default function News() {
  return (
    <div className="bg-cream">
      <Navbar />
      <div className="w-full px-4 sm:px-10 pb-16 md:pb-24 flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex flex-col items-center gap-3 text-forest text-center">
          <h1 className="w-full max-w-[680px] heading-hero font-display animate-fade-up">News</h1>
          <p className="w-full max-w-[440px] text-lg font-body leading-snug tracking-tight animate-fade-up" style={{ animationDelay: '.1s' }}>Fresh updates and announcements.</p>
        </div>
      </div>
      <div className="w-full px-4 sm:px-10 pb-24 lg:pb-40 flex justify-center">
        <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12">
          {news.map((n, i) => <NewsCard key={n.slug} item={n} i={i} />)}
        </div>
      </div>
      <Marquee />
      <Footer />
    </div>
  );
}
