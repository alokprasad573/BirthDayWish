"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type MicState = "idle" | "listening" | "unavailable";

interface UseMicrophoneBlowOptions {
  onBlowDetected: () => void;
}

export function useMicrophoneBlow({ onBlowDetected }: UseMicrophoneBlowOptions) {
  const [micState, setMicState] = useState<MicState>("idle");
  const streamRef = useRef<MediaStream | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const consecutiveHitsRef = useRef(0);
  const onBlowRef = useRef(onBlowDetected);

  useEffect(() => {
    onBlowRef.current = onBlowDetected;
  }, [onBlowDetected]);

  const stopListening = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state !== "closed") {
      void ctxRef.current.close().catch(() => undefined);
      ctxRef.current = null;
    }
    consecutiveHitsRef.current = 0;
    setMicState((prev) => (prev === "listening" ? "idle" : prev));
  }, []);

  useEffect(() => stopListening, [stopListening]);

  const startListening = useCallback(async () => {
    if (
      typeof window === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function"
    ) {
      setMicState("unavailable");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextCtor) {
        for (const track of stream.getTracks()) track.stop();
        setMicState("unavailable");
        return;
      }

      const ctx = new AudioContextCtor();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      streamRef.current = stream;
      ctxRef.current = ctx;
      consecutiveHitsRef.current = 0;
      setMicState("listening");

      const data = new Uint8Array(analyser.frequencyBinCount);

      const monitor = () => {
        if (!streamRef.current) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          sum += data[i] ?? 0;
        }
        const avg = sum / Math.max(1, data.length);
        if (avg > 38) {
          consecutiveHitsRef.current += 1;
        } else {
          consecutiveHitsRef.current = Math.max(0, consecutiveHitsRef.current - 1);
        }

        if (consecutiveHitsRef.current >= 6) {
          stopListening();
          onBlowRef.current();
          return;
        }

        rafRef.current = window.requestAnimationFrame(monitor);
      };

      rafRef.current = window.requestAnimationFrame(monitor);
    } catch {
      stopListening();
      setMicState("unavailable");
    }
  }, [stopListening]);

  return {
    micState,
    startListening,
    stopListening,
  };
}
