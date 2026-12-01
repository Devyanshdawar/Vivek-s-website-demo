"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  strength?: number;
}

/**
 * Tactile CTA button/link with gentle magnetic pull on desktop pointer-fine devices
 * and clean accessible fallback everywhere else.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  target,
  rel,
  ariaLabel,
  strength = 0.25,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isDesktopFinePointer, reducedMotion } = useMotionCapabilities();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktopFinePointer || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;

    gsap.to(ref.current, {
      x: dx,
      y: dy,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const innerClass = `inline-flex items-center justify-center gap-2 transition-colors duration-200 ${className}`;

  const content = href ? (
    href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") ? (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={innerClass}
        data-cursor="link"
      >
        {children}
      </a>
    ) : (
      <Link
        href={href}
        aria-label={ariaLabel}
        onClick={onClick}
        className={innerClass}
        data-cursor="link"
      >
        {children}
      </Link>
    )
  ) : (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={innerClass}
      data-cursor="link"
    >
      {children}
    </button>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block will-change-transform"
    >
      {content}
    </div>
  );
}
