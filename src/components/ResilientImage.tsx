import { useState } from 'react';
import { BookOpen, Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'advisory' | 'planner';
  fallbackCaption?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'advisory',
  fallbackCaption,
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-surface-low text-center ${className}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(11,31,58,0.09),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(196,136,29,0.12),transparent_55%)]" />
        <div className="relative z-10 flex max-w-xs flex-col items-center px-6 py-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-outline-variant bg-surface text-primary shadow-sm">
            {fallbackVariant === 'planner' ? (
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Compass className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <p className="font-display text-sm font-semibold text-ink">
            {fallbackCaption || 'YOUTH RESET advisory visual'}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{alt}</p>
        </div>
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
