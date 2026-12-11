import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Maison Nomade',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E5DFD5] to-[#D8CFC2] text-[#4B453E] p-8 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#967032] mb-3" strokeWidth={1.5} />
        <span className="font-display text-xl font-medium tracking-tight text-[#171614]">
          {fallbackTitle}
        </span>
        <span className="text-xs text-[#6B655D] mt-1">Extrait de Parfum · 100 ml</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="eager"
    />
  );
}
