"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/siteConfig";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";

gsap.registerPlugin(ScrollTrigger);

export function MarqueeAndStats() {
  const { marquee, stats } = siteConfig;
  const { reducedMotion } = useMotionCapabilities();
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !statsRef.current) return;

    const counters =
      statsRef.current.querySelectorAll<HTMLElement>("[data-target]");
    if (counters.length === 0) return;

    const ctx = gsap.context(() => {
      counters.forEach((el) => {
        const targetVal = Number(el.dataset.target);
        if (Number.isNaN(targetVal)) return;

        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: targetVal,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(proxy.val));
          },
        });
      });
    }, statsRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const marqueeText = marquee.items.join("  ·  ");

  return (
    <section aria-label="Specialties and Studio Milestones">
      {/* Infinite Marquee Strip */}
      <div className="marquee-wrapper overflow-hidden border-y border-ink/15 bg-maroon py-3.5 text-cream">
        <div className="animate-marquee">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="mx-6 whitespace-nowrap font-serif text-lg tracking-[0.18em] uppercase sm:text-xl"
            >
              {marqueeText} <span className="mx-4 text-gold">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Animated Counters Band */}
      <div
        ref={statsRef}
        className="border-b border-ink/10 bg-cream-deep/70 py-10 sm:py-12"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 text-center sm:grid-cols-3 sm:px-6">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center">
              <div className="font-serif text-4xl font-normal text-maroon sm:text-5xl">
                {stat.value !== null ? (
                  <>
                    <span data-target={stat.value}>
                      {reducedMotion ? stat.value : 0}
                    </span>
                    <span>{stat.suffix}</span>
                  </>
                ) : (
                  <span>
                    {stat.placeholderDisplay}
                    {stat.suffix}
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-caption text-xs tracking-[0.22em] uppercase text-ink-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
