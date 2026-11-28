"use client";

import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { BIRTHDAY_CONTENT } from "@/data/birthday-content";
import { AmbientMusicEngine, type AmbientAudioStatus } from "@/lib/ambient-audio";
import type { BirthdayExperienceData } from "@/types/birthday";
import { AmbientParticles } from "@/components/atmosphere/AmbientParticles";
import { AtmosphericBackdrop } from "@/components/atmosphere/AtmosphericBackdrop";
import { SceneChrome } from "@/components/chrome/SceneChrome";
import { ConfettiBurst } from "@/components/effects/ConfettiBurst";
import { SceneTransition } from "@/components/motion/SceneTransition";
import { BondScene } from "@/components/scenes/BondScene";
import { CakeScene } from "@/components/scenes/CakeScene";
import { FinalScene } from "@/components/scenes/FinalScene";
import { IntroScene } from "@/components/scenes/IntroScene";
import { MessageScene } from "@/components/scenes/MessageScene";
import { RevealScene } from "@/components/scenes/RevealScene";
import { SurpriseScene } from "@/components/scenes/SurpriseScene";

interface BirthdayExperienceProps {
  data?: BirthdayExperienceData;
}

export function BirthdayExperience({ data = BIRTHDAY_CONTENT }: BirthdayExperienceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [candlesLit, setCandlesLit] = useState(true);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [runCounter, setRunCounter] = useState(0);
  const [audioStatus, setAudioStatus] = useState<AmbientAudioStatus>({
    isPlaying: false,
    sourceMode: "idle",
    notice: null,
  });

  const mainRef = useRef<HTMLElement | null>(null);
  const audioEngineRef = useRef<AmbientMusicEngine | null>(null);
  const hasNavigatedRef = useRef(false);

  useEffect(() => {
    const engine = new AmbientMusicEngine((status) => {
      setAudioStatus(status);
    });
    audioEngineRef.current = engine;
    return () => {
      engine.dispose();
      audioEngineRef.current = null;
    };
  }, []);

  const currentScene = data.scenes[activeIndex] ?? data.scenes[0];
  const currentSceneId = currentScene?.id ?? "intro";

  const navigateToScene = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(data.scenes.length - 1, nextIndex));
      hasNavigatedRef.current = true;
      setActiveIndex(clamped);
    },
    [data.scenes.length]
  );

  useEffect(() => {
    if (!hasNavigatedRef.current) return;
    if (typeof window !== "undefined") {
      const prefersReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [activeIndex, runCounter]);

  const handleToggleMusic = useCallback(() => {
    void audioEngineRef.current?.toggle(data.audio.localAudioPath);
  }, [data.audio.localAudioPath]);

  const handleBlowOutCandles = useCallback(() => {
    setCandlesLit(false);
    setConfettiTrigger((prev) => prev + 1);
  }, []);

  const handleRelightCandles = useCallback(() => {
    setCandlesLit(true);
  }, []);

  const handleReplay = useCallback(() => {
    hasNavigatedRef.current = true;
    setCandlesLit(true);
    setConfettiTrigger(0);
    setSurpriseRevealed(false);
    setRunCounter((prev) => prev + 1);
    setActiveIndex(0);
  }, []);

  const renderScene = () => {
    switch (currentSceneId) {
      case "intro":
        return (
          <IntroScene
            key={`intro-${runCounter}`}
            content={data.intro}
            onStart={() => navigateToScene(1)}
          />
        );
      case "reveal":
        return (
          <RevealScene
            key={`reveal-${runCounter}`}
            content={data.reveal}
            onContinue={() => navigateToScene(2)}
          />
        );
      case "message":
        return (
          <MessageScene
            key={`message-${runCounter}`}
            content={data.message}
            onContinue={() => navigateToScene(3)}
          />
        );
      case "bond":
        return (
          <BondScene
            key={`bond-${runCounter}`}
            content={data.bond}
            onContinue={() => navigateToScene(4)}
          />
        );
      case "cake":
        return (
          <CakeScene
            key={`cake-${runCounter}`}
            content={data.cake}
            candlesLit={candlesLit}
            onBlowOutCandles={handleBlowOutCandles}
            onRelightCandles={handleRelightCandles}
            onContinue={() => navigateToScene(5)}
          />
        );
      case "surprise":
        return (
          <SurpriseScene
            key={`surprise-${runCounter}`}
            content={data.surprise}
            revealed={surpriseRevealed}
            onReveal={() => setSurpriseRevealed(true)}
            onContinue={() => navigateToScene(6)}
          />
        );
      case "final":
        return (
          <FinalScene
            key={`final-${runCounter}`}
            content={data.final}
            onReplay={handleReplay}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col overflow-x-hidden bg-[#080810] text-[#FFF9F0]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-[#D6B36A] focus:bg-[#10101C] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFF9F0]"
        >
          Skip to main content
        </a>

        <AtmosphericBackdrop activeScene={currentSceneId} />
        <AmbientParticles />
        <ConfettiBurst triggerKey={confettiTrigger} />

        <SceneChrome
          scenes={data.scenes}
          activeIndex={activeIndex}
          isMusicPlaying={audioStatus.isPlaying}
          musicNotice={audioStatus.notice}
          onToggleMusic={handleToggleMusic}
          onSelectScene={navigateToScene}
          onBack={() => navigateToScene(activeIndex - 1)}
        />

        <div className="sr-only" aria-live="polite">
          {currentScene
            ? `${currentScene.eyebrow}: ${currentScene.label}`
            : undefined}
        </div>

        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="relative z-10 flex flex-1 flex-col justify-center pb-12 pt-4 focus:outline-none"
        >
          <SceneTransition sceneKey={currentSceneId}>{renderScene()}</SceneTransition>
        </main>

        <footer className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-6 pt-2 text-center text-xs tracking-wide text-[#9B93A8]">
          <p>
            For {data.recipient.fullName} ({data.recipient.addressedAs}) ·{" "}
            {data.recipient.birthdayDate} · {data.recipient.senderLabel}
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
