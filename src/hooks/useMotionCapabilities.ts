"use client";

import { useEffect, useState } from "react";

export interface MotionCapabilities {
  reducedMotion: boolean;
  isDesktopFinePointer: boolean;
  isLowPower: boolean;
  ready: boolean;
}

/**
 * Evaluates user motion preferences, pointer precision, and rough hardware capability
 * after hydration so SSR remains deterministic and mobile devices avoid heavy effects.
 */
export function useMotionCapabilities(): MotionCapabilities {
  const [caps, setCaps] = useState<MotionCapabilities>({
    reducedMotion: false,
    isDesktopFinePointer: false,
    isLowPower: false,
    ready: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const update = () => {
      const cores =
        typeof navigator !== "undefined" && navigator.hardwareConcurrency
          ? navigator.hardwareConcurrency
          : 8;
      setCaps({
        reducedMotion: motionQuery.matches,
        isDesktopFinePointer: pointerQuery.matches && desktopQuery.matches,
        isLowPower: cores <= 4 || !desktopQuery.matches,
        ready: true,
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);
    desktopQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
      desktopQuery.removeEventListener("change", update);
    };
  }, []);

  return caps;
}
