"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface ConfettiBurstProps {
  triggerKey: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
}

const CONFETTI_COLORS = ["#D6B36A", "#F5E6C8", "#C78DAA", "#FFF9F0"] as const;

export function ConfettiBurst({ triggerKey }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (triggerKey <= 0 || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 640 ? 48 : 88;
    const originX = width * 0.5;
    const originY = height * 0.44;

    const pieces: ConfettiPiece[] = Array.from({ length: count }, (_, idx) => {
      const angle = -Math.PI * 0.92 + (idx / Math.max(1, count - 1)) * Math.PI * 0.84;
      const speed = 3.2 + (idx % 7) * 0.85;
      return {
        x: originX + ((idx % 9) - 4) * 8,
        y: originY,
        vx: Math.cos(angle) * speed + ((idx % 5) - 2) * 0.45,
        vy: Math.sin(angle) * speed - 2.4 - (idx % 4) * 0.65,
        size: 4 + (idx % 4) * 1.4,
        rotation: (idx * 25) % 360,
        vRot: ((idx % 2 === 0 ? 1 : -1) * (2.5 + (idx % 3))) as number,
        color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length] ?? "#D6B36A",
        alpha: 0.95,
      };
    });

    let rafId = 0;
    const startMs = performance.now();

    const frame = (now: number) => {
      const elapsed = now - startMs;
      ctx.clearRect(0, 0, width, height);

      let alive = false;
      for (const p of pieces) {
        p.vy += 0.12;
        p.vx *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        if (elapsed > 1500) {
          p.alpha = Math.max(0, p.alpha - 0.018);
        }

        if (p.alpha > 0.02 && p.y < height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.58);
          ctx.restore();
        }
      }

      if (alive && elapsed < 4200) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey, prefersReducedMotion]);

  if (prefersReducedMotion && triggerKey > 0) {
    return (
      <div
        aria-hidden="true"
        data-testid="confetti-reduced-glow"
        className="pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_50%_38%,rgba(245,230,200,0.16),transparent_60%)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
