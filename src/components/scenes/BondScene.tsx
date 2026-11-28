"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, Home, Sparkles, Star } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { BirthdayExperienceData, BondCardItem } from "@/types/birthday";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import { GoldDivider } from "@/components/atmosphere/GoldDivider";
import { CinematicButton } from "@/components/chrome/CinematicButton";

interface BondSceneProps {
  content: BirthdayExperienceData["bond"];
  onContinue: () => void;
}

function CardEmblem({ emblem }: { emblem: BondCardItem["emblem"] }) {
  const iconClass = "h-5 w-5 text-[#D6B36A]";
  switch (emblem) {
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "flame":
      return <Flame className={iconClass} aria-hidden="true" />;
    case "shield":
      return <Home className={iconClass} aria-hidden="true" />;
    case "stars":
      return <Star className={iconClass} aria-hidden="true" />;
  }
}

export function BondScene({ content, onContinue }: BondSceneProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="bond-heading"
      className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-12"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#D6B36A]">
          {content.eyebrow}
        </p>
        <h1
          id="bond-heading"
          className="font-editorial mt-3 text-3xl font-semibold tracking-wide text-[#FFF9F0] sm:text-5xl"
        >
          {content.title}
        </h1>
        <GoldDivider compact />
        <p className="text-sm leading-relaxed text-[#C5BEB1] sm:text-base">
          {content.subtitle}
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {content.cards.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : 0.1 + idx * 0.1,
              ease: DESIGN_TOKENS.motion.easeCinematic,
            }}
            className="gold-card-surface group rounded-2xl p-6 transition-colors duration-300 hover:border-[#D6B36A]/55 sm:p-7"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D6B36A]/35 bg-[#080810]/75">
              <CardEmblem emblem={card.emblem} />
            </div>
            <h2 className="font-editorial text-2xl font-semibold tracking-wide text-[#F5E6C8]">
              {card.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#C5BEB1] sm:text-[15px]">
              {card.description}
            </p>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <CinematicButton onClick={onContinue}>
          <span>{content.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </CinematicButton>
      </div>
    </section>
  );
}
