"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Plays a muted video only while it is on screen, so several never decode at
 * once. With reduced motion it leaves the video on its still and reports it,
 * so the caller can hand the reader the controls instead.
 */
export function useOnScreenPlayback() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const node = videoRef.current;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!node) {
      return;
    }

    if (query.matches) {
      // Deferred like the index's first read, so the render is not synchronous
      // with the effect.
      const initial = window.setTimeout(() => setReduceMotion(true), 0);
      return () => window.clearTimeout(initial);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Autoplay can still be refused (low power mode); the still stays.
          node.play().catch(() => {});
        } else {
          node.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { reduceMotion, videoRef };
}
