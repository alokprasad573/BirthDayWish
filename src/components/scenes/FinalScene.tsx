"use client";

import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface FinalSceneProps {
  content: BirthdayExperienceData["final"];
  onReplay: () => void;
}

export function FinalScene({ content, onReplay }: FinalSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="final-heading"
      className="mx-auto flex min-h-[72dvh] w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.75,
          ease: DESIGN_TOKENS.motion.easeCinematic,
        }}
        className="flex flex-col items-center"
      >
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B36A]">
          {content.eyebrow}
        </p>

        <h1
          id="final-heading"
          className="font-editorial mt-5 text-4xl font-semibold leading-tight tracking-wide text-[#FFF9F0] sm:text-6xl"
        >
          {content.headline}
        </h1>

        <GoldDivider />

        <p className="max-w-xl text-base leading-relaxed text-[#F5E6C8]/90 sm:text-lg">
          {content.closingWish}
        </p>

        <p className="font-editorial mt-6 text-xl italic text-[#D6B36A] sm:text-2xl">
          {content.signature}
        </p>

        <div className="mt-10">
          <CinematicButton variant="secondary" onClick={onReplay}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{content.replayLabel}</span>
          </CinematicButton>
        </div>
      </motion.div>
    </section>
  );
}
