"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `onProgress` on every animation frame in which the page has scrolled,
 * with how far the element has travelled through the viewport:
 * 0 when its top reaches `startAt` (fraction of the viewport height from the
 * top) and 1 when its bottom reaches the bottom of the viewport.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
  startAt = 0
) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh + vh * startAt;
      const travelled = vh * startAt - rect.top;
      const p = total > 0 ? travelled / total : rect.top < vh * startAt ? 1 : 0;
      onProgress(Math.min(1, Math.max(0, p)));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [ref, onProgress, startAt]);
}
