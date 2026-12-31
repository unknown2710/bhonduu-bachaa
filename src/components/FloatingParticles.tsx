import type { CSSProperties } from 'react';

type ParticleKind = 'heart' | 'heart-outline' | 'sparkle' | 'dot';

interface ParticleSpec {
  id: number;
  kind: ParticleKind;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  color: string;
}

const PARTICLES: ParticleSpec[] = [
  // Primary drifting layer (spread evenly from 2% to 97%)
  { id: 1, kind: 'heart', left: '3%', size: 12, duration: '18s', delay: '-2s', sway: '16px', opacity: 0.55, color: '#D4A39D' },
  { id: 2, kind: 'sparkle', left: '7%', size: 10, duration: '14s', delay: '-9s', sway: '-14px', opacity: 0.65, color: '#D4A39D' },
  { id: 3, kind: 'dot', left: '10%', size: 5, duration: '20s', delay: '-14s', sway: '20px', opacity: 0.7, color: '#F6D6D6' },
  { id: 4, kind: 'heart-outline', left: '13%', size: 13, duration: '19s', delay: '-5s', sway: '-18px', opacity: 0.5, color: '#D4A39D' },
  { id: 5, kind: 'sparkle', left: '17%', size: 12, duration: '16s', delay: '-12s', sway: '14px', opacity: 0.58, color: '#C28E88' },
  { id: 6, kind: 'dot', left: '20%', size: 7, duration: '22s', delay: '-7s', sway: '-12px', opacity: 0.62, color: '#F6D6D6' },
  { id: 7, kind: 'heart', left: '24%', size: 9, duration: '17s', delay: '-15s', sway: '-18px', opacity: 0.48, color: '#F6D6D6' },
  { id: 8, kind: 'dot', left: '27%', size: 4, duration: '13s', delay: '-3s', sway: '16px', opacity: 0.65, color: '#DEBFBF' },
  { id: 9, kind: 'sparkle', left: '31%', size: 9, duration: '18s', delay: '-11s', sway: '12px', opacity: 0.52, color: '#D4A39D' },
  { id: 10, kind: 'heart', left: '34%', size: 14, duration: '21s', delay: '-4s', sway: '-15px', opacity: 0.44, color: '#F6D6D6' },
  { id: 11, kind: 'dot', left: '38%', size: 6, duration: '15s', delay: '-10s', sway: '19px', opacity: 0.68, color: '#EBE1D6' },
  { id: 12, kind: 'heart-outline', left: '41%', size: 11, duration: '20s', delay: '-16s', sway: '-14px', opacity: 0.46, color: '#C28E88' },
  { id: 13, kind: 'sparkle', left: '45%', size: 11, duration: '17s', delay: '-1s', sway: '17px', opacity: 0.6, color: '#D4A39D' },
  { id: 14, kind: 'dot', left: '48%', size: 5, duration: '19s', delay: '-13s', sway: '-20px', opacity: 0.58, color: '#F6D6D6' },
  { id: 15, kind: 'heart', left: '52%', size: 10, duration: '22s', delay: '-9s', sway: '-16px', opacity: 0.46, color: '#D4A39D' },
  { id: 16, kind: 'sparkle', left: '55%', size: 8, duration: '14s', delay: '-6s', sway: '14px', opacity: 0.62, color: '#DEBFBF' },
  { id: 17, kind: 'dot', left: '58%', size: 7, duration: '16s', delay: '-2s', sway: '18px', opacity: 0.66, color: '#EBE1D6' },
  { id: 18, kind: 'heart', left: '62%', size: 13, duration: '19s', delay: '-17s', sway: '-19px', opacity: 0.48, color: '#F6D6D6' },
  { id: 19, kind: 'sparkle', left: '65%', size: 12, duration: '18s', delay: '-13s', sway: '-20px', opacity: 0.56, color: '#D4A39D' },
  { id: 20, kind: 'dot', left: '68%', size: 4, duration: '12s', delay: '-4s', sway: '15px', opacity: 0.72, color: '#D4A39D' },
  { id: 21, kind: 'heart-outline', left: '72%', size: 12, duration: '21s', delay: '-8s', sway: '14px', opacity: 0.5, color: '#D4A39D' },
  { id: 22, kind: 'dot', left: '75%', size: 6, duration: '23s', delay: '-19s', sway: '-15px', opacity: 0.64, color: '#DEBFBF' },
  { id: 23, kind: 'heart', left: '79%', size: 11, duration: '17s', delay: '-12s', sway: '16px', opacity: 0.52, color: '#F6D6D6' },
  { id: 24, kind: 'sparkle', left: '82%', size: 10, duration: '15s', delay: '-5s', sway: '-13px', opacity: 0.62, color: '#D4A39D' },
  { id: 25, kind: 'dot', left: '86%', size: 5, duration: '18s', delay: '-15s', sway: '18px', opacity: 0.6, color: '#F6D6D6' },
  { id: 26, kind: 'heart', left: '89%', size: 13, duration: '20s', delay: '-10s', sway: '-22px', opacity: 0.52, color: '#D4A39D' },
  { id: 27, kind: 'sparkle', left: '93%', size: 9, duration: '16s', delay: '-3s', sway: '-12px', opacity: 0.58, color: '#C28E88' },
  { id: 28, kind: 'dot', left: '96%', size: 7, duration: '17s', delay: '-7s', sway: '-14px', opacity: 0.66, color: '#F6D6D6' },

  // Secondary airy layer (smaller, gentler, faster shimmer dots & tiny hearts)
  { id: 29, kind: 'dot', left: '5%', size: 4, duration: '12s', delay: '-6s', sway: '10px', opacity: 0.72, color: '#E8C4C0' },
  { id: 30, kind: 'sparkle', left: '14%', size: 7, duration: '13s', delay: '-11s', sway: '12px', opacity: 0.55, color: '#D4A39D' },
  { id: 31, kind: 'dot', left: '22%', size: 5, duration: '15s', delay: '-2s', sway: '-11px', opacity: 0.6, color: '#D4A39D' },
  { id: 32, kind: 'heart', left: '29%', size: 8, duration: '14s', delay: '-8s', sway: '13px', opacity: 0.48, color: '#D4A39D' },
  { id: 33, kind: 'dot', left: '36%', size: 4, duration: '11s', delay: '-5s', sway: '-10px', opacity: 0.7, color: '#F6D6D6' },
  { id: 34, kind: 'sparkle', left: '43%', size: 8, duration: '15s', delay: '-14s', sway: '15px', opacity: 0.52, color: '#DEBFBF' },
  { id: 35, kind: 'heart-outline', left: '50%', size: 10, duration: '16s', delay: '-3s', sway: '11px', opacity: 0.42, color: '#D4A39D' },
  { id: 36, kind: 'dot', left: '59%', size: 4, duration: '13s', delay: '-9s', sway: '-12px', opacity: 0.68, color: '#C28E88' },
  { id: 37, kind: 'sparkle', left: '66%', size: 7, duration: '12s', delay: '-1s', sway: '13px', opacity: 0.6, color: '#E8C4C0' },
  { id: 38, kind: 'dot', left: '74%', size: 5, duration: '14s', delay: '-12s', sway: '-9px', opacity: 0.65, color: '#F6D6D6' },
  { id: 39, kind: 'heart', left: '81%', size: 8, duration: '15s', delay: '-4s', sway: '-14px', opacity: 0.46, color: '#E8C4C0' },
  { id: 40, kind: 'dot', left: '88%', size: 4, duration: '11s', delay: '-8s', sway: '11px', opacity: 0.74, color: '#D4A39D' },
  { id: 41, kind: 'sparkle', left: '91%', size: 8, duration: '14s', delay: '-13s', sway: '12px', opacity: 0.54, color: '#DEBFBF' },
  { id: 42, kind: 'heart-outline', left: '95%', size: 10, duration: '18s', delay: '-11s', sway: '-16px', opacity: 0.45, color: '#C28E88' },
];

