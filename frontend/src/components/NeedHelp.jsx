import { CONTACTS } from '../data/site';

const ITEMS = [
  { label: 'General Inquiries', value: CONTACTS.phone, href: CONTACTS.phoneHref },
  { label: 'Customer Support', value: CONTACTS.support, href: CONTACTS.supportHref },
  { label: 'General Email', value: CONTACTS.email, href: `mailto:${CONTACTS.email}` },
  { label: 'Support Email', value: CONTACTS.supportEmail, href: `mailto:${CONTACTS.supportEmail}` },
];

export default function NeedHelp() {
  return (
    <div className="self-stretch flex flex-col items-center gap-10">
      <h2 className="text-center text-[#fcf3d9] text-3xl font-['Calistoga'] leading-9 tracking-tight">
        Need Help?
      </h2>
      <div className="self-stretch grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map((i) => (
          <a
            key={i.label}
            href={i.href}
            className="help-card p-6 bg-[#fcf3d9]/5 rounded-[20px] flex flex-col gap-2"
          >
            <span className="text-[#fcf3d9] text-sm font-['Cabin_Condensed'] leading-none tracking-wide">
              {i.label}
            </span>
            <span className="text-[#fcf3d9] text-xl font-['Calistoga'] leading-normal tracking-tight break-words">
              {i.value}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
