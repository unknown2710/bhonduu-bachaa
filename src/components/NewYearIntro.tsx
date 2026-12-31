import { useEffect, useRef, useState } from 'react';
import { MoodSticker } from './MoodSticker';
import {
  LockScreenDoodles,
  PaperclipDoodle,
  SparkleDivider,
  SparkleIcon,
  WashiTape,
} from './ScrapbookArt';

interface NewYearIntroProps {
  onContinue: () => void;
}

export function NewYearIntro({ onContinue }: NewYearIntroProps) {
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    timerRef.current = window.setTimeout(() => {
      onContinue();
    }, 300);
  };

  return (
    <div
      className={`relative min-h-dvh w-full flex items-center justify-center bg-warm-cream overflow-hidden px-4 pt-safe pb-safe transition-[opacity,transform] duration-300 ease-out select-none ${
        exiting ? 'opacity-0 -translate-y-2 scale-[0.98]' : 'opacity-100 translate-y-0 scale-100'
      }`}
    >
      <LockScreenDoodles />

      <main className="relative z-10 w-full max-w-[356px] sm:max-w-[400px] md:max-w-md flex flex-col items-center animate-modal-enter">
        {/* Decorative floating sparkles around the paper card */}
        <SparkleIcon
          size={15}
          className="pointer-events-none absolute -top-3 -left-1 animate-twinkle"
        />
        <SparkleIcon
          size={13}
          className="pointer-events-none absolute top-14 -right-2 animate-twinkle [animation-delay:0.9s]"
        />
        <svg
          className="pointer-events-none absolute -bottom-3 -left-1 animate-soft-bob"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
            fill="#F6D6D6"
            stroke="#D4A39D"
            strokeWidth="1.2"
          />
        </svg>

        <section
          aria-labelledby="new-year-intro-heading"
          className="relative w-full max-h-[88dvh] rounded-[22px] sm:rounded-[24px] bg-warm-cream/95 border border-beige-border p-4 pt-7 sm:p-6 sm:pt-9 md:p-7 md:pt-9 shadow-xl text-warm-brown flex flex-col items-center gap-3 sm:gap-4"
        >
          <WashiTape />
          <PaperclipDoodle />

          {/* Top Pill Badge */}
          <div className="shrink-0 btn-shimmer inline-flex items-center justify-center px-4 py-1 sm:px-5 sm:py-1.5 rounded-full bg-blush-pink border border-blush-border shadow-sm animate-card-enter">
            <span
              id="new-year-intro-heading"
              className="font-label text-[12px] sm:text-[13px] md:text-[14px] leading-[16px] tracking-[0.2px] font-bold text-warm-brown whitespace-nowrap"
            >
              Happy New Year 2027 🤍✨
            </span>
          </div>

          {/* Pinned Shy Cat Sticker GIF */}
          <div className="shrink-0 w-full flex justify-center">
            <div className="w-[82px] h-[82px] sm:w-[98px] sm:h-[98px] rounded-[18px] bg-warm-beige/80 border border-beige-border shadow-sm p-1 flex items-center justify-center animate-soft-bob">
              <MoodSticker
                src="/i-love-you-kiss.gif"
                alt="Cute I love you kiss GIF"
                className="w-full h-full flex items-center justify-center"
                imgClassName="w-full h-full object-contain rounded-[14px] block"
              />
            </div>
          </div>

          {/* Dedicated Scrollable Handwritten Wish Note */}
          <div className="note-scroll w-full flex-1 min-h-0 overflow-y-auto overscroll-contain px-1">
            <div className="flex flex-col gap-2.5 text-center md:text-left">
              <p
                style={{ animationDelay: '90ms' }}
                className="font-handwritten text-[21px] sm:text-[25px] md:text-[27px] leading-[27px] sm:leading-[32px] font-semibold text-warm-brown animate-card-enter text-balance"
              >
                Happy New Year 2027, Bhonduu Bachaa! 🤍
              </p>

              <p
                style={{ animationDelay: '180ms' }}
                className="font-handwritten text-[18.5px] sm:text-[21px] md:text-[23px] leading-[25px] sm:leading-[29px] md:leading-[32px] font-medium text-warm-brown animate-card-enter text-pretty break-words"
              >
                2026 ki sabse pyaari cheez aap thi, aur 2027 mein bhi mujhe bas aap hi chahiye. Is naye
                saal mein jab bhi kabhi thoda sad feel ho, overthinking ho, ya meri yaad aaye—bas is
                chhote se corner mein aa jana.
              </p>

              <p
                style={{ animationDelay: '270ms' }}
                className="font-handwritten text-[18.5px] sm:text-[21px] md:text-[23px] leading-[25px] sm:leading-[29px] md:leading-[32px] font-medium text-warm-brown animate-card-enter text-pretty break-words"
              >
                Aapko hamesha yaad rakhna hai ki aap akeli nahi ho, main hoon na aapko sambhalne ke
                liye. I hope ye naya saal aapke liye dher saari smiles, sukoon, aur hamari aur bhi
                khoobsurat memories leke aaye.
              </p>

              <p
                style={{ animationDelay: '360ms' }}
                className="font-handwritten text-[20px] sm:text-[23px] md:text-[25px] leading-[26px] sm:leading-[30px] font-semibold text-warm-brown-muted text-right pt-0.5 animate-card-enter"
              >
                Always yours, Bittu 🫂
              </p>
            </div>
          </div>

          <div className="shrink-0 w-full">
            <SparkleDivider />
          </div>

          {/* Primary Entry CTA */}
          <button
            type="button"
            onClick={handleEnter}
            style={{ animationDelay: '440ms' }}
            className="shrink-0 btn-shimmer w-full min-h-[46px] sm:min-h-[52px] inline-flex items-center justify-center px-6 py-3 rounded-full bg-terracotta-rose text-warm-brown font-label text-[14.5px] sm:text-[16px] leading-[20px] tracking-[0.1px] font-bold shadow-sm animate-card-enter hover:bg-rose-hover active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
          >
            Enter Your Safe Place 💕 →
          </button>
        </section>
      </main>
    </div>
  );
}
