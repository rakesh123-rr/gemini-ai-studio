import { useState } from 'react';
import { TradeCategory } from '../types';

interface TradeImageProps {
  src: string;
  alt: string;
  trade?: TradeCategory;
  className?: string;
}

export function TradeImage({ src, alt, trade = 'plumbing', className = '' }: TradeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-tw-surface-low text-tw-on-surface-variant p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-2 opacity-60"
        >
          <rect x="4" y="4" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.25" />
          <path d="M10 24L16 17L21 21L26 14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="13" cy="12" r="2" fill="currentColor" />
        </svg>
        <span className="text-xs font-medium capitalize">{trade} studio visual</span>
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
    />
  );
}
