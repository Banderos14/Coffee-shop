import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import Marquee from '../components/marquee';
import Footer from '../components/footer';
import side from '../assets/figma/404-cup-side.png';
import center from '../assets/figma/404-cup-center.png';

export default function NotFound() {
  return (
    <div className="bg-cream">
      <div className="bg-forest pb-0">
        <Navbar />
        <div className="w-full flex flex-col items-center gap-10 md:gap-12">
          <div className="w-full px-4 sm:px-10 flex flex-col items-center gap-8">
            <div className="max-w-[1200px] w-full flex flex-col items-center gap-3 text-butter text-center">
              <h1 className="w-full max-w-[680px] heading-hero font-display animate-fade-up">Not Found</h1>
              <p className="w-full max-w-[440px] text-lg font-body leading-snug tracking-tight animate-fade-up" style={{ animationDelay: '.1s' }}>The page you’re looking for doesn’t exist or has moved.</p>
            </div>
            <Link to="/" className="btn-light animate-fade-up" style={{ animationDelay: '.2s' }}>Go Home</Link>
          </div>
          <div className="w-full h-[260px] sm:h-[400px] lg:h-[520px] overflow-hidden px-4 sm:px-10 pt-8 flex justify-center">
            <div className="w-full max-w-[1200px] flex items-end justify-center gap-4 sm:gap-8">
              <div className="flex-1 max-w-[320px] flex justify-center items-end animate-fade-up" style={{ animationDelay: '.15s' }}>
                <img src={side} alt="" className="w-full max-w-[319px] -rotate-[7deg] shadow-[24px_48px_120px_rgba(0,0,0,.25)] aspect-[972/1280] object-cover" />
              </div>
              <div className="flex-1 max-w-[320px] animate-fade-up">
                <img src={center} alt="A paper cup that says: Nothing here but empty cups" className="w-full shadow-[24px_48px_120px_rgba(0,0,0,.25)] aspect-[318.9/420] object-cover" />
              </div>
              <div className="flex-1 max-w-[320px] flex justify-center items-end animate-fade-up" style={{ animationDelay: '.15s' }}>
                <img src={side} alt="" className="w-full max-w-[319px] rotate-[7deg] shadow-[24px_48px_120px_rgba(0,0,0,.25)] aspect-[972/1280] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Marquee />
      <Footer />
    </div>
  );
}
