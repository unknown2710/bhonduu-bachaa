import { useEffect, useState } from 'react';
import { SparkleIcon } from './ScrapbookArt';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 2200);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2560);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading your safe space"
      className={`fixed inset-0 z-40 min-h-dvh flex flex-col items-center justify-center bg-warm-cream px-6 pt-safe pb-safe transition-[opacity,transform] duration-350 ease-out ${
        fadingOut ? 'opacity-0 scale-[0.985]' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4 animate-screen-enter">
        {/* Soft Pulsing Heart & Twinkling Sparkles */}
        <div className="relative flex items-center justify-center w-20 h-20">
          <SparkleIcon
            size={14}
            className="absolute top-1 left-2 animate-twinkle"
          />
          <SparkleIcon
            size={12}
            className="absolute top-3 right-1 animate-twinkle [animation-delay:0.7s]"
          />
          <SparkleIcon
            size={11}
            className="absolute bottom-2 right-3 animate-twinkle [animation-delay:1.3s]"
          />

          <div className="w-14 h-14 rounded-full bg-blush-pink/80 border border-blush-border shadow-sm flex items-center justify-center animate-loader-heart">
            <svg width="26" height="26" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
                fill="#D4A39D"
                stroke="#4A3B32"
                strokeWidth="0.7"
              />
            </svg>
          </div>
        </div>

        {/* Loading Message */}
        <p className="font-display text-[17px] sm:text-[19px] leading-[24px] font-semibold text-warm-brown text-center">
          Wait a second, jaanu... 🥺💕
        </p>

        {/* Smooth Thin Pastel Progress Bar */}
        <div
          className="w-44 sm:w-52 h-1.5 sm:h-2 rounded-full bg-warm-beige border border-beige-border overflow-hidden"
          aria-hidden="true"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-r from-blush-pink via-terracotta-rose to-blush-pink animate-loader-fill" />
        </div>

        {/* Subtle Subtext */}
        <span className="font-label text-[12px] sm:text-[13px] leading-[18px] font-semibold text-warm-brown-muted tracking-[0.2px]">
          • Made by your Bittu 🫶🏻
        </span>
      </div>
    </div>
  );
}
