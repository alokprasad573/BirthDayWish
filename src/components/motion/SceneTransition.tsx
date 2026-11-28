"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { DESIGN_TOKENS } from "@/lib/design-tokens";
import type { SceneId } from "@/types/birthday";

interface SceneTransitionProps {
  sceneKey: SceneId;
  children: ReactNode;
}

export function SceneTransition({ sceneKey, children }: SceneTransitionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div key={sceneKey} className="w-full">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      key={sceneKey}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: DESIGN_TOKENS.motion.easeCinematic,
      }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
