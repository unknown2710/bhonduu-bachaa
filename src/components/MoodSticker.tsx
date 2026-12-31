import { useEffect, useState } from 'react';
import type { MoodCardKey, StickerMotion } from '../data/notes';

interface MoodStickerProps {
  src: string;
  alt: string;
  fallbackMood?: MoodCardKey;
  motion?: StickerMotion;
  animate?: boolean;
  className?: string;
  imgClassName?: string;
}

export function MoodSticker({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-auto block',
}: MoodStickerProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
  }, [src]);

  if (hidden) {
    return null;
  }

  return (
    <div className={`overflow-hidden bg-warm-cream ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          setHidden(true);
        }}
        className={imgClassName}
      />
    </div>
  );
}
