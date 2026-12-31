import type { MoodCardKey } from '../data/notes';

export function HuggingBearsSticker() {
  return (
    <div
      className="relative px-4 py-2 rounded-[24px] bg-warm-beige/80 border border-beige-border shadow-sm flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        width="112"
        height="68"
        viewBox="0 0 112 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Bear */}
        <circle cx="23" cy="18" r="6" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.8" />
        <circle cx="23" cy="18" r="2.6" fill="#F6D6D6" />
        <circle cx="38" cy="16" r="5.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.8" />
        <circle cx="33" cy="29" r="14" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.8" />
        <ellipse cx="33" cy="51" rx="13" ry="12" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.8" />
        <circle cx="29" cy="27" r="1.6" fill="#4A3B32" />
        <circle cx="37" cy="27" r="1.6" fill="#4A3B32" />
        <circle cx="26.5" cy="30.5" r="2.4" fill="#F6D6D6" />
        <ellipse cx="33" cy="31" rx="2.2" ry="1.5" fill="#4A3B32" />
        {/* Right Bear */}
        <circle cx="89" cy="18" r="6" fill="#F6D6D6" stroke="#4A3B32" strokeWidth="1.8" />
        <circle cx="89" cy="18" r="2.6" fill="#F5EBE0" />
        <circle cx="74" cy="16" r="5.5" fill="#F6D6D6" stroke="#4A3B32" strokeWidth="1.8" />
        <circle cx="79" cy="29" r="14" fill="#F6D6D6" stroke="#4A3B32" strokeWidth="1.8" />
        <ellipse cx="79" cy="51" rx="13" ry="12" fill="#F6D6D6" stroke="#4A3B32" strokeWidth="1.8" />
        <circle cx="75" cy="27" r="1.6" fill="#4A3B32" />
        <circle cx="83" cy="27" r="1.6" fill="#4A3B32" />
        <circle cx="85.5" cy="30.5" r="2.4" fill="#D4A39D" opacity="0.6" />
        <ellipse cx="79" cy="31" rx="2.2" ry="1.5" fill="#4A3B32" />
        {/* Center Heart */}
        <path
          d="M56 54C56 54 39 42.5 39 29.8C39 24.4 43.2 20.5 48.2 20.5C51.4 20.5 54.2 22.3 56 24.9C57.8 22.3 60.6 20.5 63.8 20.5C68.8 20.5 73 24.4 73 29.8C73 42.5 56 54 56 54Z"
          fill="#D4A39D"
          stroke="#4A3B32"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M47 26.5C45.5 27.3 44.5 28.7 44.3 30.3"
          stroke="#FDFBF7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Hug Paws */}
        <ellipse
          cx="43"
          cy="43"
          rx="5"
          ry="3.8"
          transform="rotate(-18 43 43)"
          fill="#F5EBE0"
          stroke="#4A3B32"
          strokeWidth="1.6"
        />
        <ellipse
          cx="69"
          cy="43"
          rx="5"
          ry="3.8"
          transform="rotate(18 69 43)"
          fill="#F6D6D6"
          stroke="#4A3B32"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}

export function PeekingBearDoodle() {
  return (
    <div className="shrink-0" aria-hidden="true">
      <svg width="42" height="36" viewBox="0 0 42 36" fill="none">
        <circle cx="11" cy="11" r="4.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.6" />
        <circle cx="11" cy="11" r="2" fill="#F6D6D6" />
        <circle cx="31" cy="11" r="4.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.6" />
        <circle cx="31" cy="11" r="2" fill="#F6D6D6" />
        <path
          d="M8 31C8 21 13 13 21 13C29 13 34 21 34 31"
          fill="#F5EBE0"
          stroke="#4A3B32"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="16.5" cy="22" r="1.4" fill="#4A3B32" />
        <circle cx="25.5" cy="22" r="1.4" fill="#4A3B32" />
        <ellipse cx="21" cy="25" rx="2" ry="1.4" fill="#4A3B32" />
        <circle cx="13.5" cy="25" r="2" fill="#F6D6D6" />
        <circle cx="28.5" cy="25" r="2" fill="#F6D6D6" />
        <ellipse cx="13" cy="31" rx="3.5" ry="2.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
        <ellipse cx="29" cy="31" rx="3.5" ry="2.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function MoodBearIcon({ mood }: { mood: MoodCardKey }) {
  switch (mood) {
    case 'missing':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="10" cy="9" r="3.5" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="26" cy="9" r="3.5" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="18" cy="17" r="10" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="14.5" cy="16" r="1.2" fill="#4A3B32" />
          <circle cx="21.5" cy="16" r="1.2" fill="#4A3B32" />
          <ellipse cx="18" cy="18.5" rx="1.6" ry="1.1" fill="#4A3B32" />
          <path
            d="M18 32C18 32 11 27.5 11 23.2C11 21.2 12.5 19.8 14.3 19.8C15.6 19.8 16.9 20.6 18 21.9C19.1 20.6 20.4 19.8 21.7 19.8C23.5 19.8 25 21.2 25 23.2C25 27.5 18 32 18 32Z"
            fill="#D4A39D"
            stroke="#4A3B32"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'overthinking':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="11" cy="9" r="3.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="25" cy="9" r="3.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="18" cy="16" r="9.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="15" cy="15" r="1.2" fill="#4A3B32" />
          <circle cx="21" cy="15" r="1.2" fill="#4A3B32" />
          <ellipse cx="18" cy="17.5" rx="1.5" ry="1" fill="#4A3B32" />
          <path
            d="M7 26C7 22 11 20 18 20C25 20 29 22 29 26V31C29 32.5 27.5 33 25.5 33H10.5C8.5 33 7 32.5 7 31V26Z"
            fill="#D4A39D"
            stroke="#4A3B32"
            strokeWidth="1.5"
          />
          <path
            d="M10 25.5C13 27 23 27 26 25.5"
            stroke="#FDFBF7"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'angry':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="3.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="26" cy="10" r="3.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="18" cy="20" r="10.5" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
          <path d="M12.5 16L16 17.5" stroke="#4A3B32" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M23.5 16L20 17.5" stroke="#4A3B32" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="14.5" cy="19" r="1.2" fill="#4A3B32" />
          <circle cx="21.5" cy="19" r="1.2" fill="#4A3B32" />
          <circle cx="12" cy="22" r="2.2" fill="#D4A39D" opacity="0.7" />
          <circle cx="24" cy="22" r="2.2" fill="#D4A39D" opacity="0.7" />
          <path
            d="M15.5 24.5C16.5 23.2 19.5 23.2 20.5 24.5"
            stroke="#4A3B32"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'bored':
      return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="3.5" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="25" cy="10" r="3.5" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="17.5" cy="19.5" r="10" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
          <circle cx="14" cy="18.5" r="1.2" fill="#4A3B32" />
          <circle cx="21" cy="18.5" r="1.2" fill="#4A3B32" />
          <path
            d="M15 22.5C16.2 24 18.8 24 20 22.5"
            stroke="#4A3B32"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="30"
            cy="17"
            rx="3.2"
            ry="4.5"
            transform="rotate(20 30 17)"
            fill="#F6D6D6"
            stroke="#4A3B32"
            strokeWidth="1.4"
          />
          <path d="M31 9L32 11L34 12L32 13L31 15L30 13L28 12L30 11L31 9Z" fill="#D4A39D" />
        </svg>
      );
    case 'sad':
      return (
        <svg width="42" height="36" viewBox="0 0 42 36" fill="none" aria-hidden="true">
          <circle cx="9" cy="11" r="3" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.4" />
          <circle cx="15" cy="19" r="8" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.4" />
          <circle cx="33" cy="11" r="3" fill="#F6D6D6" stroke="#4A3B32" strokeWidth="1.4" />
          <circle cx="27" cy="19" r="8" fill="#F6D6D6" stroke="#4A3B32" strokeWidth="1.4" />
          <circle cx="13" cy="18" r="1.1" fill="#4A3B32" />
          <circle cx="29" cy="18" r="1.1" fill="#4A3B32" />
          <path
            d="M21 12C21 12 17.5 9.5 17.5 7.2C17.5 6 18.4 5.2 19.4 5.2C20.1 5.2 20.7 5.7 21 6.3C21.3 5.7 21.9 5.2 22.6 5.2C23.6 5.2 24.5 6 24.5 7.2C24.5 9.5 21 12 21 12Z"
            fill="#D4A39D"
          />
          <ellipse cx="21" cy="24" rx="5" ry="3" fill="#D4A39D" stroke="#4A3B32" strokeWidth="1.3" />
        </svg>
      );
    case 'latenight':
      return (
        <svg width="38" height="36" viewBox="0 0 38 36" fill="none" aria-hidden="true">
          <path
            d="M29 5C25.8 5.4 23.5 8.1 23.5 11.4C23.5 14.9 26.3 17.7 29.8 17.7C31.2 17.7 32.5 17.2 33.5 16.4C32.4 18.6 30.1 20 27.5 20C23.9 20 21 17.1 21 13.5C21 9.6 24.4 5.5 29 5Z"
            fill="#FDFBF7"
            stroke="#4A3B32"
            strokeWidth="1.3"
          />
          <circle cx="9" cy="15" r="3" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.4" />
          <circle cx="21" cy="15" r="3" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.4" />
          <circle cx="15" cy="23" r="9" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.4" />
          <path
            d="M11 22.5C11.8 23.3 12.8 23.3 13.5 22.5"
            stroke="#4A3B32"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M16.5 22.5C17.3 23.3 18.3 23.3 19 22.5"
            stroke="#4A3B32"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <ellipse cx="15" cy="25" rx="1.4" ry="1" fill="#4A3B32" />
        </svg>
      );
  }
}

export function BearWithEnvelopeSticker() {
  return (
    <svg width="46" height="44" viewBox="0 0 46 44" fill="none" aria-hidden="true">
      <circle cx="13" cy="10" r="4" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
      <circle cx="33" cy="10" r="4" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
      <circle cx="23" cy="18" r="11" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.5" />
      <circle cx="19" cy="17" r="1.3" fill="#4A3B32" />
      <circle cx="27" cy="17" r="1.3" fill="#4A3B32" />
      <ellipse cx="23" cy="19.5" rx="1.7" ry="1.2" fill="#4A3B32" />
      <circle cx="16.5" cy="20" r="2" fill="#F6D6D6" />
      <circle cx="29.5" cy="20" r="2" fill="#F6D6D6" />
      {/* Tiny Envelope */}
      <rect x="11" y="25" width="24" height="16" rx="3" fill="#FDFBF7" stroke="#4A3B32" strokeWidth="1.5" />
      <path
        d="M12 26L23 34L34 26"
        stroke="#4A3B32"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 34.5C23 34.5 20.5 32.8 20.5 31.2C20.5 30.3 21.2 29.7 22 29.7C22.5 29.7 22.8 30 23 30.4C23.2 30 23.5 29.7 24 29.7C24.8 29.7 25.5 30.3 25.5 31.2C25.5 32.8 23 34.5 23 34.5Z"
        fill="#D4A39D"
      />
    </svg>
  );
}

export function WashiTape() {
  return (
    <div
      className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 w-28 h-6 rounded-[6px] border border-blush-border shadow-sm opacity-95 overflow-hidden"
      aria-hidden="true"
    >
      <svg width="112" height="24" viewBox="0 0 112 24" fill="none">
        <rect width="112" height="24" fill="#F6D6D6" />
        <path
          d="M-4 24L12 0H22L6 24H-4ZM20 24L36 0H46L30 24H20ZM44 24L60 0H70L54 24H44ZM68 24L84 0H94L78 24H68ZM92 24L108 0H118L102 24H92Z"
          fill="#FDFBF7"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

export function PaperclipDoodle() {
  return (
    <div
      className="pointer-events-none absolute -top-3 left-5 -rotate-12 animate-paperclip-sway"
      aria-hidden="true"
    >
      <svg width="24" height="36" viewBox="0 0 24 36" fill="none">
        <path
          d="M8 10V24C8 27.3 10.7 30 14 30C17.3 30 20 27.3 20 24V8C20 4.7 17.3 2 14 2C10.7 2 8 4.7 8 8V22C8 24.2 9.8 26 12 26C14.2 26 16 24.2 16 22V10"
          stroke="#4A3B32"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function SparkleDivider() {
  return (
    <div className="flex items-center justify-center gap-2 py-2" aria-hidden="true">
      <span className="h-px flex-1 bg-beige-border" />
      <svg width="44" height="14" viewBox="0 0 44 14" fill="none">
        <path d="M7 3L8 6L11 7L8 8L7 11L6 8L3 7L6 6L7 3Z" fill="#D4A39D" />
        <path d="M22 1L23.5 5.5L28 7L23.5 8.5L22 13L20.5 8.5L16 7L20.5 5.5L22 1Z" fill="#D4A39D" />
        <path d="M37 3L38 6L41 7L38 8L37 11L36 8L33 7L36 6L37 3Z" fill="#D4A39D" />
      </svg>
      <span className="h-px flex-1 bg-beige-border" />
    </div>
  );
}

export function HeartDotIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
        fill={filled ? '#FDFBF7' : 'none'}
        stroke={filled ? undefined : '#D4A39D'}
        strokeWidth={filled ? undefined : '1.4'}
      />
    </svg>
  );
}

export function SparkleIcon({
  size = 16,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 1L10.6 6.4L16 8L10.6 9.6L9 15L7.4 9.6L2 8L7.4 6.4L9 1Z" fill="#D4A39D" />
    </svg>
  );
}

export function LockScreenDoodles() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top-left daisy */}
      <svg className="absolute top-6 left-4 opacity-50" width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="9" r="3.5" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="16" cy="23" r="3.5" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="9" cy="16" r="3.5" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="23" cy="16" r="3.5" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="16" cy="16" r="3" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.2" />
      </svg>
      {/* Top-right cloud & tiny star */}
      <svg className="absolute top-8 right-5 opacity-45" width="44" height="28" viewBox="0 0 44 28" fill="none">
        <path
          d="M12 22H33C36.8 22 39.5 19.4 39.5 16C39.5 12.9 37.2 10.4 34.2 10.1C33.3 6.2 29.8 3.5 25.6 3.5C21.1 3.5 17.4 6.6 16.8 10.9C16.1 10.7 15.3 10.5 14.5 10.5C10.9 10.5 8 13.4 8 17C8 19.8 9.7 22 12 22Z"
          fill="#F5EBE0"
          stroke="#D4A39D"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path d="M6 6L7 8.5L9.5 9.5L7 10.5L6 13L5 10.5L2.5 9.5L5 8.5L6 6Z" fill="#D4A39D" />
      </svg>
      {/* Mid-left tiny hearts & sparkle */}
      <svg className="absolute top-56 left-3 opacity-45" width="28" height="38" viewBox="0 0 28 38" fill="none">
        <path
          d="M10 15C10 15 4 11 4 6.5C4 4.5 5.5 3 7.3 3C8.5 3 9.5 3.7 10 4.6C10.5 3.7 11.5 3 12.7 3C14.5 3 16 4.5 16 6.5C16 11 10 15 10 15Z"
          fill="#F6D6D6"
          stroke="#D4A39D"
          strokeWidth="1.2"
        />
        <path d="M21 26L22 28.5L24.5 29.5L22 30.5L21 33L20 30.5L17.5 29.5L20 28.5L21 26Z" fill="#D4A39D" />
      </svg>
      {/* Mid-right tiny daisy & heart */}
      <svg className="absolute top-64 right-3 opacity-45" width="32" height="40" viewBox="0 0 32 40" fill="none">
        <path
          d="M18 13C18 13 13 9.5 13 6C13 4.3 14.3 3 15.8 3C16.8 3 17.6 3.5 18 4.3C18.4 3.5 19.2 3 20.2 3C21.7 3 23 4.3 23 6C23 9.5 18 13 18 13Z"
          stroke="#D4A39D"
          strokeWidth="1.3"
          fill="none"
        />
        <circle cx="11" cy="27" r="2.2" fill="#F6D6D6" />
        <circle cx="16" cy="27" r="2.2" fill="#F6D6D6" />
        <circle cx="13.5" cy="24.5" r="2.2" fill="#F6D6D6" />
        <circle cx="13.5" cy="29.5" r="2.2" fill="#F6D6D6" />
        <circle cx="13.5" cy="27" r="1.8" fill="#D4A39D" />
      </svg>
      {/* Bottom-left tiny cloud */}
      <svg className="absolute bottom-24 left-3 opacity-40" width="34" height="24" viewBox="0 0 34 24" fill="none">
        <path
          d="M8 19H26C28.8 19 31 17 31 14.5C31 12.2 29.3 10.4 27 10.1C26.2 7.2 23.6 5.2 20.5 5.2C17.1 5.2 14.3 7.5 13.8 10.7C13.2 10.5 12.6 10.4 12 10.4C9.2 10.4 7 12.6 7 15.4C7 17.4 7.4 19 8 19Z"
          fill="#F5EBE0"
          stroke="#D4A39D"
          strokeWidth="1.2"
        />
      </svg>
      {/* Desktop outer subtle accents */}
      <svg className="hidden md:block absolute top-28 left-[12%] opacity-35" width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 2L16 10L24 12L16 14L14 22L12 14L4 12L12 10L14 2Z" fill="#D4A39D" />
      </svg>
      <svg className="hidden md:block absolute bottom-32 right-[14%] opacity-35" width="34" height="34" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="9" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="16" cy="23" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="9" cy="16" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="23" cy="16" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="16" cy="16" r="2.6" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.1" />
      </svg>
    </div>
  );
}

