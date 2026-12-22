import { Link, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Navbar from '../components/navbar';
import NewsCard from '../components/NewsCard';
import Reveal from '../components/Reveal';
import NotFound from './NotFound';
import { NEWS, getArticle } from '../data/news';

export default function NewsArticle() {
  const { slug } = useParams();
  const article = getArticle(slug);
  if (!article) return <NotFound />;

  const more = NEWS.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-[#fcf3d9]">
      <div className="bg-[#1d4e1a]">
        <Navbar />
        <div className="h-48 md:h-56" />
      </div>

      <article className="px-4 md:px-10 pb-24 md:pb-32">
        <div className="relative max-w-[720px] mx-auto -mt-44 md:-mt-48 bg-[#fcf3d9] border border-[#1d4e1a]/10 rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(29,78,26,0.12)]">
          <header className="px-6 md:px-8 py-6 md:py-8 flex flex-col gap-5">
            <Link
              to="/news"
              className="back-link self-start inline-flex items-center gap-1 text-[#1d4e1a] text-sm font-['Cabin_Condensed'] tracking-wide"
            >
              <ChevronLeft size={16} aria-hidden="true" /> Back to News
            </Link>
            <div className="flex flex-col gap-3">
              <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed'] tracking-wide">
                {article.date}
              </div>
              <h1 className="text-[#1d4e1a] text-3xl md:text-[32px] font-['Calistoga'] leading-tight tracking-tight">
                {article.title}
              </h1>
              <p className="max-w-xl text-[#1d4e1a] text-base font-['Cabin_Condensed'] leading-snug tracking-tight">
                {article.excerpt}
              </p>
            </div>
          </header>

          <div className="border-t border-[#1d4e1a]/10 p-4 md:p-6">
            <img
              src={article.hero}
              alt={article.title}
              className="w-full aspect-[672/440] object-cover rounded-2xl"
            />
          </div>

          <div className="border-t border-[#1d4e1a]/10 px-6 md:px-8 py-8 flex flex-col gap-4">
            {article.sections.map((s, i) => {
              if (s.type === 'h2')
                return (
                  <h2 key={i} className="text-[#1d4e1a] text-xl font-['Calistoga'] tracking-tight">
                    {s.text}
                  </h2>
                );
              if (s.type === 'h3')
                return (
                  <h3 key={i} className="mt-3 text-[#1d4e1a] text-lg font-['Calistoga'] tracking-tight">
                    {s.text}
                  </h3>
                );
              return (
                <p key={i} className="text-[#1d4e1a] text-base font-['Cabin_Condensed'] leading-relaxed tracking-tight">
                  {s.text}
                </p>
              );
            })}
          </div>

          <div className="border-t border-[#1d4e1a]/10 px-6 md:px-8 py-4 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <span
                key={t}
                className="px-2 py-1 bg-[#1d4e1a]/5 rounded-md outline outline-1 outline-offset-[-1px] outline-[#1d4e1a]/10 text-[#1d4e1a] text-xs font-['Cabin_Condensed'] tracking-wide"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>
      </article>

      <section className="px-6 md:px-10 pb-24 md:pb-40 flex justify-center border-t border-[#1d4e1a]/10 pt-20">
        <div className="w-full max-w-[1200px] flex flex-col gap-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[#1d4e1a] text-3xl font-['Calistoga'] leading-9 tracking-tight">More to Explore</h2>
            <Link to="/news" className="btn btn-green">View All</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {more.map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
                <NewsCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
