import { useMemo } from "react";

interface Dot {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  animClass: string;
  duration: number;
  delay: number;
}

const DOT_COLORS = [
  "#E7B6C5", // pink
  "#E9D59A", // yellow
  "#BFDCCF", // mint
  "#BFD0E6", // blue
  "#D3BFE6", // lavender
  "#F3C5D0", // pink blush
  "#F5D97A", // bright yellow
  "#9B85B8", // deep lavender
];

const ANIM_CLASSES = ["dot-pulse", "dot-float", "dot-twinkle"];

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export function DotBackground() {
  const dots = useMemo<Dot[]>(() => {
    const count = 180;
    return Array.from({ length: count }, (_, i) => {
      const r1 = seededRandom(i * 7);
      const r2 = seededRandom(i * 7 + 1);
      const r3 = seededRandom(i * 7 + 2);
      const r4 = seededRandom(i * 7 + 3);
      const r5 = seededRandom(i * 7 + 4);
      const r6 = seededRandom(i * 7 + 5);

      return {
        id: i,
        x: r1 * 100,
        y: r2 * 100,
        size: 3 + r3 * 5, // 3–8px
        color: DOT_COLORS[Math.floor(r4 * DOT_COLORS.length)],
        animClass: ANIM_CLASSES[Math.floor(r5 * ANIM_CLASSES.length)],
        duration: 2.5 + r6 * 4, // 2.5–6.5s
        delay: seededRandom(i * 7 + 6) * 3, // 0–3s
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {dots.map((dot) => (
        <div
          key={dot.id}
          className={dot.animClass}
          style={{
            position: "absolute",
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            borderRadius: "50%",
            backgroundColor: dot.color,
            animationDuration: `${dot.duration}s`,
            animationDelay: `${dot.delay}s`,
            opacity: 0.55,
          }}
        />
      ))}
    </div>
  );
}
