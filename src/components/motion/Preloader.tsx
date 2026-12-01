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

const STORAGE_KEY = "vp_preloader_seen_v1";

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
 * Renders cleanly above the already-painted hero so first paint is never blocked,
 * draws the handwritten "Vivek" SVG signature, fades in "PICTURESQUE", and lifts the curtain.
 */
export function Preloader() {
  const canShow = useSyncExternalStore(
    subscribeNoop,
    getShouldShowClient,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const strokesRef = useRef<SVGPathElement[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const visible = canShow && !dismissed;

  const dismiss = useCallback(() => {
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

    const paths = strokesRef.current.filter(Boolean);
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

    paths.forEach((path) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    });

    // Total timeline <= 1.85s (well under the 2s cap)
    tl.to(paths, {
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
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Vivek Picturesque"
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
        {/* Handwritten calligraphic "Vivek" SVG stroke-draw */}
        <svg
          viewBox="0 0 320 110"
          className="h-20 w-56 text-ink sm:h-24 sm:w-64"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* V */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[0] = el;
            }}
            d="M36 28 C44 52, 54 78, 62 86 C72 68, 86 40, 98 22"
          />
          {/* i + dot */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[1] = el;
            }}
            d="M106 54 C104 68, 102 80, 110 82 C116 83, 122 76, 127 68"
          />
          <path
            ref={(el) => {
              if (el) strokesRef.current[2] = el;
            }}
            d="M111 38 L113 40"
          />
          {/* v */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[3] = el;
            }}
            d="M128 54 C134 68, 140 82, 146 82 C154 74, 160 60, 164 52"
          />
          {/* e */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[4] = el;
            }}
            d="M168 68 C178 68, 188 60, 184 53 C179 47, 168 54, 168 68 C168 80, 180 84, 192 74"
          />
          {/* k */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[5] = el;
            }}
            d="M206 24 C202 48, 200 72, 200 84 M202 68 C212 56, 224 48, 228 54 C230 60, 214 66, 208 68 C218 74, 228 84, 244 76"
          />
          {/* flourish underline */}
          <path
            ref={(el) => {
              if (el) strokesRef.current[6] = el;
            }}
            strokeWidth={1.6}
            d="M78 94 C135 88, 215 88, 268 92"
          />
        </svg>

        <div
          ref={lineRef}
          className="my-2 h-px w-40 origin-center bg-maroon opacity-0"
        />

        <p
          ref={subtitleRef}
          className="font-sans text-xs font-medium tracking-[0.48em] uppercase text-ink opacity-0 sm:text-sm"
        >
          {siteConfig.brand.capsWord}
        </p>
      </div>
    </div>
  );
}
