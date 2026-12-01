"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature "Story Collage" section: cream panels and framed photographs at varied
 * scales that float in, stack/parallax with scroll, and reveal poetic captions line by line.
 */
export function StoryCollageSection() {
  const { storyCollage } = siteConfig;
  const { reducedMotion, isDesktopFinePointer } = useMotionCapabilities();
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-collage-card]");
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );

        if (isDesktopFinePointer) {
          const shift = index % 2 === 0 ? -24 : 24;
          gsap.to(card, {
            y: shift,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }

        const lines = card.querySelectorAll<HTMLElement>("[data-caption-line]");
        if (lines.length > 0) {
          gsap.fromTo(
            lines,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.14,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, isDesktopFinePointer]);

  return (
    <section
      id="collage"
      ref={containerRef}
      className="relative overflow-hidden bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
            {storyCollage.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-normal text-ink sm:text-5xl">
            {storyCollage.heading}
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted">
            {storyCollage.intro}
          </p>
        </div>

        {/* Staggered editorial collage grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {storyCollage.items.map((item, idx) => {
            const colClasses =
              idx === 0
                ? "md:col-span-5"
                : idx === 1
                  ? "md:col-span-7 md:mt-16"
                  : idx === 2
                    ? "md:col-span-6 md:-mt-4"
                    : "md:col-span-5 md:col-start-8 md:mt-8";

            const frameClasses =
              item.frameStyle === "polaroid"
                ? "bg-white p-3 pb-6 shadow-lg ring-1 ring-ink/10"
                : item.frameStyle === "linen"
                  ? "bg-cream-deep p-4 shadow-md ring-1 ring-gold/30"
                  : item.frameStyle === "arch"
                    ? "bg-cream-card p-3 shadow-lg ring-1 ring-maroon/15"
                    : "bg-white p-2.5 shadow-md ring-1 ring-ink/15";

            return (
              <article
                key={item.id}
                data-collage-card
                className={`${colClasses} will-change-transform`}
              >
                {/* Keep static rotation separate from GSAP y-translation */}
                <div
                  style={
                    isDesktopFinePointer && item.rotateDeg
                      ? { transform: `rotate(${item.rotateDeg}deg)` }
                      : undefined
                  }
                  className={`rounded-xs ${frameClasses}`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      item.frameStyle === "arch" ? "rounded-t-full" : ""
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      placeholder="blur"
                      blurDataURL={WARM_BLUR_DATA_URL}
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  <div className="mt-4 space-y-1 px-1">
                    {item.captionLines.map((line, lIdx) => (
                      <p
                        key={lIdx}
                        data-caption-line
                        className={
                          lIdx === 0
                            ? "font-caption text-[11px] tracking-[0.22em] uppercase text-maroon"
                            : "font-serif text-lg italic text-ink/90"
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <SectionCta
          promptText="Want your wedding framed with this same warmth?"
          shootType="Wedding Photography & Film"
          secondaryLabel={storyCollage.ctaLabel}
          secondaryHref="#gallery"
        />
      </div>
    </section>
  );
}
