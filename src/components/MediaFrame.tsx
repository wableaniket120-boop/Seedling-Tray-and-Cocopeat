import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-variant via-surface-container-low to-secondary-container/40 text-on-surface-variant p-6 text-center ${className}`}
      >
        <Sprout className="w-8 h-8 text-primary/70" aria-hidden="true" />
        <span className="font-title text-sm font-semibold text-on-surface">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
