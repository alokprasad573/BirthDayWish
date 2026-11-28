"use client";

import { motion } from "framer-motion";
import { ArrowRight, LockKeyholeOpen, Sparkles } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface SurpriseSceneProps {
  content: BirthdayExperienceData["surprise"];
  revealed: boolean;
  onReveal: () => void;
  onContinue: () => void;
}

export function SurpriseScene({
  content,
  revealed,
  onReveal,
  onContinue,
}: SurpriseSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (!revealed) {
    return (
      <section
        aria-labelledby="surprise-locked-heading"
        className="mx-auto flex min-h-[70dvh] w-full max-w-xl flex-col items-center justify-center px-4 py-8 text-center"
      >
        <div className="gold-card-surface w-full rounded-2xl px-6 py-10 sm:px-10 sm:py-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B36A]/45 bg-[#080810]/85">
            <Sparkles className="h-6 w-6 text-[#D6B36A]" aria-hidden="true" />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B36A]">
            {content.eyebrow}
          </p>
          <h1
            id="surprise-locked-heading"
            className="font-editorial mt-3 text-3xl font-semibold tracking-wide text-[#FFF9F0] sm:text-4xl"
          >
            {content.lockedTitle}
          </h1>
          <GoldDivider compact />
          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#C5BEB1] sm:text-base">
            {content.lockedDescription}
          </p>

          <div className="mt-8">
            <CinematicButton onClick={onReveal}>
              <LockKeyholeOpen className="h-4 w-4" aria-hidden="true" />
              <span>{content.unlockButtonLabel}</span>
            </CinematicButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="surprise-unlocked-heading"
      className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12"
    >
      <div className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#C78DAA]">
          {content.unlockedEyebrow}
        </p>
        <h1
          id="surprise-unlocked-heading"
          className="font-editorial mt-3 text-3xl font-semibold tracking-wide text-[#FFF9F0] sm:text-5xl"
        >
          {content.unlockButtonLabel}
        </h1>
        <GoldDivider compact />
      </div>

      <motion.article
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.7,
          ease: DESIGN_TOKENS.motion.easeCinematic,
        }}
        className="gold-card-surface rounded-2xl px-6 py-8 sm:px-10 sm:py-11"
      >
        <div className="space-y-4 text-[15px] leading-[1.82] text-[#FFF9F0]/90 sm:text-base">
          {content.paragraphs.map((paragraph, idx) => {
            const isSalutation = idx === 0;
            const isEmphasis =
              idx === 4 || idx >= content.paragraphs.length - 2;

            return (
              <p
                key={idx}
                className={
                  isSalutation
                    ? "font-editorial text-2xl font-semibold text-[#D6B36A]"
                    : isEmphasis
                      ? "font-editorial text-xl font-medium text-[#F5E6C8]"
                      : ""
                }
              >
                {paragraph}
              </p>
            );
          })}
        </div>
      </motion.article>

      <div className="mt-9 flex justify-center">
        <CinematicButton onClick={onContinue}>
          <span>{content.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </CinematicButton>
      </div>
    </section>
  );
}
