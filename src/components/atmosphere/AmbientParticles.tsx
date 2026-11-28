"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ParticleSpec {
  id: number;
  leftPct: number;
  topPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftX: number;
  maxOpacity: number;
  desktopOnly: boolean;
  tone: "gold" | "champagne" | "rose";
}

const PARTICLES: ParticleSpec[] = Array.from({ length: 24 }, (_, index) => {
  const seedA = ((index * 37 + 13) % 97) / 97;
  const seedB = ((index * 53 + 29) % 89) / 89;
  const seedC = ((index * 19 + 7) % 41) / 41;
  const tones: ParticleSpec["tone"][] = ["gold", "champagne", "rose"];

  return {
    id: index,
    leftPct: Math.round(4 + seedA * 92),
    topPct: Math.round(6 + seedB * 88),
    sizePx: index % 4 === 0 ? 3 : 2,
    durationSec: 7 + Math.round(seedC * 6),
    delaySec: Number((seedA * 4).toFixed(2)),
    driftX: index % 2 === 0 ? 8 : -8,
    maxOpacity: 0.25 + seedC * 0.35,
    desktopOnly: index >= 12,
    tone: tones[index % 3] ?? "gold",
  };
});

const TONE_CLASS: Record<ParticleSpec["tone"], string> = {
  gold: "bg-[#D6B36A]",
  champagne: "bg-[#F5E6C8]",
  rose: "bg-[#C78DAA]",
};

export function AmbientParticles() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {PARTICLES.map((particle) => {
        const visibilityClass = particle.desktopOnly ? "hidden md:block" : "block";

        if (prefersReducedMotion) {
          return (
            <span
              key={particle.id}
              style={{
                left: `${particle.leftPct}%`,
                top: `${particle.topPct}%`,
                width: `${particle.sizePx}px`,
                height: `${particle.sizePx}px`,
                opacity: particle.maxOpacity * 0.65,
              }}
              className={`absolute rounded-full ${TONE_CLASS[particle.tone]} ${visibilityClass}`}
            />
          );
        }

        return (
          <motion.span
            key={particle.id}
            style={{
              left: `${particle.leftPct}%`,
              top: `${particle.topPct}%`,
              width: `${particle.sizePx}px`,
              height: `${particle.sizePx}px`,
            }}
            initial={{ opacity: 0.12, y: 0, x: 0 }}
            animate={{
              opacity: [0.12, particle.maxOpacity, 0.14],
              y: [0, -18, 0],
              x: [0, particle.driftX, 0],
            }}
            transition={{
              duration: particle.durationSec,
              delay: particle.delaySec,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute rounded-full will-change-transform ${TONE_CLASS[particle.tone]} ${visibilityClass}`}
          />
        );
      })}
    </div>
  );
}
