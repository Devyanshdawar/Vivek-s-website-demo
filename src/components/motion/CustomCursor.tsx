"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

type CursorMode = "default" | "view" | "play" | "link";

/**
 * Desktop-only custom cursor that smoothly tracks the pointer using GPU transforms
 * and transforms into a "View" or "Play" pill over gallery/film media.
 */
export function CustomCursor() {
  const { isDesktopFinePointer, reducedMotion } = useMotionCapabilities();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDesktopFinePointer || reducedMotion) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const zone = target?.closest<HTMLElement>("[data-cursor]");
      const cursorType = zone?.dataset.cursor as CursorMode | undefined;
      if (cursorType === "view" || cursorType === "play" || cursorType === "link") {
        setMode(cursorType);
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isDesktopFinePointer, reducedMotion]);

  if (!isDesktopFinePointer || reducedMotion) return null;

  const isPill = mode === "view" || mode === "play";

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[60] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
          isPill
            ? "h-14 w-14 bg-maroon/95 text-cream shadow-lg ring-1 ring-gold/40"
            : mode === "link"
              ? "h-6 w-6 border border-maroon/60 bg-maroon/15"
              : "h-3 w-3 bg-maroon/80"
        }`}
      >
        {isPill && (
          <span className="font-caption text-[10px] tracking-[0.2em] uppercase">
            {mode === "play" ? "Play" : "View"}
          </span>
        )}
      </div>
    </div>
  );
}
