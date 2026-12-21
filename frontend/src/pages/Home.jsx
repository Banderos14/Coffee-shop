import { Link } from 'react-router-dom';
import Navbar from "../components/navbar";
import Order from "../components/order";
import Marquee from "../components/marquee";
import Footer from "../components/footer";
import NearbyCafes from "../components/NearbyCafes";
import { NewsCard } from "./News";
import { news } from "../data/news";
import GoodVibes from "../components/GoodVibes";

import cups from "../../public/images/3_cups.png";
import coffee_cup from "../assets/Coffee_cup.png";
import cold_drink_cup from "../assets/cold_drinks_cup.png";
import bakery_cup from "../assets/bakery_img.png";
import cold_brew from "../assets/cold_brew.png";
import iced_latte from "../assets/iced_latte.png";
import macaroons from "../assets/macaroons.png";
import cappuccino from "../assets/cappuccino.png";
import coffee_left_block_5 from "../assets/coffee_left_block_5.png";
import coffee_center_block_5 from "../assets/coffee_center_block_5.png";
import coffee_right_block_5 from "../assets/coffee_right_block_5.png";

const Home = () => {
  return (
    <>
      {/* Блок с зеленым фоном */}
      <div className="bg-forest">
      <Navbar />
        {/* Блок с текстом */}
        <div className="bg-forest w-full px-4 text-butter flex flex-col justify-start items-center gap-3 mb-8">
          <div className="w-full max-w-[680px] text-center justify-center text-butter heading-hero font-normal font-['Calistoga']">Life Begins After Coffee</div>
          <div className="w-full max-w-96 text-center justify-center text-butter text-lg font-normal font-['Cabin_Condensed'] leading-normal tracking-tight">Because great coffee is the start of something even greater.</div>
        </div>
        {/* Блок с кнопками */}
        <div className="bg-forest w-full px-4 flex flex-wrap justify-center items-start gap-2.5 mb-12">
          <Link to="/menu" className="btn-light">Explore Menu</Link>
          <Link to="/locations" className="btn-ghost-light">Our Locations</Link>
        </div>
        {/* Блок с cups */}
        <div className="bg-forest w-full px-4 flex justify-center items-end">
          <img src={cups} alt="Cups" width="1312" height="520" className="w-full max-w-[1312px] h-auto" />
        </div>
        <Marquee />


      {/* Блок с текстом под лентой */}
      <div className="w-full bg-cream flex justify-center items-center py-20 md:py-28 lg:py-40 px-4 sm:px-10 lg:px-[120px]">
        <div className="w-full max-w-[1200px] inline-flex flex-col justify-start items-center gap-12 lg:gap-20">
          <div className="w-full max-w-[480px] text-center justify-start text-forest heading-section font-normal font-['Calistoga']">Find and Get What You Love</div>
          <div className="self-stretch grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
            <div className="lg:px-12 flex flex-col justify-start items-center gap-5 lg:gap-8">
              <div className="w-full max-w-[220px] sm:max-w-72 aspect-square bg-forest rounded-full flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={coffee_cup} alt="Coffee" />
              </div>
              <div className="self-stretch text-center justify-start text-forest text-2xl lg:text-3xl font-normal font-['Calistoga'] leading-9 tracking-tight">Coffee</div>
            </div>
            <div className="lg:px-12 flex flex-col justify-start items-center gap-5 lg:gap-8">
              <div className="w-full max-w-[220px] sm:max-w-72 aspect-square bg-forest rounded-full flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={cold_drink_cup} alt="Cold Drinks" />
              </div>
              <div className="self-stretch text-center justify-start text-forest text-2xl lg:text-3xl font-normal font-['Calistoga'] leading-9 tracking-tight">Cold Drinks</div>
            </div>
            <div className="lg:px-12 flex flex-col justify-start items-center gap-5 lg:gap-8">
              <div className="w-full max-w-[220px] sm:max-w-72 aspect-square bg-forest rounded-full flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={bakery_cup} alt="Bakery" />
              </div>
              <div className="self-stretch text-center justify-start text-forest text-2xl lg:text-3xl font-normal font-['Calistoga'] leading-9 tracking-tight">Bakery</div>
            </div>
          </div>
        </div>
      </div>


      {/* Блок с карточками товаров и ценами */}
      <div className="w-full bg-cream border-opacity-10 border-t border-b border-forest flex justify-center items-center py-20 md:py-28 lg:py-40 px-4 sm:px-10 lg:px-[120px]">
        <div className="w-full max-w-[1200px] flex flex-col justify-start items-center gap-10 lg:gap-16">
          <div className="self-stretch flex flex-col justify-start items-center gap-3">
            <div className="w-full max-w-[480px] text-center justify-start text-forest heading-section font-normal font-['Calistoga']">Loved by Locals</div>
            <div className="w-full max-w-96 text-center justify-start text-forest text-lg font-normal font-['Cabin_Condensed'] leading-normal tracking-tight">Local go-to's everyone loves — handpicked and always fresh.</div>
          </div>
          <div className="self-stretch grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-6">
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch aspect-square lg:aspect-auto lg:h-72 relative bg-forest rounded-3xl inline-flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={cold_brew} alt="Cold Brew" />
                <div className="px-2 pt-0.5 pb-1 left-[16px] top-[16px] absolute bg-cream rounded-full outline outline-1 outline-offset-[-1px] outline-forest/10 flex justify-center items-center">
                  <div className="justify-start text-forest text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">New</div>
                </div>
              </div>
              <div className="self-stretch px-1 sm:px-2 inline-flex justify-start items-center gap-2 sm:gap-5">
                <div className="flex-1 min-w-0 justify-start text-forest text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Cold Brew</div>
                <div className="shrink-0 justify-start text-forest/70 text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">$6.75</div>
              </div>
            </div>
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch aspect-square lg:aspect-auto lg:h-72 bg-forest rounded-3xl inline-flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={iced_latte} alt="Iced Latte" />
              </div>
              <div className="self-stretch px-1 sm:px-2 inline-flex justify-start items-center gap-2 sm:gap-5">
                <div className="flex-1 min-w-0 justify-start text-forest text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Iced Latte</div>
                <div className="shrink-0 justify-start text-forest/70 text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">$4.45</div>
              </div>
            </div>
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch aspect-square lg:aspect-auto lg:h-72 bg-forest rounded-3xl inline-flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={macaroons} alt="Macaroons" />
              </div>
              <div className="self-stretch px-1 sm:px-2 inline-flex justify-start items-center gap-2 sm:gap-5">
                <div className="flex-1 min-w-0 justify-start text-forest text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Macaroons</div>
                <div className="shrink-0 justify-start text-forest/70 text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">$2.60</div>
              </div>
            </div>
            <div className="flex-1 inline-flex flex-col justify-start items-start gap-3">
              <div className="self-stretch aspect-square lg:aspect-auto lg:h-72 bg-forest rounded-3xl inline-flex justify-center items-center overflow-hidden">
                <img className="w-full h-full object-cover shadow-[24px_48px_120px_0px_rgba(0,0,0,0.25)]" src={cappuccino} alt="Cappuccino" />
              </div>
              <div className="self-stretch px-1 sm:px-2 inline-flex justify-start items-center gap-2 sm:gap-5">
                <div className="flex-1 min-w-0 justify-start text-forest text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">Cappuccino</div>
                <div className="shrink-0 justify-start text-forest/70 text-base sm:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight">$5.25</div>
              </div>
            </div>
          </div>
          <Link to="/menu">
            <div className="px-4 pt-2.5 pb-3 bg-forest rounded-full outline outline-1 outline-offset-[-1px] outline-forest inline-flex justify-center items-center gap-2.5">
              <div className="text-center justify-start text-cream text-base font-normal font-['Cabin_Condensed'] leading-tight tracking-tight">Explore Menu</div>
            </div>
          </Link>
        </div>
      </div>

      <GoodVibes />

      {/* Блок с отзывами */}
      <div className="bg-cream w-full self-stretch px-4 sm:px-10 lg:px-[120px] py-20 md:py-28 lg:py-40 inline-flex flex-col justify-start items-center">
        <div className="w-full max-w-[1200px] inline-flex flex-col justify-start items-center gap-10 lg:gap-16">
          <div className="w-full max-w-[480px] text-center justify-start text-forest heading-section font-normal font-['Calistoga']">What People Love About Us</div>
          <div className="self-stretch lg:h-[640px] flex flex-col lg:flex-row justify-start items-stretch lg:items-center gap-6">
            <div className="flex-1 self-stretch flex flex-col sm:flex-row lg:flex-col justify-start items-start gap-4 sm:gap-6">
              <div className="self-stretch sm:flex-1 lg:flex-none px-6 py-8 bg-forest/5 rounded-3xl outline outline-1 outline-offset-[-1px] outline-forest/10 flex flex-col justify-start items-start gap-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.9556 4.92139V5.0016C18.9556 5.16202 18.8888 5.40264 18.7551 5.72348C18.6214 6.01758 18.461 6.33841 18.2738 6.68599C18.1134 7.00682 17.9396 7.31429 17.7525 7.60839C17.5921 7.90249 17.4851 8.10301 17.4316 8.20995C17.298 8.42385 17.1643 8.63774 17.0306 8.85163C16.8969 9.03878 16.8301 9.18583 16.8301 9.29278C16.8301 9.50667 16.8835 9.70719 16.9905 9.89434C17.0974 10.0815 17.1509 10.3221 17.1509 10.6162C17.0707 10.643 16.9905 10.7766 16.9103 11.0173C16.8568 11.2312 16.8301 11.4049 16.8301 11.5386C16.8301 11.8862 16.9103 12.1669 17.0707 12.3808C17.2579 12.568 17.3782 12.7819 17.4316 13.0225C17.4851 13.2364 17.5386 13.5171 17.5921 13.8647C17.6723 14.2123 17.7391 14.5732 17.7926 14.9475C17.8728 15.3218 17.9396 15.6827 17.9931 16.0303C18.0466 16.3779 18.0733 16.672 18.0733 16.9126C18.0733 17.2067 17.9931 17.4874 17.8327 17.7548C17.699 18.0222 17.5119 18.2628 17.2712 18.4767C17.0573 18.6906 16.8301 18.8777 16.5894 19.0382C16.3488 19.1718 16.1349 19.252 15.9478 19.2788H15.9879C15.9879 19.3055 15.8141 19.3857 15.4665 19.5194C15.1457 19.6264 14.8382 19.6798 14.5441 19.6798C14.4639 19.6798 14.3436 19.6531 14.1832 19.5996H14.2233C14.2233 19.5729 14.1698 19.5194 14.0629 19.4392C13.9559 19.3323 13.8356 19.2253 13.7019 19.1184C13.595 18.9847 13.488 18.8644 13.3811 18.7574C13.2741 18.6505 13.2207 18.5703 13.2207 18.5168C13.2207 18.4099 13.2207 18.3163 13.2207 18.2361C13.2474 18.1291 13.2608 18.0355 13.2608 17.9553C13.2608 17.9821 13.1672 17.7548 12.9801 17.2736C12.8196 16.7923 12.7127 16.1774 12.6592 15.4288C12.7127 15.4288 12.7662 15.3886 12.8196 15.3084C12.8998 15.2282 12.9399 15.1614 12.9399 15.1079C12.9399 14.9475 12.8865 14.7871 12.7795 14.6267C12.6993 14.4395 12.6592 14.1989 12.6592 13.9048C12.6592 13.5305 12.7394 13.076 12.8998 12.5412C13.0603 11.9798 13.1806 11.4317 13.2608 10.897C13.2875 10.8167 13.3677 10.6697 13.5014 10.4558C13.6351 10.2152 13.7821 9.96118 13.9426 9.69382C14.103 9.42646 14.25 9.18583 14.3837 8.97194C14.5174 8.73131 14.5976 8.57089 14.6243 8.49069C14.7045 8.06291 14.7981 7.75544 14.9051 7.56828C15.0387 7.38113 15.1724 7.23408 15.3061 7.12714C15.4398 7.02019 15.6002 6.91324 15.7874 6.8063C15.9745 6.67262 16.1884 6.44536 16.429 6.12452V6.08442C16.429 6.03095 16.4157 5.96411 16.3889 5.8839C16.3889 5.80369 16.3889 5.72348 16.3889 5.64327C16.3889 5.56306 16.4023 5.50959 16.429 5.48285C16.4825 5.45612 16.5627 5.38928 16.6697 5.28233C16.7766 5.14865 16.8969 5.01497 17.0306 4.88129C17.191 4.72087 17.3381 4.58719 17.4717 4.48024C17.6322 4.3733 17.7792 4.31982 17.9129 4.31982C18.0198 4.31982 18.1936 4.38666 18.4343 4.52035C18.7016 4.65403 18.8754 4.78771 18.9556 4.92139ZM11.5764 4.92139V5.0016C11.5764 5.16202 11.5096 5.40264 11.3759 5.72348C11.2422 6.01758 11.0818 6.33841 10.8946 6.68599C10.7342 7.00682 10.5604 7.31429 10.3733 7.60839C10.2128 7.90249 10.1059 8.10301 10.0524 8.20995C9.91875 8.42385 9.78506 8.63774 9.65138 8.85163C9.5177 9.03878 9.45086 9.18583 9.45086 9.29278C9.45086 9.50667 9.50433 9.70719 9.61128 9.89434C9.71822 10.0815 9.7717 10.3221 9.7717 10.6162C9.69149 10.643 9.61128 10.7766 9.53107 11.0173C9.4776 11.2312 9.45086 11.4049 9.45086 11.5386C9.45086 11.8862 9.53107 12.1669 9.69149 12.3808C9.87864 12.568 9.99895 12.7819 10.0524 13.0225C10.1059 13.2364 10.1594 13.5171 10.2128 13.8647C10.2931 14.2123 10.3599 14.5732 10.4134 14.9475C10.4936 15.3218 10.5604 15.6827 10.6139 16.0303C10.6674 16.3779 10.6941 16.672 10.6941 16.9126C10.6941 17.2067 10.6139 17.4874 10.4535 17.7548C10.3198 18.0222 10.1326 18.2628 9.89201 18.4767C9.67812 18.6906 9.45086 18.8777 9.21023 19.0382C8.96961 19.1718 8.75572 19.252 8.56856 19.2788H8.60867C8.60867 19.3055 8.43488 19.3857 8.08731 19.5194C7.76647 19.6264 7.45901 19.6798 7.16491 19.6798C7.0847 19.6798 6.96439 19.6531 6.80397 19.5996H6.84407C6.84407 19.5729 6.7906 19.5194 6.68365 19.4392C6.57671 19.3323 6.4564 19.2253 6.32271 19.1184C6.21577 18.9847 6.10882 18.8644 6.00188 18.7574C5.89493 18.6505 5.84146 18.5703 5.84146 18.5168C5.84146 18.4099 5.84146 18.3163 5.84146 18.2361C5.8682 18.1291 5.88157 18.0355 5.88157 17.9553C5.88157 17.9821 5.78799 17.7548 5.60083 17.2736C5.44042 16.7923 5.33347 16.1774 5.28 15.4288C5.33347 15.4288 5.38694 15.3886 5.44042 15.3084C5.52063 15.2282 5.56073 15.1614 5.56073 15.1079C5.56073 14.9475 5.50726 14.7871 5.40031 14.6267C5.3201 14.4395 5.28 14.1989 5.28 13.9048C5.28 13.5305 5.36021 13.076 5.52063 12.5412C5.68104 11.9798 5.80136 11.4317 5.88157 10.897C5.9083 10.8167 5.98851 10.6697 6.12219 10.4558C6.25587 10.2152 6.40292 9.96118 6.56334 9.69382C6.72376 9.42646 6.87081 9.18583 7.00449 8.97194C7.13817 8.73131 7.21838 8.57089 7.24512 8.49069C7.32533 8.06291 7.4189 7.75544 7.52585 7.56828C7.65953 7.38113 7.79321 7.23408 7.92689 7.12714C8.06057 7.02019 8.22099 6.91324 8.40814 6.8063C8.5953 6.67262 8.80919 6.44536 9.04982 6.12452V6.08442C9.04982 6.03095 9.03645 5.96411 9.00971 5.8839C9.00971 5.80369 9.00971 5.72348 9.00971 5.64327C9.00971 5.56306 9.02308 5.50959 9.04982 5.48285C9.10329 5.45612 9.1835 5.38928 9.29044 5.28233C9.39739 5.14865 9.5177 5.01497 9.65138 4.88129C9.8118 4.72087 9.95885 4.58719 10.0925 4.48024C10.2529 4.3733 10.4 4.31982 10.5337 4.31982C10.6406 4.31982 10.8144 4.38666 11.055 4.52035C11.3224 4.65403 11.4962 4.78771 11.5764 4.92139Z" fill="#1D4E1A"/>
                </svg>
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                  <div className="w-full max-w-80 justify-start text-forest text-base font-normal font-['Calistoga'] leading-snug tracking-tight">Brewhaus has spoiled other coffee shops for me – in the best way. Great espresso, fresh pastries, and a team that makes you feel like a regular from day one.</div>
                  <div className="self-stretch justify-start text-forest/70 text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">Patrick M. – Espresso lover</div>
                </div>
              </div>
              <img className="self-stretch h-60 sm:h-auto sm:min-h-[240px] lg:min-h-0 sm:flex-1 min-w-0 object-cover rounded-3xl border border-forest/10" src={coffee_left_block_5} alt="" />
            </div>
            <div className="flex-1 self-stretch flex flex-col-reverse sm:flex-row lg:flex-col justify-start items-start gap-4 sm:gap-6">
              <img className="self-stretch h-60 sm:h-auto sm:min-h-[240px] lg:min-h-0 sm:flex-1 min-w-0 object-cover rounded-3xl border border-forest/10" src={coffee_center_block_5} alt="" />
              <div className="self-stretch sm:flex-1 lg:flex-none px-6 py-8 bg-forest/5 rounded-3xl outline outline-1 outline-offset-[-1px] outline-forest/10 flex flex-col justify-start items-start gap-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.9556 4.92139V5.0016C18.9556 5.16202 18.8888 5.40264 18.7551 5.72348C18.6214 6.01758 18.461 6.33841 18.2739 6.68599C18.1135 7.00682 17.9397 7.31429 17.7525 7.60839C17.5921 7.90249 17.4851 8.10301 17.4317 8.20995C17.298 8.42385 17.1643 8.63774 17.0306 8.85163C16.8969 9.03878 16.8301 9.18583 16.8301 9.29278C16.8301 9.50667 16.8836 9.70719 16.9905 9.89434C17.0975 10.0815 17.1509 10.3221 17.1509 10.6162C17.0707 10.643 16.9905 10.7766 16.9103 11.0173C16.8568 11.2312 16.8301 11.4049 16.8301 11.5386C16.8301 11.8862 16.9103 12.1669 17.0707 12.3808C17.2579 12.568 17.3782 12.7819 17.4317 13.0225C17.4851 13.2364 17.5386 13.5171 17.5921 13.8647C17.6723 14.2123 17.7391 14.5732 17.7926 14.9475C17.8728 15.3218 17.9397 15.6827 17.9931 16.0303C18.0466 16.3779 18.0733 16.672 18.0733 16.9126C18.0733 17.2067 17.9931 17.4874 17.8327 17.7548C17.699 18.0222 17.5119 18.2628 17.2713 18.4767C17.0574 18.6906 16.8301 18.8777 16.5895 19.0382C16.3489 19.1718 16.135 19.252 15.9478 19.2788H15.9879C15.9879 19.3055 15.8141 19.3857 15.4666 19.5194C15.1457 19.6264 14.8383 19.6798 14.5442 19.6798C14.4639 19.6798 14.3436 19.6531 14.1832 19.5996H14.2233C14.2233 19.5729 14.1698 19.5194 14.0629 19.4392C13.956 19.3323 13.8356 19.2253 13.702 19.1184C13.595 18.9847 13.4881 18.8644 13.3811 18.7574C13.2742 18.6505 13.2207 18.5703 13.2207 18.5168C13.2207 18.4099 13.2207 18.3163 13.2207 18.2361C13.2474 18.1291 13.2608 18.0355 13.2608 17.9553C13.2608 17.9821 13.1672 17.7548 12.9801 17.2736C12.8197 16.7923 12.7127 16.1774 12.6592 15.4288C12.7127 15.4288 12.7662 15.3886 12.8197 15.3084C12.8999 15.2282 12.94 15.1614 12.94 15.1079C12.94 14.9475 12.8865 14.7871 12.7796 14.6267C12.6994 14.4395 12.6592 14.1989 12.6592 13.9048C12.6592 13.5305 12.7395 13.076 12.8999 12.5412C13.0603 11.9798 13.1806 11.4317 13.2608 10.897C13.2875 10.8167 13.3678 10.6697 13.5014 10.4558C13.6351 10.2152 13.7822 9.96118 13.9426 9.69382C14.103 9.42646 14.2501 9.18583 14.3837 8.97194C14.5174 8.73131 14.5976 8.57089 14.6244 8.49069C14.7046 8.06291 14.7981 7.75544 14.9051 7.56828C15.0388 7.38113 15.1725 7.23408 15.3061 7.12714C15.4398 7.02019 15.6002 6.91324 15.7874 6.8063C15.9745 6.67262 16.1884 6.44536 16.4291 6.12452V6.08442C16.4291 6.03095 16.4157 5.96411 16.389 5.8839C16.389 5.80369 16.389 5.72348 16.389 5.64327C16.389 5.56306 16.4023 5.50959 16.4291 5.48285C16.4825 5.45612 16.5627 5.38928 16.6697 5.28233C16.7766 5.14865 16.8969 5.01497 17.0306 4.88129C17.191 4.72087 17.3381 4.58719 17.4718 4.48024C17.6322 4.3733 17.7792 4.31982 17.9129 4.31982C18.0199 4.31982 18.1937 4.38666 18.4343 4.52035C18.7016 4.65403 18.8754 4.78771 18.9556 4.92139ZM11.5764 4.92139V5.0016C11.5764 5.16202 11.5096 5.40264 11.3759 5.72348C11.2422 6.01758 11.0818 6.33841 10.8947 6.68599C10.7342 7.00682 10.5604 7.31429 10.3733 7.60839C10.2129 7.90249 10.1059 8.10301 10.0525 8.20995C9.91878 8.42385 9.78509 8.63774 9.65141 8.85163C9.51773 9.03878 9.45089 9.18583 9.45089 9.29278C9.45089 9.50667 9.50436 9.70719 9.61131 9.89434C9.71825 10.0815 9.77173 10.3221 9.77173 10.6162C9.69152 10.643 9.61131 10.7766 9.5311 11.0173C9.47763 11.2312 9.45089 11.4049 9.45089 11.5386C9.45089 11.8862 9.5311 12.1669 9.69152 12.3808C9.87867 12.568 9.99898 12.7819 10.0525 13.0225C10.1059 13.2364 10.1594 13.5171 10.2129 13.8647C10.2931 14.2123 10.3599 14.5732 10.4134 14.9475C10.4936 15.3218 10.5604 15.6827 10.6139 16.0303C10.6674 16.3779 10.6941 16.672 10.6941 16.9126C10.6941 17.2067 10.6139 17.4874 10.4535 17.7548C10.3198 18.0222 10.1327 18.2628 9.89204 18.4767C9.67815 18.6906 9.45089 18.8777 9.21026 19.0382C8.96964 19.1718 8.75575 19.252 8.56859 19.2788H8.6087C8.6087 19.3055 8.43491 19.3857 8.08734 19.5194C7.7665 19.6264 7.45904 19.6798 7.16494 19.6798C7.08473 19.6798 6.96442 19.6531 6.804 19.5996H6.8441C6.8441 19.5729 6.79063 19.5194 6.68368 19.4392C6.57674 19.3323 6.45643 19.2253 6.32274 19.1184C6.2158 18.9847 6.10885 18.8644 6.00191 18.7574C5.89496 18.6505 5.84149 18.5703 5.84149 18.5168C5.84149 18.4099 5.84149 18.3163 5.84149 18.2361C5.86823 18.1291 5.8816 18.0355 5.8816 17.9553C5.8816 17.9821 5.78802 17.7548 5.60086 17.2736C5.44045 16.7923 5.3335 16.1774 5.28003 15.4288C5.3335 15.4288 5.38697 15.3886 5.44045 15.3084C5.52066 15.2282 5.56076 15.1614 5.56076 15.1079C5.56076 14.9475 5.50729 14.7871 5.40034 14.6267C5.32013 14.4395 5.28003 14.1989 5.28003 13.9048C5.28003 13.5305 5.36024 13.076 5.52066 12.5412C5.68107 11.9798 5.80139 11.4317 5.8816 10.897C5.90833 10.8167 5.98854 10.6697 6.12222 10.4558C6.2559 10.2152 6.40295 9.96118 6.56337 9.69382C6.72379 9.42646 6.87084 9.18583 7.00452 8.97194C7.1382 8.73131 7.21841 8.57089 7.24515 8.49069C7.32536 8.06291 7.41893 7.75544 7.52588 7.56828C7.65956 7.38113 7.79324 7.23408 7.92692 7.12714C8.0606 7.02019 8.22102 6.91324 8.40818 6.8063C8.59533 6.67262 8.80922 6.44536 9.04985 6.12452V6.08442C9.04985 6.03095 9.03648 5.96411 9.00974 5.8839C9.00974 5.80369 9.00974 5.72348 9.00974 5.64327C9.00974 5.56306 9.02311 5.50959 9.04985 5.48285C9.10332 5.45612 9.18353 5.38928 9.29047 5.28233C9.39742 5.14865 9.51773 5.01497 9.65141 4.88129C9.81183 4.72087 9.95888 4.58719 10.0926 4.48024C10.253 4.3733 10.4 4.31982 10.5337 4.31982C10.6407 4.31982 10.8144 4.38666 11.0551 4.52035C11.3224 4.65403 11.4962 4.78771 11.5764 4.92139Z" fill="#1D4E1A"/>
                </svg>
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                  <div className="w-full max-w-80 justify-start text-forest text-base font-normal font-['Calistoga'] leading-snug tracking-tight">I stop by every morning before work, and it's the best part of my day. The iced latte is my go-to, but I've honestly never had a bad drink here. Everything tastes handcrafted and full of care.</div>
                  <div className="self-stretch justify-start text-forest/70 text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">Jordan T. – Iced latte addict</div>
                </div>
              </div>
            </div>
            <div className="flex-1 self-stretch flex flex-col sm:flex-row lg:flex-col justify-start items-start gap-4 sm:gap-6">
              <div className="self-stretch sm:flex-1 lg:flex-none px-6 py-8 bg-forest/5 rounded-3xl outline outline-1 outline-offset-[-1px] outline-forest/10 flex flex-col justify-start items-start gap-5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.9556 4.92139V5.0016C18.9556 5.16202 18.8888 5.40264 18.7551 5.72348C18.6214 6.01758 18.461 6.33841 18.2739 6.68599C18.1135 7.00682 17.9397 7.31429 17.7525 7.60839C17.5921 7.90249 17.4851 8.10301 17.4317 8.20995C17.298 8.42385 17.1643 8.63774 17.0306 8.85163C16.8969 9.03878 16.8301 9.18583 16.8301 9.29278C16.8301 9.50667 16.8836 9.70719 16.9905 9.89434C17.0975 10.0815 17.1509 10.3221 17.1509 10.6162C17.0707 10.643 16.9905 10.7766 16.9103 11.0173C16.8568 11.2312 16.8301 11.4049 16.8301 11.5386C16.8301 11.8862 16.9103 12.1669 17.0707 12.3808C17.2579 12.568 17.3782 12.7819 17.4317 13.0225C17.4851 13.2364 17.5386 13.5171 17.5921 13.8647C17.6723 14.2123 17.7391 14.5732 17.7926 14.9475C17.8728 15.3218 17.9397 15.6827 17.9931 16.0303C18.0466 16.3779 18.0733 16.672 18.0733 16.9126C18.0733 17.2067 17.9931 17.4874 17.8327 17.7548C17.699 18.0222 17.5119 18.2628 17.2713 18.4767C17.0574 18.6906 16.8301 18.8777 16.5895 19.0382C16.3489 19.1718 16.135 19.252 15.9478 19.2788H15.9879C15.9879 19.3055 15.8141 19.3857 15.4666 19.5194C15.1457 19.6264 14.8383 19.6798 14.5442 19.6798C14.4639 19.6798 14.3436 19.6531 14.1832 19.5996H14.2233C14.2233 19.5729 14.1698 19.5194 14.0629 19.4392C13.956 19.3323 13.8356 19.2253 13.702 19.1184C13.595 18.9847 13.4881 18.8644 13.3811 18.7574C13.2742 18.6505 13.2207 18.5703 13.2207 18.5168C13.2207 18.4099 13.2207 18.3163 13.2207 18.2361C13.2474 18.1291 13.2608 18.0355 13.2608 17.9553C13.2608 17.9821 13.1672 17.7548 12.9801 17.2736C12.8197 16.7923 12.7127 16.1774 12.6592 15.4288C12.7127 15.4288 12.7662 15.3886 12.8197 15.3084C12.8999 15.2282 12.94 15.1614 12.94 15.1079C12.94 14.9475 12.8865 14.7871 12.7796 14.6267C12.6994 14.4395 12.6592 14.1989 12.6592 13.9048C12.6592 13.5305 12.7395 13.076 12.8999 12.5412C13.0603 11.9798 13.1806 11.4317 13.2608 10.897C13.2875 10.8167 13.3678 10.6697 13.5014 10.4558C13.6351 10.2152 13.7822 9.96118 13.9426 9.69382C14.103 9.42646 14.2501 9.18583 14.3837 8.97194C14.5174 8.73131 14.5976 8.57089 14.6244 8.49069C14.7046 8.06291 14.7981 7.75544 14.9051 7.56828C15.0388 7.38113 15.1725 7.23408 15.3061 7.12714C15.4398 7.02019 15.6002 6.91324 15.7874 6.8063C15.9745 6.67262 16.1884 6.44536 16.4291 6.12452V6.08442C16.4291 6.03095 16.4157 5.96411 16.389 5.8839C16.389 5.80369 16.389 5.72348 16.389 5.64327C16.389 5.56306 16.4023 5.50959 16.4291 5.48285C16.4825 5.45612 16.5627 5.38928 16.6697 5.28233C16.7766 5.14865 16.8969 5.01497 17.0306 4.88129C17.191 4.72087 17.3381 4.58719 17.4718 4.48024C17.6322 4.3733 17.7792 4.31982 17.9129 4.31982C18.0199 4.31982 18.1937 4.38666 18.4343 4.52035C18.7016 4.65403 18.8754 4.78771 18.9556 4.92139ZM11.5764 4.92139V5.0016C11.5764 5.16202 11.5096 5.40264 11.3759 5.72348C11.2422 6.01758 11.0818 6.33841 10.8947 6.68599C10.7342 7.00682 10.5604 7.31429 10.3733 7.60839C10.2129 7.90249 10.1059 8.10301 10.0525 8.20995C9.91878 8.42385 9.78509 8.63774 9.65141 8.85163C9.51773 9.03878 9.45089 9.18583 9.45089 9.29278C9.45089 9.50667 9.50436 9.70719 9.61131 9.89434C9.71825 10.0815 9.77173 10.3221 9.77173 10.6162C9.69152 10.643 9.61131 10.7766 9.5311 11.0173C9.47763 11.2312 9.45089 11.4049 9.45089 11.5386C9.45089 11.8862 9.5311 12.1669 9.69152 12.3808C9.87867 12.568 9.99898 12.7819 10.0525 13.0225C10.1059 13.2364 10.1594 13.5171 10.2129 13.8647C10.2931 14.2123 10.3599 14.5732 10.4134 14.9475C10.4936 15.3218 10.5604 15.6827 10.6139 16.0303C10.6674 16.3779 10.6941 16.672 10.6941 16.9126C10.6941 17.2067 10.6139 17.4874 10.4535 17.7548C10.3198 18.0222 10.1327 18.2628 9.89204 18.4767C9.67815 18.6906 9.45089 18.8777 9.21026 19.0382C8.96964 19.1718 8.75575 19.252 8.56859 19.2788H8.6087C8.6087 19.3055 8.43491 19.3857 8.08734 19.5194C7.7665 19.6264 7.45904 19.6798 7.16494 19.6798C7.08473 19.6798 6.96442 19.6531 6.804 19.5996H6.8441C6.8441 19.5729 6.79063 19.5194 6.68368 19.4392C6.57674 19.3323 6.45643 19.2253 6.32274 19.1184C6.2158 18.9847 6.10885 18.8644 6.00191 18.7574C5.89496 18.6505 5.84149 18.5703 5.84149 18.5168C5.84149 18.4099 5.84149 18.3163 5.84149 18.2361C5.86823 18.1291 5.8816 18.0355 5.8816 17.9553C5.8816 17.9821 5.78802 17.7548 5.60086 17.2736C5.44045 16.7923 5.3335 16.1774 5.28003 15.4288C5.3335 15.4288 5.38697 15.3886 5.44045 15.3084C5.52066 15.2282 5.56076 15.1614 5.56076 15.1079C5.56076 14.9475 5.50729 14.7871 5.40034 14.6267C5.32013 14.4395 5.28003 14.1989 5.28003 13.9048C5.28003 13.5305 5.36024 13.076 5.52066 12.5412C5.68107 11.9798 5.80139 11.4317 5.8816 10.897C5.90833 10.8167 5.98854 10.6697 6.12222 10.4558C6.2559 10.2152 6.40295 9.96118 6.56337 9.69382C6.72379 9.42646 6.87084 9.18583 7.00452 8.97194C7.1382 8.73131 7.21841 8.57089 7.24515 8.49069C7.32536 8.06291 7.41893 7.75544 7.52588 7.56828C7.65956 7.38113 7.79324 7.23408 7.92692 7.12714C8.0606 7.02019 8.22102 6.91324 8.40818 6.8063C8.59533 6.67262 8.80922 6.44536 9.04985 6.12452V6.08442C9.04985 6.03095 9.03648 5.96411 9.00974 5.8839C9.00974 5.80369 9.00974 5.72348 9.00974 5.64327C9.00974 5.56306 9.02311 5.50959 9.04985 5.48285C9.10332 5.45612 9.18353 5.38928 9.29047 5.28233C9.39742 5.14865 9.51773 5.01497 9.65141 4.88129C9.81183 4.72087 9.95888 4.58719 10.0926 4.48024C10.253 4.3733 10.4 4.31982 10.5337 4.31982C10.6407 4.31982 10.8144 4.38666 11.0551 4.52035C11.3224 4.65403 11.4962 4.78771 11.5764 4.92139Z" fill="#1D4E1A"/>
                </svg>
                <div className="self-stretch flex flex-col justify-start items-start gap-5">
                  <div className="w-full max-w-80 justify-start text-forest text-base font-normal font-['Calistoga'] leading-snug tracking-tight">Always a warm, welcoming vibe — perfect for a quick coffee or a quiet read. The banana bread? Totally addictive.</div>
                  <div className="self-stretch justify-start text-forest/70 text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">Sofia R. – Coffee fan</div>
                </div>
              </div>
              <img className="self-stretch h-60 sm:h-auto sm:min-h-[240px] lg:min-h-0 sm:flex-1 min-w-0 object-cover rounded-3xl border border-forest/10" src={coffee_right_block_5} alt="" />
            </div>
          </div>
          <Link to="/locations" className="btn-primary">Our Locations</Link>
        </div>
      </div>


      {/* Блок с картой */}
      <div className="w-full self-stretch px-4 sm:px-10 py-20 md:py-28 lg:py-40 bg-forest inline-flex flex-col justify-start items-center gap-28">
        <div className="w-full max-w-[1200px] flex flex-col justify-start items-start gap-16 lg:gap-[104px]">
          <div className="self-stretch flex flex-col justify-start items-start gap-10 lg:gap-16">
            <div className="self-stretch flex flex-col justify-start items-center gap-3">
              <div className="w-full max-w-[480px] text-center justify-start text-cream heading-section font-normal font-['Calistoga']">Nearby Cafés</div>
              <div className="w-full max-w-96 text-center justify-start text-cream text-lg font-normal font-['Cabin_Condensed'] leading-normal tracking-tight">Find a Brewhaus nearby and stop in for your favorite drink.</div>
            </div>
            <div className="self-stretch flex flex-col lg:flex-row justify-start items-stretch lg:items-center gap-6">
              <NearbyCafes />
            </div>
          </div>
          <div className="self-stretch flex flex-col justify-start items-center gap-10">
            <div className="w-full max-w-64 text-center justify-start text-cream text-3xl font-normal font-['Calistoga'] leading-9 tracking-tight">Need Help?</div>
            <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              <div className="flex-1 p-6 bg-cream/5 rounded-[20px] inline-flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-cream text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">General Inquiries</div>
                <div className="self-stretch justify-start text-cream text-xl lg:text-lg xl:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight break-words">+1 (212) 555-0198</div>
              </div>
              <div className="flex-1 p-6 bg-cream/5 rounded-[20px] inline-flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-cream text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">Customer Support</div>
                <div className="self-stretch justify-start text-cream text-xl lg:text-lg xl:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight break-words">+1 (718) 555-0243</div>
              </div>
              <div className="flex-1 p-6 bg-cream/5 rounded-[20px] inline-flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-cream text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">General Email</div>
                <div className="self-stretch justify-start text-cream text-xl lg:text-lg xl:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight break-words">hello@bhaus.com</div>
              </div>
              <div className="flex-1 p-6 bg-cream/5 rounded-[20px] inline-flex flex-col justify-start items-start gap-2">
                <div className="self-stretch justify-start text-cream text-sm font-normal font-['Cabin_Condensed'] leading-none tracking-wide">Support Email</div>
                <div className="self-stretch justify-start text-cream text-xl lg:text-lg xl:text-xl font-normal font-['Calistoga'] leading-normal tracking-tight break-words">support@bhaus.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Блок с "Что нового?" */}
      <div className="w-full bg-cream self-stretch px-4 sm:px-10 py-20 md:py-28 lg:py-40 inline-flex flex-col justify-start items-center">
        <div className="w-full max-w-[1200px] flex flex-col justify-start items-start gap-10 lg:gap-16">
          <div className="self-stretch flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div className="flex-1 max-w-[480px] justify-start text-forest heading-section font-normal font-['Calistoga']">What's New at Our Coffee Shop</div>
            <Link to="/news" className="btn-primary shrink-0">View All</Link>
          </div>
          <div className="self-stretch grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
            {news.slice(0, 3).map((n, i) => <NewsCard key={n.slug} item={n} i={i} />)}
          </div>
        </div>
      </div>
      <Order />
      <Marquee />
      <Footer />
      </div>
    </>
  );
};

export default Home;
