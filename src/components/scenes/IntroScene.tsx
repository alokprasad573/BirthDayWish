"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface IntroSceneProps {
  content: BirthdayExperienceData["intro"];
  onStart: () => void;
}

export function IntroScene({ content, onStart }: IntroSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.75,
            delay,
            ease: DESIGN_TOKENS.motion.easeCinematic,
          },
        };

  return (
    <section
      aria-labelledby="intro-heading"
      className="mx-auto flex min-h-[72dvh] w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center"
    >
      <motion.p
        {...itemMotion(0.04)}
        className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B36A]"
      >
        {content.eyebrow}
      </motion.p>

      <GoldDivider />

      <h1 id="intro-heading" className="space-y-4">
        <motion.span
          {...itemMotion(0.16)}
          className="font-editorial block text-3xl font-normal leading-tight tracking-wide text-[#F5E6C8] sm:text-5xl"
        >
          {content.firstLine}
        </motion.span>
        <motion.span
          {...itemMotion(0.55)}
          className="font-editorial block text-3xl font-semibold italic leading-tight tracking-wide text-[#FFF9F0] sm:text-5xl"
        >
          {content.secondLine}
        </motion.span>
      </h1>

      <motion.div {...itemMotion(0.88)} className="mt-10">
        <CinematicButton onClick={onStart}>
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{content.ctaLabel}</span>
        </CinematicButton>
      </motion.div>
    </section>
  );
}
