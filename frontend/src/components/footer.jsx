import { Link, useLocation } from 'react-router-dom';
import { Instagram, Facebook, Phone, Mail } from 'lucide-react';
import Logo from '../assets/Logo.svg';
import {
  CONTACTS,
  FOOTER_MAIN,
  FOOTER_CATEGORIES,
  SOCIALS,
} from '../data/site';

const XIcon = (props) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M14.8345 2.5H17.3892L11.7799 8.86531L18.3333 17.5H13.1906L9.16413 12.2528L4.55455 17.5H1.99985L7.94231 10.6919L1.66663 2.5H6.93709L10.5748 7.29336L14.8345 2.5ZM13.9403 16.0055H15.3565L6.1929 3.93911H4.67118L13.9403 16.0055Z" />
  </svg>
);

const SOCIAL_ICONS = { Instagram, Facebook, X: XIcon };

const colTitle =
  "self-stretch text-[#ffecb8] text-sm font-['Cabin_Condensed'] leading-none tracking-wide";
const footLink =
  "foot-link text-[#ffecb8] text-base font-['Calistoga'] leading-snug tracking-tight";

// compact: на главной (десктоп) подвал без огромного логотипа, как в макете.
const Footer = ({ compact = false }) => {
  const { pathname } = useLocation();
  return (
    <footer className="w-full bg-[#1d4e1a] flex flex-col items-center overflow-hidden">
      <div className="self-stretch px-6 md:px-10 pt-16 md:pt-20 pb-8 flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex flex-col gap-16 md:gap-28">
          <div className="flex flex-col md:flex-row md:justify-between gap-12">
            <div className="flex-1 max-w-72 flex flex-col gap-7">
              <div className="flex flex-col gap-5">
                <Link
                  to="/"
                  aria-label="Brewhaus — home"
                  className="logo-link w-10 h-10 block"
                  onClick={(e) => {
          if (pathname === '/') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
                >
                  <img src={Logo} alt="Brewhaus" width="40" height="40" />
                </Link>
                <div className="max-w-28 text-[#ffecb8] text-xl font-['Calistoga'] leading-normal tracking-tight">
                  Life Begins After Coffee
                </div>
              </div>
              <div className="flex flex-col gap-0.5">
                <a href={CONTACTS.phoneHref} className="foot-link py-1 inline-flex items-center gap-2 text-[#ffecb8] text-base font-['Calistoga'] leading-snug tracking-tight">
                  <Phone size={18} aria-hidden="true" /> {CONTACTS.phone}
                </a>
                <a href={`mailto:${CONTACTS.email}`} className="foot-link py-1 inline-flex items-center gap-2 text-[#ffecb8] text-base font-['Calistoga'] leading-snug tracking-tight">
                  <Mail size={18} aria-hidden="true" /> {CONTACTS.email}
                </a>
              </div>
            </div>

            <div className="flex-1 max-w-[690px] grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-6">
              <div className="flex flex-col gap-5">
                <div className={colTitle}>Main</div>
                <div className="flex flex-col items-start gap-1.5">
                  {FOOTER_MAIN.map((l) => (
                    <Link key={l.to} to={l.to} className={`${footLink} pt-0.5 pb-1`}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <div className={colTitle}>Categories</div>
                <div className="flex flex-col items-start gap-1.5">
                  {FOOTER_CATEGORIES.map((l) => (
                    <Link key={l.to} to={l.to} className={`${footLink} pt-0.5 pb-1`}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <div className={colTitle}>Follow Us</div>
                <div className="flex gap-2">
                  {SOCIALS.map((s) => {
                    const Icon = SOCIAL_ICONS[s.label];
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="social-btn p-2.5 bg-[#ffecb8] text-[#1d4e1a] rounded-full flex items-center"
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className={`${compact ? 'lg:hidden' : ''} brand-wordmark select-none text-[#ffecb8] font-['Calistoga'] leading-[0.8] tracking-tight text-[min(17.4rem,calc((100vw-3rem)/4.32))] md:text-[min(17.4rem,calc((100vw-5rem)/4.32))] whitespace-nowrap -mb-[0.06em]`}
          >
            Brewhaus
          </div>
        </div>
      </div>

      <div className="self-stretch px-6 md:px-10 py-3 bg-orange-100/5">
        <div className="w-full max-w-[1200px] mx-auto grid grid-cols-2 sm:grid-cols-[1fr_auto_1fr] items-center gap-y-3 gap-x-4">
          <div className="text-[#ffecb8] text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
            2025 © Brewhaus
          </div>
          <div className="col-span-2 sm:col-span-1 order-3 sm:order-2 text-center text-[#ffecb8] text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
            Design &amp; development — Anton Shyshenko
          </div>
          <Link
            to="/licenses"
            className="foot-link order-2 sm:order-3 justify-self-end text-[#ffecb8] text-sm font-['Cabin_Condensed'] leading-none tracking-wide"
          >
            Licenses
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
