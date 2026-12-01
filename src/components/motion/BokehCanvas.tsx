"use client";

import { useEffect, useRef } from "react";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

/**
 * Lightweight ambient bokeh canvas rendered only on capable desktop viewports
 * and skipped on mobile, low-power hardware, or reduced-motion preferences.
 */
export function BokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion, isLowPower, ready } = useMotionCapabilities();

  useEffect(() => {
    if (!ready || reducedMotion || isLowPower) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Particle[] = Array.from({ length: 16 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.15 - Math.random() * 0.2,
      alpha: 0.14 + Math.random() * 0.22,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) p.y = height + 20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 147, 82, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [ready, reducedMotion, isLowPower]);

  if (!ready || reducedMotion || isLowPower) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
