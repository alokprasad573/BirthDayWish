"use client";

import Image from "next/image";
import { useState } from "react";
import type { SceneId } from "@/types/birthday";

interface AtmosphericBackdropProps {
  activeScene: SceneId;
}

export function AtmosphericBackdrop({ activeScene }: AtmosphericBackdropProps) {
  const [heroFailed, setHeroFailed] = useState(false);
  const [fireworksFailed, setFireworksFailed] = useState(false);

  const showFireworks = activeScene === "cake" || activeScene === "final";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Base midnight-indigo CSS gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 24%, rgba(30, 27, 54, 0.78) 0%, rgba(16, 16, 28, 0.72) 48%, #080810 100%)",
        }}
      />

      {/* Local SVG hero atmosphere with graceful fallback */}
      {!heroFailed && (
        <Image
          src="/images/hero-atmosphere.svg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          onError={() => setHeroFailed(true)}
          className="object-cover opacity-85"
        />
      )}

      {/* Celebratory fireworks atmosphere on cake and final scenes */}
      {showFireworks && !fireworksFailed && (
        <Image
          src="/images/fireworks-background.svg"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          onError={() => setFireworksFailed(true)}
          className="object-cover opacity-75 transition-opacity duration-700"
        />
      )}

      {/* Subtle warm radial champagne halo behind focal content */}
      <div
        className="absolute left-1/2 top-[22%] h-[420px] w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214, 179, 106, 0.11) 0%, rgba(199, 141, 170, 0.04) 55%, transparent 75%)",
        }}
      />

      {/* Subtle film grain overlay */}
      <div className="film-grain absolute inset-0 opacity-[0.04]" />
    </div>
  );
}
