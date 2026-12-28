import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import Marquee from '../components/marquee';
import cupsThree from '../assets/photos/404-cups-three.webp';
import cupSingle from '../assets/photos/404-cup-single.webp';

export default function NotFound() {
  return (
    <div className="bg-[#1d4e1a] overflow-hidden">
      <Navbar />
      <div className="w-full text-[#ffecb8] flex flex-col items-center gap-3 px-6">
        <h1 className="text-center text-6xl md:text-8xl font-['Calistoga'] leading-tight">Not Found</h1>
        <p className="text-center text-lg font-['Cabin_Condensed'] tracking-tight max-w-md">
          The page you’re looking for doesn’t exist or has moved.
        </p>
      </div>
      <div className="flex justify-center mt-6 px-6">
        <Link to="/" className="btn btn-cream w-full sm:w-auto">Go Home</Link>
      </div>
      <div className="flex justify-center mt-16 md:mt-20 px-6">
        <picture className="block w-full max-w-[420px] md:max-w-[1312px] cup-rise">
          <source media="(min-width: 768px)" srcSet={cupsThree} />
          <img src={cupSingle} alt="Empty coffee cups" className="w-full" />
        </picture>
      </div>
    </div>
  );
}
