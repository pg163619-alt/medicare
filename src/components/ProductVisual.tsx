import { useState } from 'react';
import { Activity, Baby, Cross, FileCheck2, HeartPulse, Pill, ShieldPlus, Sparkles } from 'lucide-react';
import { VisualKind } from '../data/catalog';

interface ProductVisualProps {
  visual: VisualKind;
  title: string;
  className?: string;
}

export function ProductVisual({ visual, title, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (visual.type === 'image' && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={visual.src}
          alt={visual.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const accentHex = visual.type === 'illustration' ? visual.accentHex : '#059669';
  const tintHex = visual.type === 'illustration' ? visual.tintHex : '#ECFDF5';
  const motif = visual.type === 'illustration' ? visual.motif : 'otc';
  const packLabel = visual.type === 'illustration' ? visual.packLabel : 'Demo Product';

  const MotifIcon = () => {
    switch (motif) {
      case 'rx':
        return <FileCheck2 className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      case 'vitamins':
        return <Sparkles className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      case 'personal':
        return <ShieldPlus className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      case 'baby':
        return <Baby className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      case 'firstaid':
        return <Cross className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      case 'device':
        return <Activity className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      case 'skincare':
        return <HeartPulse className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
      default:
        return <Pill className="h-9 w-9" style={{ color: accentHex }} strokeWidth={1.6} />;
    }
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden p-6 ${className}`}
      style={{
        background: `linear-gradient(145deg, #FFFFFF 0%, ${tintHex} 100%)`,
      }}
      role="img"
      aria-label={title}
    >
      {/* Subtle geometric medical grid pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${motif}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={accentHex}
              strokeOpacity="0.14"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${motif})`} />
      </svg>

      {/* Clean pharmaceutical carton illustration */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex h-24 w-28 flex-col items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <MotifIcon />
          <span
            className="mt-2 text-[11px] font-medium tracking-tight text-slate-600"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {packLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
