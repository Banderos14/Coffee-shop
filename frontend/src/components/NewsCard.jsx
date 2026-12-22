import { Link } from 'react-router-dom';

export default function NewsCard({ article }) {
  return (
    <Link to={`/news/${article.slug}`} className="news-card group flex flex-col gap-4">
      <div className="overflow-hidden rounded-3xl border border-[#1d4e1a]/10 aspect-[384/280] bg-[#1d4e1a]/5">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="px-2 flex flex-col gap-2">
        <div className="text-[#1d4e1a]/70 text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
          {article.date}
        </div>
        <h3 className="max-w-80 text-[#1d4e1a] text-xl font-['Calistoga'] leading-normal tracking-tight news-title">
          {article.title}
        </h3>
      </div>
    </Link>
  );
}
