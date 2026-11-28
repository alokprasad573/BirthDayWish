"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface BirthdayCakeSvgProps {
  candlesLit: boolean;
}

const CANDLE_X_POSITIONS = [118, 148, 180, 212, 242] as const;

export function BirthdayCakeSvg({ candlesLit }: BirthdayCakeSvgProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[340px] select-none">
      {/* Soft ambient illumination above the cake when lit */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-5 h-32 w-56 -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-700 ${
          candlesLit ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle, rgba(245, 230, 200, 0.28) 0%, rgba(214, 179, 106, 0.14) 55%, transparent 78%)",
        }}
      />

      <svg
        viewBox="0 0 360 270"
        role="img"
        aria-label={
          candlesLit
            ? "Midnight-gold tiered birthday cake with five glowing candles"
            : "Midnight-gold tiered birthday cake with extinguished candles"
        }
        className="relative z-10 h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
      >
        <defs>
          <linearGradient id="cakePlateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6E572A" />
            <stop offset="50%" stopColor="#E6C987" />
            <stop offset="100%" stopColor="#6E572A" />
          </linearGradient>
          <linearGradient id="tierBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1D1C31" />
            <stop offset="100%" stopColor="#10101C" />
          </linearGradient>
          <linearGradient id="tierTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#26243D" />
            <stop offset="100%" stopColor="#151526" />
          </linearGradient>
          <linearGradient id="icingGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C49C4D" />
            <stop offset="50%" stopColor="#F5E6C8" />
            <stop offset="100%" stopColor="#C49C4D" />
          </linearGradient>
          <radialGradient id="flameGlow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFF9F0" />
            <stop offset="45%" stopColor="#F7D27A" />
            <stop offset="100%" stopColor="#D68C45" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Pedestal stand */}
        <ellipse cx="180" cy="240" rx="122" ry="11" fill="#0B0B14" opacity="0.85" />
        <path d="M158 224 L202 224 L212 238 L148 238 Z" fill="url(#cakePlateGrad)" opacity="0.9" />
        <ellipse cx="180" cy="222" rx="118" ry="12" fill="url(#cakePlateGrad)" />
        <ellipse cx="180" cy="220" rx="110" ry="9" fill="#171626" />

        {/* Bottom tier */}
        <rect
          x="76"
          y="156"
          width="208"
          height="62"
          rx="12"
          fill="url(#tierBaseGrad)"
          stroke="#D6B36A"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M78 164 Q104 176 130 164 Q156 176 180 164 Q204 176 230 164 Q256 176 282 164"
          fill="none"
          stroke="url(#icingGold)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Decorative pearl dots */}
        <g fill="#F5E6C8" opacity="0.8">
          <circle cx="104" cy="192" r="2.2" />
          <circle cx="142" cy="192" r="2.2" />
          <circle cx="180" cy="192" r="2.6" fill="#D6B36A" />
          <circle cx="218" cy="192" r="2.2" />
          <circle cx="256" cy="192" r="2.2" />
        </g>

        {/* Top tier */}
        <rect
          x="100"
          y="104"
          width="160"
          height="54"
          rx="11"
          fill="url(#tierTopGrad)"
          stroke="#D6B36A"
          strokeOpacity="0.52"
          strokeWidth="1.2"
        />
        <path
          d="M102 112 Q128 124 154 112 Q180 124 206 112 Q232 124 258 112"
          fill="none"
          stroke="url(#icingGold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Rose accent ribbon */}
        <line
          x1="101"
          y1="149"
          x2="259"
          y2="149"
          stroke="#C78DAA"
          strokeOpacity="0.55"
          strokeWidth="2.2"
        />

        {/* Candles and flames */}
        {CANDLE_X_POSITIONS.map((x, idx) => (
          <g key={x}>
            <rect
              x={x - 3.5}
              y="62"
              width="7"
              height="42"
              rx="3"
              fill={idx % 2 === 0 ? "#F5E6C8" : "#E3C37D"}
              stroke="#D6B36A"
              strokeWidth="0.7"
            />
            {/* Wick */}
            <line
              x1={x}
              y1="56"
              x2={x}
              y2="62"
              stroke="#B5A48B"
              strokeWidth="1.3"
              strokeLinecap="round"
            />

            {candlesLit ? (
              <g className={prefersReducedMotion ? "" : "candle-flame-flicker"}>
                <circle cx={x} cy="45" r="14" fill="url(#flameGlow)" opacity="0.78" />
                <path
                  d={`M${x} 31 C${x + 5.5} 40 ${x + 5} 52 ${x} 55 C${x - 5} 52 ${x - 5.5} 40 ${x} 31 Z`}
                  fill="#F7CF76"
                />
                <path
                  d={`M${x} 38 C${x + 2.8} 43 ${x + 2.5} 50 ${x} 52 C${x - 2.5} 50 ${x - 2.8} 43 ${x} 38 Z`}
                  fill="#FFF9F0"
                />
              </g>
            ) : (
              <motion.path
                initial={{ opacity: 0.55, y: 2 }}
                animate={prefersReducedMotion ? { opacity: 0 } : { opacity: [0.55, 0.28, 0], y: -16 }}
                transition={{ duration: 1.4, delay: idx * 0.06, ease: "easeOut" }}
                d={`M${x} 54 Q${x - 4} 44 ${x + 3} 34 Q${x + 6} 26 ${x} 18`}
                fill="none"
                stroke="#C5BEB1"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
