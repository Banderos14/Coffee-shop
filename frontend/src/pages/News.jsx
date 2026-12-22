import Navbar from '../components/navbar';
import PageHeader from '../components/PageHeader';
import NewsCard from '../components/NewsCard';
import Reveal from '../components/Reveal';
import { NEWS } from '../data/news';

export default function News() {
  return (
    <div className="bg-[#fcf3d9]">
      <Navbar />
      <PageHeader title="News" subtitle="Fresh updates and announcements." />
      <div className="px-6 md:px-10 pt-16 pb-24 md:pb-40 flex justify-center">
        <div className="w-full max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {NEWS.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 90}>
              <NewsCard article={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
