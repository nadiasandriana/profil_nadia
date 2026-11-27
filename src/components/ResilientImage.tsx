import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackTone?: 'sky' | 'orange' | 'green' | 'yellow';
}

const TONE_GRADIENTS: Record<NonNullable<ResilientImageProps['fallbackTone']>, string> = {
  sky: 'from-sky-50 via-sky-100/70 to-amber-50 text-sky-900',
  orange: 'from-orange-50 via-amber-50 to-emerald-50 text-orange-950',
  green: 'from-emerald-50 via-sky-50 to-amber-50 text-emerald-950',
  yellow: 'from-amber-50 via-orange-50 to-sky-50 text-amber-950',
};

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackTone = 'sky',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br p-6 text-center ${TONE_GRADIENTS[fallbackTone]} ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 shadow-xs">
          <ImageIcon className="h-5 w-5 opacity-75" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold">
          {fallbackTitle || alt}
        </p>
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
