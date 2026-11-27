import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  fallbackCategory?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackCategory,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200/70 to-zinc-100 dark:from-zinc-900 dark:via-zinc-800/80 dark:to-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-7 h-7 mb-3 text-zinc-400 dark:text-zinc-500" strokeWidth={1.5} />
        {fallbackCategory && (
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
            {fallbackCategory}
          </span>
        )}
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 max-w-xs line-clamp-2">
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
