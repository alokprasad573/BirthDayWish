import type { BirthdayExperienceData } from "@/types/birthday";

export const BIRTHDAY_CONTENT: BirthdayExperienceData = {
  recipient: {
    fullName: "Ashi Singh",
    addressedAs: "Ashi Didi",
    birthdayDate: "29 November",
    senderLabel: "Your Little Brother",
  },
  scenes: [
    { id: "intro", index: 0, label: "Prologue", eyebrow: "Chapter I" },
    { id: "reveal", index: 1, label: "29 November", eyebrow: "Chapter II" },
    { id: "message", index: 2, label: "Heartfelt Letter", eyebrow: "Chapter III" },
    { id: "bond", index: 3, label: "Sibling Bond", eyebrow: "Chapter IV" },
    { id: "cake", index: 4, label: "Make a Wish", eyebrow: "Chapter V" },
    { id: "surprise", index: 5, label: "Hidden Surprise", eyebrow: "Chapter VI" },
    { id: "final", index: 6, label: "Endless Bond", eyebrow: "Chapter VII" },
  ],
  intro: {
    eyebrow: "A Birthday Tribute · 29 November",
    firstLine: "Some bonds are beyond words...",
    secondLine: "And some blessings are called sisters.",
    ctaLabel: "Open Your Birthday Surprise",
  },
  reveal: {
    dateLabel: "29 NOVEMBER",
    greetingLabel: "HAPPY BIRTHDAY",
    nameLabel: "ASHI DIDI",
    dedicationLine: "For Ashi Singh — with gratitude and warmth from your little brother.",
    ctaLabel: "Read My Letter",
    suppliedPhotoPath: null,
    suppliedPhotoAlt: "Portrait of Ashi Didi",
  },
  message: {
    eyebrow: "From Your Little Brother",
    title: "A Letter for You, Didi",
    paragraphs: [
      "Dear Didi,",
      "I may not always express it, but having you as my elder sister is one of the beautiful blessings of my life.",
      "From our little arguments to our endless conversations, from silly moments to unforgettable memories, every part of our sibling bond holds a special place in my heart.",
      "You are not just my sister. You are someone whose happiness genuinely matters to me.",
      "I hope life gives you countless reasons to smile, the strength to overcome every challenge, the courage to achieve every dream and the happiness you truly deserve.",
      "May your journey always be filled with love, success, good health, peace and beautiful memories.",
      "No matter how much we fight, tease or annoy each other, you will always be my favourite Didi.",
      "Keep smiling, keep shining and always stay the wonderful person you are.",
      "Happy Birthday, Ashi Didi!",
      "With lots of love,\nYour Little Brother.",
    ],
    ctaLabel: "Explore Our Bond",
  },
  bond: {
    eyebrow: "What We Share",
    title: "Four Pillars of Our Sibling Bond",
    subtitle:
      "Growing up together leaves an imprint time never fades — quiet gratitude tucked inside everyday moments.",
    cards: [
      {
        id: "memories",
        title: "Endless Memories",
        description:
          "Years of quiet moments, shared laughter, and an easy understanding that stay warmly woven into life.",
        emblem: "sparkles",
      },
      {
        id: "fights",
        title: "Little Fights",
        description:
          "Playful arguments and endless teasing that somehow always end the exact same way — smiling back on the same team.",
        emblem: "flame",
      },
      {
        id: "family",
        title: "Always Family",
        description:
          "No matter how busy life gets or how fast years move, having you as my elder sister is a steady anchor I never take for granted.",
        emblem: "shield",
      },
      {
        id: "wishes",
        title: "Endless Wishes",
        description:
          "Every quiet prayer from your little brother — for peace in your heart, strength in every step, and joy in every chapter ahead.",
        emblem: "stars",
      },
    ],
    ctaLabel: "Light the Birthday Cake",
  },
  cake: {
    eyebrow: "Celebration",
    title: "Make a Wish, Didi!",
    promptBeforeBlow:
      "Five golden candles are glowing for you. Close your eyes for a quiet moment, make a wish, and blow them out.",
    blowButtonLabel: "Blow Out the Candles",
    micButtonLabel: "Use Microphone to Blow",
    micListeningLabel: "Listening... (Click to stop)",
    micUnavailableLabel: "Microphone unavailable — use the button above anytime.",
    relightButtonLabel: "Light Candles Again",
    wishRevealTitle: "Happy Birthday, Ashi Didi!",
    wishRevealBody:
      "Your wish is sent upward with warmth and celebration. May every dream you carry find its brightest way to you.",
    ctaLabel: "Continue to Final Chapter",
  },
  surprise: {
    eyebrow: "Before We Close",
    lockedTitle: "One More Note Kept Aside for You",
    lockedDescription:
      "There is one quiet, personal note saved behind this seal — open it whenever you are ready.",
    unlockButtonLabel: "One Last Surprise",
    unlockedEyebrow: "From Me to You, Didi",
    paragraphs: [
      "Dear Didi,",
      "I don't say it every day, but I am genuinely lucky to have you as my sister.",
      "Life will keep changing, we will keep growing, and our responsibilities will keep increasing.",
      "But one thing will always remain the same:",
      "You will always be my elder sister, and I will always be your little brother.",
      "Thank you for being a part of my life.",
      "I wish you nothing but happiness, success and endless beautiful moments.",
      "Love you, Didi!",
      "Happy Birthday once again!",
    ],
    ctaLabel: "See Final Wish",
  },
  final: {
    eyebrow: "29 November · Forever Grateful",
    headline: "One Sister. A Million Memories. An Endless Bond.",
    closingWish:
      "Wishing you a year filled with calm mornings, bright milestones, good health, and reasons to smile every single day.",
    signature: "Happy Birthday, Ashi Didi — From Your Little Brother",
    replayLabel: "Replay Celebration",
  },
  audio: {
    trackTitle: "Midnight Music Box",
    localAudioPath: null,
  },
  assetManifest: [
    {
      id: "hero-atmosphere",
      label: "Hero Midnight-Gold Atmosphere",
      localPath: "/images/hero-atmosphere.svg",
      alt: "",
      fallbackMode: "css-atmosphere",
      higgsfieldPrompt:
        "Create a premium cinematic abstract birthday background for a sophisticated family celebration website. Deep midnight-black and indigo atmosphere, subtle champagne-gold particles, delicate volumetric golden light rays, elegant negative space in the center for headline typography, refined filmic lighting, restrained and luxurious, no people, no text, no logos, no watermark, 16:9.",
    },
    {
      id: "birthday-cake-art",
      label: "Midnight-Gold Tiered Birthday Cake",
      localPath: null,
      alt: "Interactive multi-tier midnight-gold birthday cake with glowing candles",
      fallbackMode: "svg-illustration",
      higgsfieldPrompt:
        "Minimalist editorial illustration of an artisan dark-velvet and champagne-gold celebration cake with delicate warm candles, dark midnight background, refined luxury lighting, no text, no watermark.",
    },
    {
      id: "fireworks-background",
      label: "Restrained Champagne Sky Bloom",
      localPath: "/images/fireworks-background.svg",
      alt: "",
      fallbackMode: "css-atmosphere",
      higgsfieldPrompt:
        "Restrained champagne-gold light bloom and distant fine golden sparks against a deep midnight-indigo night sky, serene editorial family celebration mood, generous negative space, no people, no text, 16:9.",
    },
    {
      id: "supplied-portrait",
      label: "Optional Supplied Portrait of Ashi Didi",
      localPath: null,
      alt: "Portrait of Ashi Didi",
      fallbackMode: "monogram-crest",
    },
    {
      id: "ambient-music",
      label: "Optional User-Controlled Background Music",
      localPath: null,
      alt: "Optional ambient birthday music",
      fallbackMode: "web-audio-synth",
    },
  ],
};
