import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  accentTone?: 'amber' | 'emerald' | 'charcoal';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  accentTone = 'charcoal',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const toneClasses =
      accentTone === 'emerald'
        ? 'from-[#162721] via-[#1c2f28] to-[#121815] text-[#63b595]'
        : accentTone === 'amber'
          ? 'from-[#2a2015] via-[#221a12] to-[#171310] text-[#d99026]'
          : 'from-[#26211c] via-[#1d1915] to-[#14110f] text-[#b8afa2]';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br p-6 text-center ${toneClasses} ${className}`}
      >
        <UtensilsCrossed className="mb-3 h-7 w-7 opacity-80" aria-hidden="true" />
        <p className="font-display text-base font-semibold text-[#f4efe6]">
          {fallbackLabel || alt}
        </p>
        <p className="mt-1 text-xs text-[#b8afa2]">Photo placeholder</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
