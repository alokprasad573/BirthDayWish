"use client";

import { ArrowLeft } from "lucide-react";
import type { SceneMeta } from "@/types/birthday";
import { MusicControl } from "@/components/chrome/MusicControl";

interface SceneChromeProps {
  scenes: SceneMeta[];
  activeIndex: number;
  isMusicPlaying: boolean;
  musicNotice: string | null;
  onToggleMusic: () => void;
  onSelectScene: (index: number) => void;
  onBack: () => void;
}

export function SceneChrome({
  scenes,
  activeIndex,
  isMusicPlaying,
  musicNotice,
  onToggleMusic,
  onSelectScene,
  onBack,
}: SceneChromeProps) {
  const currentScene = scenes[activeIndex] ?? scenes[0];

  return (
    <>
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-start justify-between gap-3 px-4 pt-5 sm:px-8 sm:pt-7">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
          {activeIndex > 0 && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go to previous chapter"
              className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border border-[#D6B36A]/25 bg-[#10101C]/80 px-3 text-xs text-[#F5E6C8] transition-colors hover:border-[#D6B36A]/60 hover:bg-[#161627]"
            >
              <ArrowLeft className="h-4 w-4 text-[#D6B36A]" aria-hidden="true" />
              <span className="ml-1.5 hidden sm:inline">Back</span>
            </button>
          )}
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium uppercase tracking-[0.2em] text-[#D6B36A] sm:tracking-[0.24em]">
              29 November · Ashi Didi
            </p>
            {currentScene && (
              <p className="mt-0.5 truncate text-xs text-[#C5BEB1]">
                {currentScene.eyebrow} — {currentScene.label} ({activeIndex + 1}/{scenes.length})
              </p>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <MusicControl
            isPlaying={isMusicPlaying}
            notice={musicNotice}
            onToggle={onToggleMusic}
          />
        </div>
      </header>

      <nav
        aria-label="Story chapters"
        className="relative z-20 mx-auto mt-3 flex w-full max-w-5xl items-center justify-center gap-1 px-4 sm:mt-4 sm:gap-2"
      >
        {scenes.map((scene, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelectScene(idx)}
              aria-label={`Chapter ${idx + 1}: ${scene.label}`}
              aria-current={isCurrent ? "step" : undefined}
              className="group flex min-h-10 min-w-7 items-center justify-center px-1 focus-visible:rounded-full sm:min-w-8 sm:px-1.5"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "h-2 w-8 bg-[#D6B36A] shadow-[0_0_12px_rgba(214,179,106,0.55)]"
                    : idx < activeIndex
                      ? "h-1.5 w-3 bg-[#D6B36A]/55 group-hover:bg-[#F5E6C8]"
                      : "h-1.5 w-2 bg-[#FFF9F0]/25 group-hover:bg-[#D6B36A]/70"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
