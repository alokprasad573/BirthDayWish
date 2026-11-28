import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

let reducedMotionMatches = false;
const listeners = new Set<(event: MediaQueryListEvent) => void>();

export function setTestReducedMotion(matches: boolean): void {
  reducedMotionMatches = matches;
  const event = {
    matches,
    media: "(prefers-reduced-motion: reduce)",
  } as MediaQueryListEvent;
  for (const listener of listeners) {
    listener(event);
  }
}

if (typeof window !== "undefined") {
  Object.defineProperty(window, "scrollTo", {
    writable: true,
    value: vi.fn(),
  });

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string): MediaQueryList => ({
      get matches() {
        return query === "(prefers-reduced-motion: reduce)"
          ? reducedMotionMatches
          : false;
      },
      media: query,
      onchange: null,
      addListener: vi.fn((cb: (event: MediaQueryListEvent) => void) => {
        listeners.add(cb);
      }),
      removeListener: vi.fn((cb: (event: MediaQueryListEvent) => void) => {
        listeners.delete(cb);
      }),
      addEventListener: vi.fn(
        (type: string, cb: EventListenerOrEventListenerObject) => {
          if (type === "change" && typeof cb === "function") {
            listeners.add(cb as (event: MediaQueryListEvent) => void);
          }
        }
      ),
      removeEventListener: vi.fn(
        (type: string, cb: EventListenerOrEventListenerObject) => {
          if (type === "change" && typeof cb === "function") {
            listeners.delete(cb as (event: MediaQueryListEvent) => void);
          }
        }
      ),
      dispatchEvent: vi.fn(() => true),
    }),
  });
}

if (typeof HTMLCanvasElement !== "undefined") {
  Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
    writable: true,
    value: () => ({
      clearRect: vi.fn(),
      setTransform: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      fillRect: vi.fn(),
      fillStyle: "",
      globalAlpha: 1,
    }),
  });
}

afterEach(() => {
  cleanup();
});
