import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  invertForDarkBg?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'w-full h-full object-contain',
  invertForDarkBg = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setHasError(false);
  }

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] via-[#1C1C22] to-[#0A0A0C] border border-[#E2E8F0]/15 text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-8 h-8 text-[#CBD5E1] mb-3 opacity-80" strokeWidth={1.5} />
        <span className="font-display text-sm tracking-[0.2em] text-[#E2E8F0] uppercase">
          COTER
        </span>
        <span className="mt-1.5 text-xs text-slate-400 max-w-xs leading-relaxed">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={className}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`${imgClassName} ${invertForDarkBg ? 'coter-logo-inverted' : ''}`}
      />
    </div>
  );
}
