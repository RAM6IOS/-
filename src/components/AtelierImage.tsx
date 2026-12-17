import { useState } from 'react';

interface AtelierImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function AtelierImage({ src, alt, className = '', fallbackTitle }: AtelierImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low via-surface-container to-surface-variant/50 p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg text-secondary" aria-hidden="true">
          texture
        </span>
        <span className="font-label text-label-md text-on-surface-variant">
          {fallbackTitle || alt}
        </span>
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
    />
  );
}
