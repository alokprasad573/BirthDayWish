export const DESIGN_TOKENS = {
  colors: {
    background: "#080810",
    surface: "#10101C",
    surfaceElevated: "#151526",
    gold: "#D6B36A",
    goldMuted: "rgba(214, 179, 106, 0.24)",
    champagne: "#F5E6C8",
    rose: "#C78DAA",
    warmWhite: "#FFF9F0",
    textSecondary: "#C5BEB1",
    textMuted: "#9890A4",
  },
  typography: {
    serifVar: "var(--font-cormorant)",
    sansVar: "var(--font-inter)",
  },
  motion: {
    easeCinematic: [0.22, 1, 0.36, 1] as const,
    sceneDurationSec: 0.65,
    revealStepDelaySec: 0.35,
  },
} as const;
