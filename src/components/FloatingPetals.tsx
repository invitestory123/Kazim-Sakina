import { useMemo } from "react";
import { motion } from "framer-motion";

type Petal = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
  opacity: number;
  rotate: number;
  background: string;
  boxShadow: string;
};

const PETAL_COLORS = [
  // Delicate blush pink
  "linear-gradient(135deg, rgba(255, 240, 245, 0.95) 0%, rgba(252, 214, 226, 0.9) 60%, rgba(244, 166, 193, 0.85) 100%)",
  // Pearl pure white with soft ivory sheen
  "linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 250, 245, 0.92) 65%, rgba(254, 235, 240, 0.85) 100%)",
  // Soft rose petal pink
  "linear-gradient(135deg, rgba(255, 230, 238, 0.92) 0%, rgba(249, 187, 209, 0.88) 55%, rgba(244, 143, 177, 0.8) 100%)",
  // Pure soft white
  "radial-gradient(circle at 35% 35%, rgba(255, 255, 255, 0.98), rgba(255, 245, 248, 0.9))",
  // White & pink blend
  "linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(253, 226, 236, 0.9) 50%, rgba(248, 180, 204, 0.85) 100%)",
];

const PETAL_SHADOWS = [
  "0 2px 8px rgba(244, 143, 177, 0.22), 0 1px 3px rgba(0, 0, 0, 0.04)",
  "0 2px 7px rgba(255, 255, 255, 0.9), 0 1px 4px rgba(244, 143, 177, 0.15)",
  "0 3px 10px rgba(244, 143, 177, 0.25), 0 1px 3px rgba(0, 0, 0, 0.05)",
];

/** Soft falling rose petals in elegant white and pink mix */
export default function FloatingPetals({ count = 22 }: { count?: number }) {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: (i * 15 + 4) % 100,
        delay: (i % 11) * 0.65,
        duration: 9 + (i % 7) * 1.5,
        size: 7 + (i % 5) * 2.5,
        drift: 20 + (i % 5) * 12,
        opacity: 0.65 + (i % 5) * 0.07,
        rotate: (i % 2 === 0 ? 1 : -1) * (25 + (i % 6) * 15),
        background: PETAL_COLORS[i % PETAL_COLORS.length],
        boxShadow: PETAL_SHADOWS[i % PETAL_SHADOWS.length],
      })),
    [count]
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[8] overflow-hidden"
      aria-hidden
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-[-10%] rounded-[50%_0%_50%_50%]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.35,
            opacity: p.opacity,
            background: p.background,
            boxShadow: p.boxShadow,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
            // CSS vars consumed by keyframes
            ["--drift" as string]: `${p.drift}px`,
            ["--spin" as string]: `${p.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}

/** Cursor-following soft light orb in the hero */
export function CursorGlow({
  x,
  y,
}: {
  x: number;
  y: number;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute z-[6] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      aria-hidden
      animate={{
        left: `${50 + x * 28}%`,
        top: `${42 + y * 22}%`,
      }}
      transition={{ type: "spring", stiffness: 60, damping: 18, mass: 0.6 }}
      style={{
        background:
          "radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,248,236,0.12) 45%, transparent 70%)",
      }}
    />
  );
}
