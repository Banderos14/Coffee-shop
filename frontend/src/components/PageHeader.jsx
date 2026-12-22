// Заголовок страницы: tone="cream" (на кремовом фоне) или "green" (на зелёном).
export default function PageHeader({ title, subtitle, tone = 'cream', children }) {
  const color = tone === 'green' ? 'text-[#ffecb8]' : 'text-[#1d4e1a]';
  return (
    <div className={`w-full ${color} flex flex-col items-center gap-3 px-6`}>
      <h1 className="text-center text-6xl md:text-8xl font-['Calistoga'] leading-[1.1] max-w-[680px]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-center text-lg font-['Cabin_Condensed'] leading-normal tracking-tight max-w-[480px]">
          {subtitle}
        </p>
      )}
      {children && <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-2.5 w-full max-w-[312px] sm:max-w-none sm:w-auto">{children}</div>}
    </div>
  );
}