export function FloatingParticles() {
  return (
    <div
      className="pointer-events-none select-none fixed inset-0 overflow-hidden z-[5]"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => {
        const style = {
          left: p.left,
          top: 0,
          '--p-duration': p.duration,
          '--p-delay': p.delay,
          '--p-sway': p.sway,
          '--p-opacity': p.opacity,
        } as CSSProperties;

        if (p.kind === 'heart') {
          return (
            <svg
              key={p.id}
              width={p.size}
              height={p.size}
              viewBox="0 0 16 16"
              fill="none"
              style={style}
              className="absolute animate-particle-drift"
            >
              <path
                d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
                fill={p.color}
              />
            </svg>
          );
        }

        if (p.kind === 'heart-outline') {
          return (
            <svg
              key={p.id}
              width={p.size}
              height={p.size}
              viewBox="0 0 16 16"
              fill="none"
              style={style}
              className="absolute animate-particle-drift"
            >
              <path
                d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
                stroke={p.color}
                strokeWidth="1.4"
              />
            </svg>
          );
        }

        if (p.kind === 'sparkle') {
          return (
            <svg
              key={p.id}
              width={p.size}
              height={p.size}
              viewBox="0 0 18 18"
              fill="none"
              style={style}
              className="absolute animate-particle-drift"
            >
              <path
                d="M9 1L10.6 6.4L16 8L10.6 9.6L9 15L7.4 9.6L2 8L7.4 6.4L9 1Z"
                fill={p.color}
              />
            </svg>
          );
        }

        return (
          <span
            key={p.id}
            style={{
              ...style,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            className="absolute rounded-full animate-particle-drift"
          />
        );
      })}
    </div>
  );
}
