export default function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className ?? ""}`} aria-hidden>
      <div className="marquee-track">
        {row.concat(row).map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="font-display text-4xl md:text-6xl italic font-light px-8">{t}</span>
            <span className="text-gold text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
