import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { MoodSticker } from './MoodSticker';
import {
  LockScreenDoodles,
  PaperclipDoodle,
  SparkleDivider,
  SparkleIcon,
  WashiTape,
} from './ScrapbookArt';

interface FinalLoveSlideProps {
  onBack: () => void;
  onReplay: () => void;
}

const CLOSING_HEARTS = [
  { id: 0, kind: 'heart' as const, left: '8%', delay: '0ms', drift: '-14px', size: 16, color: '#F6D6D6' },
  { id: 1, kind: 'sparkle' as const, left: '15%', delay: '220ms', drift: '12px', size: 11, color: '#D4A39D' },
  { id: 2, kind: 'heart' as const, left: '22%', delay: '420ms', drift: '18px', size: 12, color: '#D4A39D' },
  { id: 3, kind: 'heart' as const, left: '31%', delay: '90ms', drift: '-12px', size: 14, color: '#E8C4C0' },
  { id: 4, kind: 'sparkle' as const, left: '39%', delay: '340ms', drift: '10px', size: 10, color: '#C28E88' },
  { id: 5, kind: 'heart' as const, left: '46%', delay: '180ms', drift: '-10px', size: 18, color: '#F6D6D6' },
  { id: 6, kind: 'sparkle' as const, left: '54%', delay: '520ms', drift: '14px', size: 12, color: '#D4A39D' },
  { id: 7, kind: 'heart' as const, left: '61%', delay: '600ms', drift: '16px', size: 14, color: '#D4A39D' },
  { id: 8, kind: 'heart' as const, left: '69%', delay: '140ms', drift: '-16px', size: 13, color: '#F6D6D6' },
  { id: 9, kind: 'heart' as const, left: '76%', delay: '260ms', drift: '-18px', size: 17, color: '#F6D6D6' },
  { id: 10, kind: 'sparkle' as const, left: '84%', delay: '380ms', drift: '12px', size: 11, color: '#C28E88' },
  { id: 11, kind: 'heart' as const, left: '91%', delay: '500ms', drift: '12px', size: 13, color: '#D4A39D' },
];

export function FinalLoveSlide({ onBack, onReplay }: FinalLoveSlideProps) {
  const [exiting, setExiting] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerExit = (callback: () => void) => {
    if (exiting) return;
    setExiting(true);
    timerRef.current = window.setTimeout(() => {
      callback();
    }, 260);
  };

  return (
    <div
      className={`relative min-h-dvh w-full flex items-center justify-center bg-warm-cream overflow-hidden px-4 pt-safe pb-safe transition-[opacity,transform] duration-260 ease-out select-none ${
        exiting ? 'opacity-0 translate-y-2 scale-[0.985]' : 'opacity-100 translate-y-0 scale-100'
      }`}
    >
      <LockScreenDoodles />

      {/* Soft rising hearts & sparkles greeting her when this closing slide opens */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-[6]" aria-hidden="true">
        {CLOSING_HEARTS.map((item) => (
          <svg
            key={item.id}
            width={item.size}
            height={item.size}
            viewBox={item.kind === 'sparkle' ? '0 0 18 18' : '0 0 16 16'}
            fill="none"
            className="absolute bottom-[14%] animate-float-up"
            style={
              {
                left: item.left,
                animationDelay: item.delay,
                '--drift-x': item.drift,
              } as CSSProperties
            }
          >
            {item.kind === 'sparkle' ? (
              <path
                d="M9 1L10.6 6.4L16 8L10.6 9.6L9 15L7.4 9.6L2 8L7.4 6.4L9 1Z"
                fill={item.color}
              />
            ) : (
              <path
                d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
                fill={item.color}
              />
            )}
          </svg>
        ))}
      </div>

      <main className="relative z-10 w-full max-w-[356px] sm:max-w-[400px] md:max-w-md flex flex-col items-center animate-modal-enter">
        <SparkleIcon
          size={15}
          className="pointer-events-none absolute -top-3 -left-1 animate-twinkle"
        />
        <SparkleIcon
          size={13}
          className="pointer-events-none absolute top-14 -right-2 animate-twinkle [animation-delay:0.8s]"
        />
        <svg
          className="pointer-events-none absolute -bottom-3 -right-1 animate-soft-bob"
          width="15"
          height="15"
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
          aria-labelledby="final-love-heading"
          className="relative w-full max-h-[88dvh] rounded-[22px] sm:rounded-[24px] bg-warm-cream/95 border border-beige-border p-4 pt-7 sm:p-6 sm:pt-9 md:p-7 md:pt-9 shadow-xl text-warm-brown flex flex-col items-center gap-3 sm:gap-4"
        >
          <WashiTape />
          <PaperclipDoodle />

          {/* Heading */}
          <header className="shrink-0 w-full flex flex-col items-center text-center pb-2 border-b border-beige-border">
            <h1
              id="final-love-heading"
              className="font-display text-[21px] sm:text-[25px] leading-[28px] sm:leading-[32px] font-bold text-warm-brown text-balance"
            >
              Always Yours, Jaanu 🫂💗
            </h1>
          </header>

          {/* Pinned Cat Kiss GIF */}
          <div className="shrink-0 w-full flex justify-center">
            <div className="w-[104px] h-[104px] sm:w-[124px] sm:h-[124px] rounded-[18px] bg-warm-beige/80 border border-beige-border shadow-sm p-1.5 flex items-center justify-center animate-sticker-float">
              <MoodSticker
                src="/cat-kiss.gif"
                alt="Cute cat kiss GIF"
                className="w-full h-full flex items-center justify-center"
                imgClassName="w-full h-full object-contain rounded-[14px] block"
              />
            </div>
          </div>

          {/* Dedicated Scrollable Message */}
          <div className="note-scroll w-full flex-1 min-h-0 overflow-y-auto overscroll-contain px-1.5 py-1">
            <p className="font-handwritten text-[20px] sm:text-[23px] leading-[28px] sm:leading-[32px] font-medium text-warm-brown text-center text-pretty break-words animate-para-enter">
              Betuu, ye poori website bas ek chhota sa reminder thi ki aap mere liye kitni special
              ho. Saal badal raha hai, din badlenge, par ek cheez kabhi nahi badlegi mai hamesha
              aapke saath hu, jaanu. Chahe din achha ho ya thoda mushkil, kabhi khud ko akela mat
              samajhna aur apna haath mujhse kabhi mat chhodna. Jab bhi low feel ho, bas aankhein
              band karke yahan wapas aa jana aapka pyaara sa Bittu yahin hai aapko sambhalne ke
              liye. Love youuu so muchhh, meri pillu 🥹🫶🏻💕
            </p>
          </div>

          <div className="shrink-0 w-full">
            <SparkleDivider />
          </div>

          {/* Actions */}
          <footer className="shrink-0 w-full flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => triggerExit(onBack)}
              className="btn-shimmer w-full min-h-[46px] sm:min-h-[50px] inline-flex items-center justify-center px-6 py-3 rounded-full bg-terracotta-rose text-warm-brown font-label text-[15px] sm:text-[16px] leading-[20px] tracking-[0.1px] font-bold shadow-sm hover:bg-rose-hover active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
            >
              Back to Safe Place ←
            </button>

            <button
              type="button"
              onClick={() => triggerExit(onReplay)}
              className="px-4 min-h-[36px] rounded-full font-label text-[12.5px] sm:text-[13px] leading-[18px] font-semibold text-warm-brown-muted hover:text-warm-brown hover:bg-warm-beige/80 active:scale-95 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
            >
              Replay from Start 🤍
            </button>
          </footer>
        </section>
      </main>
    </div>
  );
}
