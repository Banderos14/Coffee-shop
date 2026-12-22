import Navbar from '../components/navbar';
import LocationsExplorer from '../components/LocationsExplorer';
import NeedHelp from '../components/NeedHelp';

export default function Locations() {
  return (
    <div className="bg-[#1d4e1a]">
      <Navbar />
      <div className="w-full text-[#ffecb8] flex flex-col items-center gap-3 mb-16 px-6">
        <h1 className="text-center text-6xl md:text-8xl font-['Calistoga'] leading-tight">Locations</h1>
        <p className="text-center text-lg font-['Cabin_Condensed'] tracking-tight">
          Find your nearest Brewhaus location.
        </p>
      </div>
      <div className="px-6 md:px-10 pb-40 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col gap-28">
          <LocationsExplorer />
          <NeedHelp />
        </div>
      </div>
    </div>
  );
}
