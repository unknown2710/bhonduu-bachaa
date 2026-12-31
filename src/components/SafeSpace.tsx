import { Lock } from 'lucide-react';
import { MOOD_CARDS, type NoteKey } from '../data/notes';
import { MoodSticker } from './MoodSticker';
import {
  PeekingBearDoodle,
  SafeSpaceDoodles,
  SparkleIcon,
} from './ScrapbookArt';

interface SafeSpaceProps {
  onOpenNote: (key: NoteKey) => void;
  onOpenFinal: () => void;
  onLock: () => void;
}

export function SafeSpace({ onOpenNote, onOpenFinal, onLock }: SafeSpaceProps) {
  return (
    <div className="relative min-h-dvh w-full flex justify-center bg-warm-cream overflow-x-hidden select-none">
      <SafeSpaceDoodles />

      <main className="relative z-10 w-full max-w-[400px] md:max-w-2xl min-h-dvh px-3.5 sm:px-5 md:px-6 pt-safe pb-safe md:py-10 flex flex-col justify-evenly md:justify-between gap-2.5 sm:gap-3.5 md:gap-8 animate-screen-enter">
        {/* Cozy Header, Ribbon Badges & Peeking Teddy */}
        <header className="flex flex-col items-start gap-1.5 sm:gap-2 md:gap-3">
          <div className="w-full flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => onOpenNote('new-year')}
                className="btn-shimmer inline-flex items-center gap-1 px-3 sm:px-4 py-1 min-h-[34px] sm:min-h-[38px] rounded-full bg-blush-pink border border-blush-border text-warm-brown shadow-sm hover:bg-rose-tint active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
              >
                <span className="font-label text-[11.5px] sm:text-[13px] leading-[16px] tracking-[0.2px] font-semibold">
                  New Year 2027 🤍✨
                </span>
              </button>

              <span className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-warm-beige border border-beige-border text-warm-brown-muted shadow-sm whitespace-nowrap">
                <span className="font-label text-[11px] sm:text-[12.5px] leading-[16px] tracking-[0.2px] font-semibold">
                  Whole life of us 🤍
                </span>
              </span>
            </div>

            <div className="animate-peek-bob shrink-0 scale-85 sm:scale-100 origin-right">
              <PeekingBearDoodle />
            </div>
          </div>

          <h1 className="font-display text-[20px] sm:text-[25px] md:text-[34px] leading-[26px] sm:leading-[32px] md:leading-[42px] tracking-[-0.25px] font-bold text-warm-brown text-balance">
            Hi Bubuu, how are you feeling right now?
          </h1>
        </header>

        {/* Mood Cards Grid (2x3 on mobile, 3x2 on desktop) */}
        <section
          aria-label="Mood notes"
          className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-5 items-stretch"
        >
          {MOOD_CARDS.map((card, idx) => {
            const isBeige = card.variant === 'beige';
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => onOpenNote(card.key)}
                style={{ animationDelay: `${idx * 65}ms` }}
                className={`group h-full min-h-[118px] sm:min-h-[138px] md:min-h-48 p-3 sm:p-4 md:p-5 rounded-[18px] sm:rounded-[22px] md:rounded-[24px] border shadow-sm flex flex-col justify-between items-start text-left gap-1.5 sm:gap-2 animate-card-enter hover:shadow-md hover:-translate-y-1 active:scale-95 transition-[transform,box-shadow] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer ${
                  isBeige
                    ? 'bg-warm-beige border-beige-border'
                    : 'bg-blush-pink border-blush-border'
                }`}
              >
                <div className="shrink-0 w-full flex items-start justify-between">
                  <MoodSticker
                    src={card.image}
                    alt={card.imageAlt}
                    className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-xl sm:rounded-2xl border border-beige-border/80 shadow-sm transition-transform duration-200 ease-out group-hover:scale-108 group-hover:-rotate-2"
                    imgClassName="w-full h-full object-cover block"
                  />
                </div>

                <div className="shrink-0 w-full min-w-0 flex flex-col gap-0.5">
                  <h2 className="w-full min-w-0 font-headline text-[13px] sm:text-[15px] md:text-[16px] leading-[17px] sm:leading-[20px] md:leading-[22px] font-semibold text-warm-brown text-balance break-words">
                    {card.title}
                  </h2>
                  <span className="font-handwritten text-[16px] sm:text-[19px] md:text-[22px] leading-[19px] sm:leading-[23px] md:leading-[26px] font-medium text-warm-brown-muted">
                    {card.hint}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {/* Emergency Hug CTA & Footer */}
        <div className="w-full pt-0.5 flex flex-col items-center gap-2 sm:gap-3">
          <div className="relative w-full md:max-w-md">
            <SparkleIcon
              size={14}
              className="pointer-events-none absolute -top-2.5 left-4 animate-twinkle"
            />
            <svg
              className="pointer-events-none absolute -top-2 right-5 animate-soft-bob"
              width="13"
              height="13"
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

            <button
              type="button"
              onClick={() => onOpenNote('emergency')}
              className="btn-shimmer w-full min-h-[46px] sm:min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-terracotta-rose text-warm-brown font-label text-[15px] sm:text-[16px] leading-[20px] tracking-[0.1px] font-bold shadow-sm animate-hug-btn-pulse hover:bg-rose-hover active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
            >
              Emergency Hug 🫂💖
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenFinal}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2 min-h-[38px] rounded-full bg-blush-pink border border-blush-border text-warm-brown font-label text-[13px] sm:text-[13.5px] leading-[18px] font-semibold shadow-sm hover:bg-rose-tint active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
          >
            One Last Note for You 💌
          </button>

          <footer className="flex flex-col items-center gap-0.5 text-center">
            <p className="font-handwritten text-[18px] sm:text-[21px] leading-[24px] sm:leading-[28px] font-medium text-warm-brown-muted">
              Made by your pyaara sa Bittu 🫶🏻
            </p>
            <button
              type="button"
              onClick={onLock}
              className="inline-flex items-center justify-center gap-1 px-3 min-h-[34px] rounded-full text-[12px] font-semibold text-warm-brown-muted hover:text-warm-brown hover:bg-warm-beige/80 active:scale-95 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer"
            >
              <Lock className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
              <span>Lock corner</span>
            </button>
          </footer>
        </div>
      </main>
    </div>
  );
}
