import '@/styles/hero-meta.css';

export function HeroMeta({
  number,
  label,
}: {
  number: '01' | '02' | '03' | '04';
  label: string;
}) {
  return (
    <div className="support-hero-meta">
      <span>
        {number} / {label}
      </span>
      <span>EPBS</span>
    </div>
  );
}
