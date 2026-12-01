"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

gsap.registerPlugin(ScrollTrigger);

interface IconProps {
  className?: string;
  animateOnScroll?: boolean;
}

function useStrokeDraw(
  svgRef: React.RefObject<SVGSVGElement | null>,
  animateOnScroll: boolean
) {
  const { reducedMotion } = useMotionCapabilities();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reducedMotion || !animateOnScroll) return;

    const paths = Array.from(
      svg.querySelectorAll<SVGGeometryElement>("path, circle, rect, line")
    );

    const ctx = gsap.context(() => {
      paths.forEach((el) => {
        const len =
          typeof el.getTotalLength === "function" ? el.getTotalLength() : 120;
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: svg,
          start: "top 88%",
          once: true,
        },
      });
    }, svg);

    return () => ctx.revert();
  }, [svgRef, animateOnScroll, reducedMotion]);
}

export function RingsIcon({
  className = "h-8 w-8",
  animateOnScroll = true,
}: IconProps) {
  const ref = useRef<SVGSVGElement>(null);
  useStrokeDraw(ref, animateOnScroll);

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="19" cy="27" r="10" />
      <circle cx="29" cy="27" r="10" />
      <path d="M24 10l2.5 3.5L24 17l-2.5-3.5L24 10z" />
    </svg>
  );
}

export function CameraIcon({
  className = "h-8 w-8",
  animateOnScroll = true,
}: IconProps) {
  const ref = useRef<SVGSVGElement>(null);
  useStrokeDraw(ref, animateOnScroll);

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="14" width="36" height="24" rx="4" />
      <path d="M16 14l3-5h10l3 5" />
      <circle cx="24" cy="26" r="7" />
      <circle cx="35" cy="20" r="1.2" />
    </svg>
  );
}

export function HeartIcon({
  className = "h-8 w-8",
  animateOnScroll = true,
}: IconProps) {
  const ref = useRef<SVGSVGElement>(null);
  useStrokeDraw(ref, animateOnScroll);

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 39s-14-8.8-14-18.5A8.5 8.5 0 0 1 24 14a8.5 8.5 0 0 1 14 6.5C38 30.2 24 39 24 39z" />
    </svg>
  );
}

export function FilmReelIcon({
  className = "h-8 w-8",
  animateOnScroll = true,
}: IconProps) {
  const ref = useRef<SVGSVGElement>(null);
  useStrokeDraw(ref, animateOnScroll);

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="7" y="11" width="34" height="26" rx="3" />
      <path d="M21 19l9 5-9 5v-10z" />
      <line x1="7" y1="17" x2="13" y2="17" />
      <line x1="7" y1="31" x2="13" y2="31" />
      <line x1="35" y1="17" x2="41" y2="17" />
      <line x1="35" y1="31" x2="41" y2="31" />
    </svg>
  );
}

export function TeaCupIcon({
  className = "h-8 w-8",
  animateOnScroll = true,
}: IconProps) {
  const ref = useRef<SVGSVGElement>(null);
  useStrokeDraw(ref, animateOnScroll);

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 21h22v7a11 11 0 0 1-22 0v-7z" />
      <path d="M32 23h4a4 4 0 0 1 0 8h-4" />
      <line x1="8" y1="39" x2="34" y2="39" />
      <path d="M17 15c0-2 2-3 0-5" />
      <path d="M24 15c0-2 2-3 0-5" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

