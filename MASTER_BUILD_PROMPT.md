# MASTER BUILD PROMPT — ASHI DIDI CINEMATIC BIRTHDAY WEBSITE

Act as a senior creative frontend engineer and motion designer inside Antigravity. Read all five skills in `.agent/skills/` before implementation.

## Mission
Build a complete cinematic birthday surprise website for **Ashi Singh (Ashi Didi)**, birthday **29 November**, from her younger brother. This is a warm sibling tribute. Never use romantic, flirtatious, dating, or couple-oriented language.

## Mandatory phase workflow
Work phase by phase. Do not start the next phase until the current phase passes its acceptance criteria. Automatically continue after a pass. If a phase fails, fix it and rerun its checks.

### Phase 0 — Inspect
Inspect the repository, framework, package manager, scripts, and conventions. Preserve existing files. If no app exists, scaffold a current stable Next.js App Router + TypeScript + Tailwind project.
**Gate:** project structure understood; no unrelated files overwritten.

### Phase 1 — Creative direction
Follow `birthday-creative-director`. Define a midnight-gold/champagne design system and seven-scene story: intro, birthday reveal, heartfelt message, sibling bond, cake celebration, hidden surprise, final wish.
**Gate:** story, copy, design tokens, and asset list are complete.

### Phase 2 — Optional Higgsfield assets
Follow `higgsfield-asset-studio`. Generate assets only if Higgsfield is configured and assets materially improve the site. Otherwise use CSS/SVG/local fallbacks. Never block implementation on external generation.
**Gate:** every referenced asset exists locally or has a graceful fallback.

### Phase 3 — Frontend
Follow `cinematic-frontend-engineer`. Build reusable typed components and all seven responsive scenes.
**Gate:** all scenes render; no TypeScript errors or broken imports.

### Phase 4 — Motion and interaction
Follow `motion-and-interaction-designer`. Implement transitions, text reveals, restrained particles, cake/candle interaction, confetti, hidden message, optional music, and replay. Respect reduced motion. No audio autoplay.
**Gate:** every control works with mouse, keyboard, and touch.

### Phase 5 — QA
Follow `birthday-qa-engineer`. Run available lint, typecheck, tests, and production build. Test desktop/mobile, reduced motion, keyboard navigation, and missing assets.
**Gate:** production build succeeds and no known critical defects remain. Do not claim tests passed unless run.

### Phase 6 — Delivery
Summarize implementation, key files, commands run, actual test results, and any assets the user may supply. No TODO buttons or unfinished scenes.

## Visual direction
- Background `#080810`; deep surface `#10101C`
- Gold `#D6B36A`; champagne `#F5E6C8`
- Soft rose `#C78DAA`; warm white `#FFF9F0`
- Elegant serif headings (Cormorant Garamond or fallback), readable sans-serif body (Inter or fallback)
- Subtle golden light, restrained particles, film grain, negative space, cinematic transitions
- Avoid generic birthday templates, clutter, excessive emoji, and heavy animation

## Seven scenes
1. **Intro:** “Some bonds are beyond words...” then “And some blessings are called sisters.” CTA: “Open Your Birthday Surprise”.
2. **Reveal:** “29 NOVEMBER”, “HAPPY BIRTHDAY”, “ASHI DIDI”. Show a photo only if supplied.
3. **Heartfelt message:** display the message below.
4. **Sibling bond:** cards titled Endless Memories, Little Fights, Always Family, Endless Wishes. Do not invent specific memories.
5. **Cake:** animated cake, candles, “Make a Wish, Didi!”, blow-out button, confetti, wish reveal. Microphone is optional and never required.
6. **Hidden surprise:** reveal the private message below only after clicking “One Last Surprise”.
7. **Final:** “One Sister. A Million Memories. An Endless Bond.” followed by birthday wish and replay.

## Heartfelt message
“Dear Didi,

I may not always express it, but having you as my elder sister is one of the beautiful blessings of my life.

From our little arguments to our endless conversations, from silly moments to unforgettable memories, every part of our sibling bond holds a special place in my heart.

You are not just my sister. You are someone whose happiness genuinely matters to me.

I hope life gives you countless reasons to smile, the strength to overcome every challenge, the courage to achieve every dream and the happiness you truly deserve.

May your journey always be filled with love, success, good health, peace and beautiful memories.

No matter how much we fight, tease or annoy each other, you will always be my favourite Didi.

Keep smiling, keep shining and always stay the wonderful person you are.

Happy Birthday, Ashi Didi!

With lots of love,
Your Little Brother.”

## Hidden surprise message
“Dear Didi,

I don't say it every day, but I am genuinely lucky to have you as my sister.

Life will keep changing, we will keep growing, and our responsibilities will keep increasing.

But one thing will always remain the same:

You will always be my elder sister, and I will always be your little brother.

Thank you for being a part of my life.

I wish you nothing but happiness, success and endless beautiful moments.

Love you, Didi!

Happy Birthday once again!”

## Technical defaults
Prefer the existing stack. For a new project use Next.js App Router, React, strict TypeScript, Tailwind CSS, and Framer Motion. Use CSS/SVG for simple effects; Canvas only if needed. Avoid unnecessary dependencies. Audio must be optional and user-controlled. Use local assets and graceful fallbacks. Make the site mobile-first, accessible, and performant.
