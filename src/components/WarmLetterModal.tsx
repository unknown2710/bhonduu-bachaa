import { type CSSProperties, useEffect, useRef, useState } from 'react';
import type { NoteContent } from '../data/notes';
import { MoodSticker } from './MoodSticker';
import {
  BearWithEnvelopeSticker,
  PaperclipDoodle,
  SparkleDivider,
  WashiTape,
} from './ScrapbookArt';

interface WarmLetterModalProps {
  note: NoteContent | null;
  onClose: () => void;
}

const HUG_HEARTS = [
  { id: 0, left: '12%', delay: '0ms', drift: '-18px', size: 18 },
  { id: 1, left: '28%', delay: '140ms', drift: '14px', size: 14 },
  { id: 2, left: '46%', delay: '60ms', drift: '-10px', size: 20 },
  { id: 3, left: '66%', delay: '220ms', drift: '20px', size: 15 },
  { id: 4, left: '84%', delay: '100ms', drift: '-14px', size: 18 },
];

export function WarmLetterModal({ note, onClose }: WarmLetterModalProps) {
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lastStepAtRef = useRef(0);
  const openedAtRef = useRef(0);
  const [step, setStep] = useState(0);
  const [wiggleKey, setWiggleKey] = useState(0);

  const totalSteps = note ? note.paragraphs.length : 0;
  const safeStep = totalSteps > 0 ? Math.min(step, totalSteps - 1) : 0;
  const isLastStep = safeStep >= totalSteps - 1;

  useEffect(() => {
    setStep(0);
    openedAtRef.current = performance.now();
    lastStepAtRef.current = 0;
  }, [note?.key]);

  // Reset paragraph scroll position cleanly whenever step or note changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [safeStep, note?.key]);

  useEffect(() => {
    if (!note) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'Escape') {
        if (performance.now() - openedAtRef.current < 350) return;
        onClose();
      } else if (event.key === 'ArrowRight') {
        const now = performance.now();
        if (now - lastStepAtRef.current < 380) return;
        lastStepAtRef.current = now;
        setStep((prev) => Math.min(prev + 1, note.paragraphs.length - 1));
      } else if (event.key === 'ArrowLeft') {
        const now = performance.now();
        if (now - lastStepAtRef.current < 380) return;
        lastStepAtRef.current = now;
        setStep((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => {
      primaryBtnRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [note, onClose]);

  if (!note) return null;

  const isEmergency = note.key === 'emergency';

  const handlePrimaryClick = () => {
    const now = performance.now();
    if (now - lastStepAtRef.current < 380) return;
    lastStepAtRef.current = now;

    if (isLastStep) {
      if (now - openedAtRef.current < 350) return;
      onClose();
    } else {
      setStep((prev) => Math.min(prev + 1, totalSteps - 1));
    }
  };

  const handleGoToStep = (targetStep: number) => {
    const now = performance.now();
    if (now - lastStepAtRef.current < 380) return;
    lastStepAtRef.current = now;
    setStep(targetStep);
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-warm-brown/25 backdrop-blur-[2px] px-3.5 pt-safe pb-safe animate-backdrop-enter"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          if (performance.now() - openedAtRef.current < 350) return;
          onClose();
        }
      }}
    >
      {/* Gentle floating hearts when opening an Emergency Hug */}
      {isEmergency && (
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden z-20"
          aria-hidden="true"
        >
          {HUG_HEARTS.map((heart) => (
            <svg
              key={heart.id}
              width={heart.size}
              height={heart.size}
              viewBox="0 0 16 16"
              fill="none"
              className="absolute bottom-[28%] animate-float-up"
              style={
                {
                  left: heart.left,
                  animationDelay: heart.delay,
                  '--drift-x': heart.drift,
                } as CSSProperties
              }
            >
              <path
                d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
                fill={heart.id % 2 === 0 ? '#D4A39D' : '#F6D6D6'}
                stroke="#4A3B32"
                strokeWidth="0.8"
              />
            </svg>
          ))}
        </div>
      )}

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="paper-note-title"
        aria-describedby="paper-note-body"
        className="relative z-30 w-full max-w-[356px] sm:max-w-[400px] md:max-w-md max-h-[90dvh] rounded-[22px] sm:rounded-[24px] bg-warm-cream border border-beige-border p-4 pt-6 sm:p-5 sm:pt-7 shadow-xl text-warm-brown flex flex-col animate-modal-enter"
      >
        <WashiTape />
        <PaperclipDoodle />

        {/* Fixed Header */}
        <header className="shrink-0 flex flex-col gap-1.5 sm:gap-2 pb-2.5 border-b border-beige-border">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="paper-note-title"
              className="font-headline text-[18px] sm:text-[20px] leading-[24px] sm:leading-[26px] font-bold text-warm-brown text-balance"
            >
              {note.title}
            </h2>

            <button
              type="button"
              onClick={() => setWiggleKey((k) => k + 1)}
              aria-label="Tap teddy bear"
              className="shrink-0 rounded-xl p-0.5 hover:bg-warm-beige/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer"
            >
              <div key={wiggleKey} className={wiggleKey > 0 ? 'animate-gentle-wiggle' : ''}>
                <BearWithEnvelopeSticker />
              </div>
            </button>
          </div>

          {/* Interactive Step Dots */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-0.5" role="tablist" aria-label="Note pages">
              {note.paragraphs.map((_, idx) => {
                const isActive = idx === safeStep;
                const isRead = idx < safeStep;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Read paragraph ${idx + 1} of ${totalSteps}`}
                    onClick={() => handleGoToStep(idx)}
                    className="py-1.5 px-1.5 flex items-center justify-center touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown rounded-full cursor-pointer"
                  >
                    <span
                      className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ease-out ${
                        isActive
                          ? 'w-7 bg-terracotta-rose'
                          : isRead
                            ? 'w-2.5 bg-blush-border'
                            : 'w-2.5 bg-beige-border'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="font-label text-[12.5px] leading-[16px] font-semibold text-warm-brown-muted tabular-nums">
              {safeStep + 1} / {totalSteps}
            </span>
          </div>
        </header>

        {/* Pinned GIF Block — never overlaps paragraph text */}
        <div className="shrink-0 flex justify-center pt-3 pb-2.5">
          <MoodSticker
            src={note.image}
            alt={note.imageAlt}
            className="w-[126px] h-[126px] sm:w-[152px] sm:h-[152px] max-w-[180px] rounded-[18px] border border-beige-border shadow-sm p-1 flex items-center justify-center bg-warm-cream"
            imgClassName="w-full h-full rounded-[14px] block object-contain"
          />
        </div>

        {/* Dedicated Scrollable Paragraph Area — completely separated from GIF */}
        <div
          id="paper-note-body"
          ref={scrollRef}
          className="note-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain px-1.5 py-2"
        >
          <div className="flex flex-col gap-2.5">
            <p
              key={`${note.key}-${safeStep}`}
              className="font-handwritten text-[20px] sm:text-[22px] leading-[27px] sm:leading-[30px] font-medium text-warm-brown text-pretty text-center animate-para-enter break-words"
            >
              {note.paragraphs[safeStep]}
            </p>

            {isLastStep && note.signature && (
              <p
                key={`${note.key}-sig`}
                className="font-handwritten text-[21px] sm:text-[23px] leading-[28px] font-semibold text-warm-brown-muted text-right pt-0.5 animate-para-enter"
              >
                {note.signature}
              </p>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <SparkleDivider />
        </div>

        {/* Fixed Footer Buttons */}
        <footer className="shrink-0 pt-1 flex flex-col items-center gap-1">
          <button
            ref={primaryBtnRef}
            type="button"
            onClick={(event) => {
              event.currentTarget.blur();
              handlePrimaryClick();
            }}
            className="btn-shimmer w-full min-h-[46px] sm:min-h-[50px] inline-flex items-center justify-center px-6 py-3 rounded-full bg-terracotta-rose text-warm-brown font-label text-[15px] sm:text-[16px] leading-[20px] tracking-[0.1px] font-bold shadow-sm touch-manipulation hover:bg-rose-hover active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
          >
            {isLastStep
              ? 'Close 💖'
              : `Read Next (${safeStep + 2}/${totalSteps}) →`}
          </button>

          {safeStep > 0 && (
            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.blur();
                handleGoToStep(Math.max(safeStep - 1, 0));
              }}
              className="px-4 min-h-[34px] rounded-full font-label text-[12.5px] sm:text-[13px] leading-[18px] font-semibold text-warm-brown-muted touch-manipulation hover:text-warm-brown hover:bg-warm-beige/80 active:scale-95 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown cursor-pointer whitespace-nowrap"
            >
              ← Previous
            </button>
          )}
        </footer>
      </section>
    </div>
  );
}
