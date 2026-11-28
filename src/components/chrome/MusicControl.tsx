"use client";

import { Volume2, VolumeX } from "lucide-react";

interface MusicControlProps {
  isPlaying: boolean;
  notice: string | null;
  onToggle: () => void;
}

export function MusicControl({ isPlaying, notice, onToggle }: MusicControlProps) {
  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause background birthday music" : "Play background birthday music"}
        className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#D6B36A]/35 bg-[#10101C]/85 px-3.5 py-2 text-xs font-medium tracking-wide text-[#F5E6C8] backdrop-blur-md transition-colors hover:border-[#D6B36A]/70 hover:bg-[#161627]"
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-[#D6B36A]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-[#C5BEB1]" aria-hidden="true" />
        )}
        <span>{isPlaying ? "Music: On" : "Music: Off"}</span>
      </button>
      {notice && (
        <p role="status" className="text-right text-[11px] text-[#C5BEB1]">
          {notice}
        </p>
      )}
    </div>
  );
}
