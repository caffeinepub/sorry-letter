import { motion } from "motion/react";
import { DotBackground } from "./components/DotBackground";

interface SorryItem {
  id: number;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontStyle: string;
  fontWeight: string;
  fontFamily: string;
  rotate: number;
  delay: number;
  floatDuration: number;
  floatAmount: number;
  scale: number;
}

const COLORS = [
  "#E05A8A",
  "#B94FCE",
  "#F5A623",
  "#3ABFBF",
  "#E8739C",
  "#9B59B6",
  "#F06292",
  "#26C6DA",
  "#FFC107",
  "#AB47BC",
  "#EC407A",
  "#42A5F5",
  "#66BB6A",
  "#FF7043",
  "#7E57C2",
  "#D81B60",
];

const FONTS = [
  {
    family: "'Playfair Display', Georgia, serif",
    style: "italic",
    weight: "700",
  },
  {
    family: "'Playfair Display', Georgia, serif",
    style: "normal",
    weight: "400",
  },
  { family: "'Crimson Text', Georgia, serif", style: "italic", weight: "600" },
  {
    family: "'Playfair Display', Georgia, serif",
    style: "italic",
    weight: "400",
  },
  { family: "system-ui, sans-serif", style: "normal", weight: "900" },
  { family: "system-ui, sans-serif", style: "normal", weight: "300" },
  { family: "Georgia, serif", style: "italic", weight: "700" },
  { family: "'Crimson Text', Georgia, serif", style: "normal", weight: "400" },
  { family: "system-ui, sans-serif", style: "italic", weight: "700" },
];

function seeded(seed: number): number {
  const x = Math.sin(seed + 42) * 10000;
  return x - Math.floor(x);
}

const SORRY_COUNT = 32;

const sorries: SorryItem[] = Array.from({ length: SORRY_COUNT }, (_, i) => {
  const r = (offset: number) => seeded(i * 13 + offset);
  const font = FONTS[Math.floor(r(0) * FONTS.length)];
  return {
    id: i,
    x: 2 + r(1) * 92,
    y: 2 + r(2) * 92,
    fontSize: 24 + r(3) * 80,
    color: COLORS[Math.floor(r(4) * COLORS.length)],
    fontFamily: font.family,
    fontStyle: font.style,
    fontWeight: font.weight,
    rotate: (r(5) - 0.5) * 38,
    delay: r(6) * 2.0,
    floatDuration: 2.4 + r(7) * 3.5,
    floatAmount: 4 + r(8) * 14,
    scale: 0.88 + r(9) * 0.38,
  };
});

function SorryWord({ item }: { item: SorryItem }) {
  const popVariants = {
    hidden: { opacity: 0, scale: 0, rotate: item.rotate - 20 },
    visible: {
      opacity: 1,
      scale: item.scale,
      rotate: item.rotate,
      transition: {
        delay: item.delay,
        duration: 0.55,
        type: "spring" as const,
        stiffness: 420,
        damping: 14,
      },
    },
  };

  return (
    <motion.div
      variants={popVariants}
      initial="hidden"
      animate="visible"
      style={{
        position: "absolute",
        left: `${item.x}%`,
        top: `${item.y}%`,
        transform: "translate(-50%, -50%)",
        transformOrigin: "center",
        fontSize: `${item.fontSize}px`,
        fontFamily: item.fontFamily,
        fontStyle: item.fontStyle,
        fontWeight: item.fontWeight,
        color: item.color,
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        whiteSpace: "nowrap",
        textShadow: `0 2px 16px ${item.color}55, 0 1px 4px rgba(0,0,0,0.08)`,
      }}
    >
      <motion.span
        animate={{
          y: [0, -item.floatAmount, 0],
          rotate: [item.rotate, item.rotate + 3, item.rotate - 3, item.rotate],
        }}
        transition={{
          delay: item.delay + 0.55,
          duration: item.floatDuration,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          ease: "easeInOut",
        }}
        style={{ display: "inline-block" }}
      >
        Sorry
      </motion.span>
    </motion.div>
  );
}

export default function App() {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #FFF8FB 0%, #FFFDF5 30%, #F5FAFF 60%, #FBF5FF 100%)",
      }}
    >
      <DotBackground />

      <div
        aria-label="Sorry page"
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100vh",
          zIndex: 1,
        }}
      >
        {sorries.map((item) => (
          <SorryWord key={item.id} item={item} />
        ))}
      </div>

      <footer
        style={{
          position: "fixed",
          bottom: "12px",
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <p
          style={{
            fontFamily: "'Crimson Text', Georgia, serif",
            fontSize: "0.8rem",
            color: "#C8B6A8",
          }}
        >
          © {new Date().getFullYear()}. Built with{" "}
          <span style={{ color: "#E7B6C5" }}>♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#B06A7A", pointerEvents: "all" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
