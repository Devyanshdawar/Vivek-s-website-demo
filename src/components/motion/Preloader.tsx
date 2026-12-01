"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { siteConfig } from "@/config/siteConfig";

const STORAGE_KEY = "demo_studio_preloader_seen_v1";

const subscribeNoop = () => () => {};

function getShouldShowClient(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    return !sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

/**
 * First-visit-only, max 2s skippable preloader.
 * Draws an editorial camera-crest & signature stroke SVG, fades in the studio title,
 * and lifts the curtain to reveal the already-painted hero.
 */
export function Preloader() {
  const canShow = useSyncExternalStore(
    subscribeNoop,
    getShouldShowClient,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const strokesRef = useRef<SVGGeometryElement[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const visible = canShow && !dismissed;

  const dismiss = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }
    const overlay = overlayRef.current;
    if (!overlay) {
      setDismissed(true);
      return;
    }
    gsap.to(overlay, {
      yPercent: -100,
      duration: 0.45,
      ease: "power3.inOut",
      onComplete: () => setDismissed(true),
    });
  }, []);

  useEffect(() => {
    if (!visible) return;

    const overlay = overlayRef.current;
    if (!overlay) return;

    const elements = strokesRef.current.filter(Boolean);
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // Ignore
        }
        setDismissed(true);
      },
    });
    timelineRef.current = tl;

    elements.forEach((el) => {
      const len =
        typeof el.getTotalLength === "function" ? el.getTotalLength() : 160;
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    });

    // Total timeline <= 1.85s (well under the 2s cap)
    tl.to(elements, {
      strokeDashoffset: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: "power2.inOut",
    })
      .fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 0.45, duration: 0.25, ease: "power2.out" },
        "-=0.25"
      )
      .fromTo(
        subtitleRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
        "-=0.18"
      )
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.5,
          ease: "power3.inOut",
        },
        "+=0.15"
      );

    return () => {
      tl.kill();
      timelineRef.current = null;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label={`Loading ${siteConfig.brand.name}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream text-ink will-change-transform"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-5 right-5 rounded-full border border-ink/20 bg-cream-card/90 px-4 py-1.5 font-caption text-xs tracking-widest uppercase text-ink transition-colors hover:border-maroon hover:text-maroon"
      >
        Skip
      </button>

      <div className="flex flex-col items-center px-6 text-center">
        {/* Calligraphic studio crest & aperture stroke-draw */}
        <svg
          viewBox="0 0 280 110"
          className="h-20 w-52 text-ink sm:h-24 sm:w-60"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Outer camera frame */}
          <rect
            ref={(el) => {
              if (el) strokesRef.current[0] = el;
            }}
            x="92"
            y="18"
            width="96"
            height="64"
            rx="10"
          />
          {/* Top viewfinder hump */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[1] = el;
            }}
            d="M120 18 L128 8 L152 8 L160 18"
          />
          {/* Aperture lens circle */}
          <circle
            ref={(el) => {
              if (el) strokesRef.current[2] = el;
            }}
            cx="140"
            cy="50"
            r="19"
          />
          {/* Inner script-like wave */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[3] = el;
            }}
            d="M128 52 C133 42, 140 60, 146 46 C149 41, 152 50, 155 48"
          />
          {/* Flourish underline */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[4] = el;
            }}
            strokeWidth={1.6}
            d="M64 95 C115 88, 175 88, 216 93"
          />
        </svg>

        <p className="mt-1 font-script text-3xl text-ink sm:text-4xl">
          {siteConfig.brand.scriptWord}
        </p>

        <div
          ref={lineRef}
          className="my-2 h-px w-40 origin-center bg-maroon opacity-0"
        />

        <p
          ref={subtitleRef}
          className="font-sans text-xs font-medium tracking-[0.44em] uppercase text-ink opacity-0 sm:text-sm"
        >
          {siteConfig.brand.capsWord}
        </p>
      </div>
    </div>
  );
}