export function SafeSpaceDoodles() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute top-3 left-3 opacity-40" width="26" height="26" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="9" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="16" cy="23" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="9" cy="16" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="23" cy="16" r="3.2" fill="#F6D6D6" stroke="#D4A39D" strokeWidth="1.2" />
        <circle cx="16" cy="16" r="2.6" fill="#F5EBE0" stroke="#4A3B32" strokeWidth="1.1" />
      </svg>
      <svg className="absolute top-40 right-2 opacity-40" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L13.5 8.5L20 10L13.5 11.5L12 18L10.5 11.5L4 10L10.5 8.5L12 2Z" fill="#D4A39D" />
      </svg>
      <svg className="absolute bottom-24 left-2 opacity-40" width="30" height="22" viewBox="0 0 34 24" fill="none">
        <path
          d="M8 19H26C28.8 19 31 17 31 14.5C31 12.2 29.3 10.4 27 10.1C26.2 7.2 23.6 5.2 20.5 5.2C17.1 5.2 14.3 7.5 13.8 10.7C13.2 10.5 12.6 10.4 12 10.4C9.2 10.4 7 12.6 7 15.4C7 17.4 7.4 19 8 19Z"
          fill="#F5EBE0"
          stroke="#D4A39D"
          strokeWidth="1.2"
        />
      </svg>
      <svg className="absolute bottom-14 right-3 opacity-45" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M11 18C11 18 4 13.2 4 8C4 5.5 5.9 3.8 8.1 3.8C9.5 3.8 10.5 4.5 11 5.5C11.5 4.5 12.5 3.8 13.9 3.8C16.1 3.8 18 5.5 18 8C18 13.2 11 18 11 18Z"
          fill="#F6D6D6"
          stroke="#D4A39D"
          strokeWidth="1.2"
        />
      </svg>
      {/* Subtle outer margin doodles on desktop */}
      <svg className="hidden md:block absolute top-24 left-[8%] opacity-35" width="38" height="24" viewBox="0 0 44 28" fill="none">
        <path
          d="M12 22H33C36.8 22 39.5 19.4 39.5 16C39.5 12.9 37.2 10.4 34.2 10.1C33.3 6.2 29.8 3.5 25.6 3.5C21.1 3.5 17.4 6.6 16.8 10.9C16.1 10.7 15.3 10.5 14.5 10.5C10.9 10.5 8 13.4 8 17C8 19.8 9.7 22 12 22Z"
          fill="#F5EBE0"
          stroke="#D4A39D"
          strokeWidth="1.3"
        />
      </svg>
      <svg className="hidden md:block absolute bottom-32 right-[8%] opacity-35" width="26" height="26" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 23C14 23 5 16.5 5 9.8C5 6.8 7.4 4.5 10.2 4.5C12 4.5 13.4 5.5 14 6.8C14.6 5.5 16 4.5 17.8 4.5C20.6 4.5 23 6.8 23 9.8C23 16.5 14 23 14 23Z"
          fill="#F6D6D6"
          stroke="#D4A39D"
          strokeWidth="1.3"
        />
      </svg>
    </div>
  );
}
