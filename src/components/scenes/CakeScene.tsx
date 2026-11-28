"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mic, MicOff, RotateCcw, Wind } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { useMicrophoneBlow } from "@/hooks/useMicrophoneBlow";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { BirthdayCakeSvg } from "@/components/effects/BirthdayCakeSvg";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface CakeSceneProps {
  content: BirthdayExperienceData["cake"];
  candlesLit: boolean;
  onBlowOutCandles: () => void;
  onRelightCandles: () => void;
  onContinue: () => void;
}

export function CakeScene({
  content,
  candlesLit,
  onBlowOutCandles,
  onRelightCandles,
  onContinue,
}: CakeSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { micState, startListening, stopListening } = useMicrophoneBlow({
    onBlowDetected: onBlowOutCandles,
  });

  const handleBlowButton = () => {
    stopListening();
    onBlowOutCandles();
  };

  const handleMicToggle = () => {
    if (micState === "listening") {
      stopListening();
    } else {
      void startListening();
    }
  };

  return (
    <section
      aria-labelledby="cake-heading"
      className="mx-auto flex min-h-[72dvh] w-full max-w-2xl flex-col items-center justify-center px-4 py-8 text-center"
    >
      <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B36A]">
        {content.eyebrow}
      </p>
      <h1
        id="cake-heading"
        className="font-editorial mt-3 text-4xl font-semibold tracking-wide text-[#FFF9F0] sm:text-5xl"
      >
        {content.title}
      </h1>
      <GoldDivider compact />

      <div className="my-4 w-full">
        <BirthdayCakeSvg candlesLit={candlesLit} />
      </div>

      {candlesLit ? (
        <div className="mt-4 flex flex-col items-center gap-4">
          <p className="max-w-md text-sm leading-relaxed text-[#C5BEB1] sm:text-base">
            {content.promptBeforeBlow}
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <CinematicButton onClick={handleBlowButton}>
              <Wind className="h-4 w-4" aria-hidden="true" />
              <span>{content.blowButtonLabel}</span>
            </CinematicButton>

            <CinematicButton
              variant="secondary"
              onClick={handleMicToggle}
              aria-pressed={micState === "listening"}
            >
              {micState === "listening" ? (
                <MicOff className="h-4 w-4 text-[#C78DAA]" aria-hidden="true" />
              ) : (
                <Mic className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
              )}
              <span>
                {micState === "listening"
                  ? content.micListeningLabel
                  : content.micButtonLabel}
              </span>
            </CinematicButton>
          </div>

          {micState === "unavailable" && (
            <p role="status" className="text-xs text-[#C78DAA]">
              {content.micUnavailableLabel}
            </p>
          )}
        </div>
      ) : (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            ease: DESIGN_TOKENS.motion.easeCinematic,
          }}
          className="gold-card-surface mt-4 w-full max-w-lg rounded-2xl px-6 py-6 sm:px-8"
        >
          <h2 className="font-editorial text-2xl font-semibold text-[#F5E6C8] sm:text-3xl">
            {content.wishRevealTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#FFF9F0]/90 sm:text-base">
            {content.wishRevealBody}
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CinematicButton onClick={onContinue}>
              <span>{content.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CinematicButton>
            <CinematicButton variant="secondary" onClick={onRelightCandles}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{content.relightButtonLabel}</span>
            </CinematicButton>
          </div>
        </motion.div>
      )}
    </section>
  );
}
