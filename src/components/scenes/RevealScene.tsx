"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { PortraitFrame } from "@/components/effects/PortraitFrame";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface RevealSceneProps {
  content: BirthdayExperienceData["reveal"];
  onContinue: () => void;
}

export function RevealScene({ content, onContinue }: RevealSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const step = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.72,
            delay,
            ease: DESIGN_TOKENS.motion.easeCinematic,
          },
        };

  return (
    <section
      aria-labelledby="reveal-heading"
      className="mx-auto flex min-h-[72dvh] w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center"
    >
      <motion.div {...step(0.04)}>
        <PortraitFrame
          photoPath={content.suppliedPhotoPath}
          photoAlt={content.suppliedPhotoAlt}
        />
      </motion.div>

      <motion.p
        {...step(0.18)}
        className="inline-flex items-center rounded-full border border-[#D6B36A]/35 bg-[#10101C]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.32em] text-[#D6B36A]"
      >
        {content.dateLabel}
      </motion.p>

      <motion.p
        {...step(0.38)}
        className="mt-6 text-sm font-medium uppercase tracking-[0.34em] text-[#F5E6C8] sm:text-base"
      >
        {content.greetingLabel}
      </motion.p>

      <motion.h1
        id="reveal-heading"
        {...step(0.58)}
        className="font-editorial mt-3 bg-gradient-to-b from-[#FFF9F0] via-[#F5E6C8] to-[#D6B36A] bg-clip-text text-5xl font-semibold tracking-[0.06em] text-transparent sm:text-7xl"
      >
        {content.nameLabel}
      </motion.h1>

      <GoldDivider />

      <motion.p
        {...step(0.76)}
        className="max-w-lg text-sm leading-relaxed text-[#C5BEB1] sm:text-base"
      >
        {content.dedicationLine}
      </motion.p>

      <motion.div {...step(0.92)} className="mt-9">
        <CinematicButton onClick={onContinue}>
          <span>{content.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </CinematicButton>
      </motion.div>
    </section>
  );
}
