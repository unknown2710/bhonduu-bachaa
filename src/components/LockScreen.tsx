import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { Delete } from 'lucide-react';
import { MoodSticker } from './MoodSticker';
import {
  HeartDotIcon,
  LockScreenDoodles,
  SparkleIcon,
} from './ScrapbookArt';

interface LockScreenProps {
  onUnlock: () => void;
}

const SECRET_CODE = '1027';
const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [code, setCode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const codeRef = useRef('');
  const lastDigitRef = useRef<{ digit: string; at: number }>({ digit: '', at: 0 });
  const lastDeleteAtRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleDigit = useCallback(
    (digit: string) => {
      if (unlocked || error || codeRef.current.length >= 4) return;
      const now = performance.now();
      const prev = lastDigitRef.current;
      // Guard against bouncy touchscreens / accidental double- or triple-clicks from a single tap.
      if (now - prev.at < 110) return;
      if (prev.digit === digit && now - prev.at < 240) return;
      lastDigitRef.current = { digit, at: now };

      const next = codeRef.current + digit;
      codeRef.current = next;
      setCode(next);
      if (next.length === 4) {
        if (next === SECRET_CODE) {
          setUnlocked(true);
          timerRef.current = window.setTimeout(() => {
            onUnlock();
          }, 720);
        } else {
          setError(true);
          timerRef.current = window.setTimeout(() => {
            codeRef.current = '';
            lastDigitRef.current = { digit: '', at: 0 };
            setCode('');
            setError(false);
          }, 900);
        }
      }
    },
    [error, onUnlock, unlocked],
  );

  const handleBackspace = useCallback(() => {
    if (unlocked || error) return;
    const now = performance.now();
    if (now - lastDeleteAtRef.current < 120) return;
    lastDeleteAtRef.current = now;

    const next = codeRef.current.slice(0, -1);
    codeRef.current = next;
    lastDigitRef.current = { digit: '', at: 0 };
    setCode(next);
  }, [error, unlocked]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key >= '0' && event.key <= '9') {
        handleDigit(event.key);
      } else if (event.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleBackspace, handleDigit]);

  const feedbackText = unlocked
    ? 'Unlocked with love, Bubuu 💗'
    : error
      ? 'Oops, try again meri jaan 🥺'
      : 'Just for you & me ✨💖';

  return (
    <div className="relative min-h-dvh w-full flex justify-center bg-warm-cream overflow-hidden select-none">
      <LockScreenDoodles />

      <main className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] min-h-dvh px-4 sm:px-5 pt-safe pb-safe flex flex-col items-center justify-evenly gap-1.5 sm:gap-2.5 overflow-y-auto animate-screen-enter">
        {/* Top Sticker, Greeting & Heart PIN Display */}
        <header className="shrink-0 w-full flex flex-col items-center text-center gap-1 sm:gap-1.5 pt-1">
          <div className="shrink-0 animate-soft-bob">
            <MoodSticker
              src="/peach-shy-sticker.gif"
              alt="Cute shy peach cat sticker"
              className="w-[62px] h-[62px] sm:w-[80px] sm:h-[80px] rounded-[16px] sm:rounded-[20px] bg-warm-beige/80 border border-beige-border shadow-sm p-1 flex items-center justify-center"
              imgClassName="w-full h-full object-contain rounded-[12px] sm:rounded-[16px] block"
            />
          </div>

          <div className="flex flex-col items-center gap-0.5">
            <h1 className="font-display text-[20px] sm:text-[25px] leading-[24px] sm:leading-[30px] tracking-[-0.25px] font-bold text-warm-brown text-balance">
              Welcome, Bhonduu Bachaa
            </h1>
            <p className="font-body text-[12.5px] sm:text-[14px] leading-[17px] sm:leading-[20px] font-medium text-warm-brown-muted">
              Enter our secret code
            </p>
          </div>

          {/* 4-Heart PIN Dots */}
          <div
            className={`relative flex items-center justify-center gap-3 sm:gap-3.5 pt-0.5 ${
              error ? 'animate-shake' : ''
            }`}
            role="status"
            aria-label={error ? 'Incorrect code, please try again' : `${code.length} of 4 digits entered`}
          >
            {[0, 1, 2, 3].map((idx) => {
              const filled = idx < code.length;
              return (
                <span
                  key={idx}
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center transition-colors duration-150 ${
                    error
                      ? 'bg-blush-pink border-rose-hover'
                      : filled
                        ? 'bg-terracotta-rose border-terracotta-rose shadow-sm animate-heart-pop'
                        : 'bg-warm-beige border-blush-border'
                  }`}
                >
                  <HeartDotIcon filled={filled} />
                </span>
              );
            })}

            {unlocked && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                {[
                  { x: '-52px', y: '-48px', rot: '-20deg', color: '#D4A39D' },
                  { x: '-22px', y: '-68px', rot: '-8deg', color: '#F6D6D6' },
                  { x: '8px', y: '-74px', rot: '6deg', color: '#D4A39D' },
                  { x: '36px', y: '-62px', rot: '16deg', color: '#F6D6D6' },
                  { x: '58px', y: '-42px', rot: '24deg', color: '#D4A39D' },
                ].map((b, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="absolute animate-unlock-burst"
                    style={
                      {
                        '--ub-x': b.x,
                        '--ub-y': b.y,
                        '--ub-rot': b.rot,
                        animationDelay: `${i * 40}ms`,
                      } as CSSProperties
                    }
                  >
                    <path
                      d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
                      fill={b.color}
                    />
                  </svg>
                ))}
              </div>
            )}
          </div>

          {/* Soft Ribbon Feedback Banner */}
          <div className="pt-0.5">
            <div
              key={unlocked ? 'unlocked' : error ? 'error' : 'locked'}
              className={`inline-flex items-center gap-1 px-4 sm:px-5 py-0.5 sm:py-1 rounded-full bg-blush-pink border border-blush-border shadow-sm ${
                unlocked || error ? 'animate-ribbon-pop' : ''
              }`}
            >
              <span className="font-handwritten text-[17.5px] sm:text-[20px] leading-[22px] sm:leading-[26px] font-medium text-warm-brown whitespace-nowrap">
                {feedbackText}
              </span>
            </div>
          </div>
        </header>

        {/* Compact Rounded Number Pad with Sparkle Accents */}
        <section aria-label="Secret code keypad" className="relative w-full max-w-[244px] sm:max-w-[270px] py-0.5">
          <SparkleIcon
            size={14}
            className="pointer-events-none absolute -top-1 left-0 animate-twinkle"
          />
          <SparkleIcon
            size={13}
            className="pointer-events-none absolute top-14 -right-2 animate-twinkle [animation-delay:0.8s]"
          />
          <SparkleIcon
            size={12}
            className="pointer-events-none absolute bottom-14 -left-2 animate-twinkle [animation-delay:1.5s]"
          />

          <div className="grid grid-cols-3 gap-x-4 gap-y-2.5 sm:gap-4 justify-items-center">
            {DIGITS.map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={(event) => {
                  event.currentTarget.blur();
                  handleDigit(digit);
                }}
                disabled={unlocked || error}
                className="w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] rounded-full bg-warm-beige border border-beige-border shadow-sm flex items-center justify-center font-headline text-[19px] sm:text-[21px] leading-none font-bold text-warm-brown tabular-nums touch-manipulation select-none hover:bg-blush-pink active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown disabled:opacity-75 disabled:pointer-events-none cursor-pointer"
              >
                {digit}
              </button>
            ))}

            <div className="w-[54px] h-[54px] sm:w-[62px] sm:h-[62px]" aria-hidden="true" />

            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.blur();
                handleDigit('0');
              }}
              disabled={unlocked || error}
              className="w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] rounded-full bg-warm-beige border border-beige-border shadow-sm flex items-center justify-center font-headline text-[19px] sm:text-[21px] leading-none font-bold text-warm-brown tabular-nums touch-manipulation select-none hover:bg-blush-pink active:scale-95 transition-[transform,background-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown disabled:opacity-75 disabled:pointer-events-none cursor-pointer"
            >
              0
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.blur();
                handleBackspace();
              }}
              disabled={unlocked || error || code.length === 0}
              aria-label="Backspace"
              className="inline-flex items-center justify-center w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] rounded-full bg-warm-beige/60 border border-beige-border text-warm-brown touch-manipulation select-none hover:bg-blush-pink active:scale-95 transition-[transform,background-color,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-brown disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <Delete className="w-5 h-5 sm:w-[22px] sm:h-[22px]" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Vintage Secret Place Stamp Footer */}
        <footer className="w-full flex items-center justify-between pt-0.5 select-none">
          <div className="-rotate-6 px-3 py-0.5 rounded-full border-2 border-dashed border-terracotta-rose bg-warm-beige/70">
            <span className="font-label text-[10.5px] sm:text-[12px] leading-[15px] tracking-[0.2px] font-semibold text-warm-brown-muted whitespace-nowrap">
              SECRET PLACE • 2027
            </span>
          </div>
          <span className="font-handwritten text-[17px] sm:text-[20px] leading-[22px] font-medium text-warm-brown-muted whitespace-nowrap">
            safe &amp; cozy 🤍
          </span>
        </footer>
      </main>
    </div>
  );
}
