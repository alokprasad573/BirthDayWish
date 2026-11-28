"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface MessageSceneProps {
  content: BirthdayExperienceData["message"];
  onContinue: () => void;
}

export function MessageScene({ content, onContinue }: MessageSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="message-heading"
      className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12"
    >
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B36A]">
          {content.eyebrow}
        </p>
        <h1
          id="message-heading"
          className="font-editorial mt-3 text-3xl font-semibold tracking-wide text-[#FFF9F0] sm:text-5xl"
        >
          {content.title}
        </h1>
        <GoldDivider compact />
      </div>

      <article className="gold-card-surface relative rounded-2xl px-6 py-8 sm:px-10 sm:py-11">
        <div className="space-y-5 text-[15px] leading-[1.82] text-[#F5E6C8]/95 sm:text-base">
          {content.paragraphs.map((paragraph, idx) => {
            const isSalutation = idx === 0;
            const isSignoff = idx >= content.paragraphs.length - 2;

            return (
              <motion.p
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.08, 0.7),
                  ease: DESIGN_TOKENS.motion.easeCinematic,
                }}
                className={`whitespace-pre-line ${
                  isSalutation
                    ? "font-editorial text-2xl font-semibold text-[#D6B36A]"
                    : isSignoff
                      ? "font-editorial text-xl font-medium text-[#F5E6C8]"
                      : "text-[#FFF9F0]/90"
                }`}
              >
                {paragraph}
              </motion.p>
            );
          })}
        </div>
      </article>

      <div className="mt-9 flex justify-center">
        <CinematicButton onClick={onContinue}>
          <span>{content.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </CinematicButton>
      </div>
    </section>
  );
}
