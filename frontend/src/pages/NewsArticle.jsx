import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/navbar';
import Marquee from '../components/marquee';
import Footer from '../components/footer';
import { NewsCard } from './News';
import NotFound from './NotFound';
import { news } from '../data/news';

export default function NewsArticle() {
  const { slug } = useParams();
  const item = news.find((n) => n.slug === slug);
  if (!item) return <NotFound />;
  const more = news.filter((n) => n.slug !== slug).slice(0, 3);

  return (
    <div className="bg-cream">
      <div className="relative">
        <div className="absolute inset-x-0 top-0 h-[270px] bg-forest" aria-hidden />
        <div className="relative">
          <Navbar showBanner={false} className="mb-12 lg:mb-[60px]" />
          <div className="w-full px-4 sm:px-10 pb-24 lg:pb-40 flex justify-center">
            <article className="w-full max-w-[720px] bg-[#f4ecd6] rounded-3xl border border-forest/10 overflow-hidden shadow-card animate-fade-up">
              <Link to="/news" className="group flex items-center gap-2 px-6 sm:px-8 py-4 border-b border-forest/10 text-forest text-sm font-body hover:bg-forest/5 transition-colors">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true"><path d="M9 2L4 7l5 5" /></svg>
                Back to News
              </Link>
              <header className="px-6 sm:px-8 pt-6 pb-6 border-b border-forest/10 flex flex-col gap-3">
                <p className="text-forest/70 text-sm font-body tracking-wider">{item.date}</p>
                <h1 className="text-forest text-2xl sm:text-3xl font-display leading-tight tracking-tight">{item.title}</h1>
                <p className="text-forest text-sm font-body leading-snug tracking-wide max-w-[480px]">{item.intro}</p>
              </header>
              <div className="px-6 sm:px-8 py-6 border-b border-forest/10">
                <img src={item.image} alt="" className="w-full aspect-[16/10] object-cover rounded-2xl" />
              </div>
              <div className="px-6 sm:px-8 py-8 flex flex-col gap-4 text-forest">
                {item.sections.map((s) => (
                  <section key={s.h} className="flex flex-col gap-3">
                    <h2 className={`font-display tracking-tight ${s.sub ? 'text-base mt-4' : 'text-xl'}`}>{s.h}</h2>
                    {s.p.map((t, i) => <p key={i} className="text-[15px] font-body leading-relaxed tracking-wide">{t}</p>)}
                  </section>
                ))}
              </div>
              <footer className="px-6 sm:px-8 py-5 border-t border-forest/10 flex flex-wrap gap-2">
                {item.tags.map((t) => <span key={t} className="px-2 py-1 rounded-md bg-forest/5 outline outline-1 -outline-offset-1 outline-forest/10 text-forest text-xs font-body tracking-wide">#{t}</span>)}
              </footer>
            </article>
          </div>
        </div>
      </div>

      <section className="w-full bg-[#f4ecd6] border-t border-forest/10 px-4 sm:px-10 py-20 lg:py-[120px] flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col gap-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-forest text-3xl font-display leading-tight tracking-tight">More to Explore</h2>
            <Link to="/news" className="btn-primary">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10">
            {more.map((n, i) => <NewsCard key={n.slug} item={n} i={i} />)}
          </div>
        </div>
      </section>
      <Marquee />
      <Footer />
    </div>
  );
}
