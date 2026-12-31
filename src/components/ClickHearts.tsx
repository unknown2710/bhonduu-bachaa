import { type CSSProperties, useEffect, useRef, useState } from 'react';

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  color: string;
  isSparkle: boolean;
}

const COLORS = ['#D4A39D', '#F6D6D6', '#C28E88'];

export function ClickHearts() {
  const [hearts, setHearts] = useState<BurstHeart[]>([]);
  const nextIdRef = useRef(0);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const idBase = nextIdRef.current;
      nextIdRef.current += 3;

      const created: BurstHeart[] = [0, 1, 2].map((i) => ({
        id: idBase + i,
        x: event.clientX,
        y: event.clientY,
        dx: (i - 1) * (16 + Math.random() * 14),
        dy: 46 + Math.random() * 34,
        rot: (Math.random() - 0.5) * 34,
        size: i === 1 ? 14 : 10,
        color: COLORS[(idBase + i) % COLORS.length],
        isSparkle: i === 2,
      }));

      setHearts((prev) => [...prev.slice(-24), ...created]);

      window.setTimeout(() => {
        const ids = new Set(created.map((c) => c.id));
        setHearts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 920);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  if (hearts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <svg
          key={h.id}
          width={h.size}
          height={h.size}
          viewBox={h.isSparkle ? '0 0 18 18' : '0 0 16 16'}
          fill="none"
          className="fixed animate-tap-heart"
          style={
            {
              left: h.x,
              top: h.y,
              '--th-x': `${h.dx}px`,
              '--th-y': `${h.dy}px`,
              '--th-rot': `${h.rot}deg`,
            } as CSSProperties
          }
        >
          {h.isSparkle ? (
            <path
              d="M9 1L10.6 6.4L16 8L10.6 9.6L9 15L7.4 9.6L2 8L7.4 6.4L9 1Z"
              fill={h.color}
            />
          ) : (
            <path
              d="M8 13.5C8 13.5 2 9.4 2 5.2C2 3.3 3.4 2 5.2 2C6.4 2 7.4 2.6 8 3.6C8.6 2.6 9.6 2 10.8 2C12.6 2 14 3.3 14 5.2C14 9.4 8 13.5 8 13.5Z"
              fill={h.color}
            />
          )}
        </svg>
      ))}
    </div>
  );
}
