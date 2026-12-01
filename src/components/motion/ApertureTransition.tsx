"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

interface ApertureTransitionProps {
  triggerKey: number;
  onMidpoint?: () => void;
}

/**
 * Brief camera-aperture / iris shutter pulse (transform + opacity only)
 * triggered when opening the gallery lightbox or switching categories.
 */
export function ApertureTransition({ triggerKey }: ApertureTransitionProps) {
  const { reducedMotion } = useMotionCapabilities();
  const irisRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (triggerKey === 0 || reducedMotion) return;
    const iris = irisRef.current;
    const ring = ringRef.current;
    if (!iris || !ring) return;

    const tl = gsap.timeline();
    tl.set(iris, { opacity: 0.92, pointerEvents: "none" })
      .fromTo(
        ring,
        { scale: 1.35, rotate: -25, opacity: 0.9 },
        { scale: 0.72, rotate: 20, opacity: 1, duration: 0.16, ease: "power2.in" }
      )
      .to(ring, {
        scale: 1.5,
        rotate: 45,
        opacity: 0,
        duration: 0.24,
        ease: "power2.out",
      })
      .to(iris, { opacity: 0, duration: 0.18 }, "-=0.18");

    return () => {
      tl.kill();
    };
  }, [triggerKey, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={irisRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-ink/15 opacity-0 backdrop-blur-[1px]"
    >
      <svg
        ref={ringRef}
        viewBox="0 0 120 120"
        className="h-28 w-28 text-gold will-change-transform"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="60" cy="60" r="50" opacity="0.6" />
        <circle cx="60" cy="60" r="24" opacity="0.85" />
        <line x1="60" y1="10" x2="78" y2="45" />
        <line x1="103" y1="35" x2="78" y2="75" />
        <line x1="103" y1="85" x2="48" y2="80" />
        <line x1="60" y1="110" x2="42" y2="75" />
        <line x1="17" y1="85" x2="42" y2="45" />
        <line x1="17" y1="35" x2="72" y2="40" />
      </svg>
    </div>
  );
}
