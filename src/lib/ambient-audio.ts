"use client";

export interface AmbientAudioStatus {
  isPlaying: boolean;
  sourceMode: "file" | "synth" | "idle";
  notice: string | null;
}

const LULLABY_NOTES_HZ = [
  293.66, // D4
  369.99, // F#4
  440.0, // A4
  554.37, // C#5
  440.0, // A4
  369.99, // F#4
  329.63, // E4
  392.0, // G4
  493.88, // B4
  587.33, // D5
  493.88, // B4
  392.0, // G4
] as const;

export class AmbientMusicEngine {
  private audioElement: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private noteIndex = 0;
  private active = false;
  private mode: "file" | "synth" | "idle" = "idle";
  private lastNotice: string | null = null;
  private onStatusChange?: (status: AmbientAudioStatus) => void;
  private handleElementError = () => {
    this.teardownAudioElement();
    this.lastNotice = "Custom audio unavailable — playing gentle midnight chimes.";
    if (this.active) {
      this.startSynthLoop();
    } else {
      this.emitStatus();
    }
  };

  constructor(onStatusChange?: (status: AmbientAudioStatus) => void) {
    this.onStatusChange = onStatusChange;
  }

  public async toggle(localAudioPath: string | null): Promise<boolean> {
    if (this.active) {
      this.stop();
      return false;
    }
    return this.start(localAudioPath);
  }

  public async start(localAudioPath: string | null): Promise<boolean> {
    if (typeof window === "undefined") {
      return false;
    }
    this.lastNotice = null;
    this.active = true;

    if (localAudioPath) {
      const startedFile = await this.tryStartAudioFile(localAudioPath);
      if (startedFile) {
        this.mode = "file";
        this.emitStatus();
        return true;
      }
      this.lastNotice = "Audio file missing — switched to gentle midnight chimes.";
    }

    const startedSynth = this.startSynthLoop();
    if (!startedSynth) {
      this.active = false;
      this.mode = "idle";
      this.lastNotice = "Audio playback is not supported in this browser.";
      this.emitStatus();
      return false;
    }

    return true;
  }

  public stop(): void {
    this.active = false;
    this.mode = "idle";
    this.teardownAudioElement();
    this.teardownSynth();
    this.emitStatus();
  }

  public dispose(): void {
    this.stop();
    if (this.audioCtx && this.audioCtx.state !== "closed") {
      void this.audioCtx.close().catch(() => undefined);
    }
    this.audioCtx = null;
    this.masterGain = null;
  }

  private emitStatus(): void {
    this.onStatusChange?.({
      isPlaying: this.active,
      sourceMode: this.mode,
      notice: this.lastNotice,
    });
  }

  private async tryStartAudioFile(src: string): Promise<boolean> {
    try {
      this.teardownAudioElement();
      const element = new Audio(src);
      element.loop = true;
      element.volume = 0.42;
      element.addEventListener("error", this.handleElementError);
      this.audioElement = element;
      const playResult = element.play() as Promise<void> | undefined;
      if (!playResult || typeof playResult.then !== "function") {
        this.teardownAudioElement();
        return false;
      }
      await playResult;
      return true;
    } catch {
      this.teardownAudioElement();
      return false;
    }
  }

  private teardownAudioElement(): void {
    if (!this.audioElement) return;
    this.audioElement.removeEventListener("error", this.handleElementError);
    this.audioElement.pause();
    this.audioElement.src = "";
    this.audioElement = null;
  }

  private startSynthLoop(): boolean {
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextCtor) {
        return false;
      }

      if (!this.audioCtx || this.audioCtx.state === "closed") {
        this.audioCtx = new AudioContextCtor();
      }

      if (this.audioCtx.state === "suspended") {
        void this.audioCtx.resume().catch(() => undefined);
      }

      if (!this.masterGain) {
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.value = 0.14;
        this.masterGain.connect(this.audioCtx.destination);
      }

      this.teardownSynthTimersOnly();
      this.mode = "synth";
      this.playWarmChime(LULLABY_NOTES_HZ[this.noteIndex % LULLABY_NOTES_HZ.length] ?? 440);
      this.noteIndex += 1;

      this.stepTimer = window.setInterval(() => {
        if (!this.active) return;
        const freq = LULLABY_NOTES_HZ[this.noteIndex % LULLABY_NOTES_HZ.length] ?? 440;
        this.playWarmChime(freq);
        this.noteIndex += 1;
      }, 950);

      this.emitStatus();
      return true;
    } catch {
      return false;
    }
  }

  private playWarmChime(frequency: number): void {
    if (!this.audioCtx || !this.masterGain) return;
    const now = this.audioCtx.currentTime;

    const osc = this.audioCtx.createOscillator();
    const harmonic = this.audioCtx.createOscillator();
    const filter = this.audioCtx.createBiquadFilter();
    const envelope = this.audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(frequency * 2, now);

    const harmonicGain = this.audioCtx.createGain();
    harmonicGain.gain.setValueAtTime(0.14, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);

    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.32, now + 0.08);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(envelope);
    envelope.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 1.6);
    harmonic.stop(now + 1.6);
  }

  private teardownSynthTimersOnly(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private teardownSynth(): void {
    this.teardownSynthTimersOnly();
    if (this.audioCtx && this.audioCtx.state === "running") {
      void this.audioCtx.suspend().catch(() => undefined);
    }
  }
}
