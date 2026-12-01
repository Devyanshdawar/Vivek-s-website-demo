"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { BokehCanvas } from "@/components/motion/BokehCanvas";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { siteConfig } from "@/config/siteConfig";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function HeroSection() {
  const { hero, brand } = siteConfig;
  const { reducedMotion } = useMotionCapabilities();
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (reducedMotion) return;
    const words = wordsRef.current.filter(Boolean);
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Split headline lines into words for masked slide-up reveal
  let wordCounter = 0;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-cream pt-6 pb-14 sm:pt-10 sm:pb-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Editorial Copy Column */}
        <div className="relative z-10 lg:col-span-6">
          <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
            {hero.eyebrow}
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-[1.06] font-normal tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {hero.headlineLines.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.split(" ").map((word, wIdx) => {
                  const idx = wordCounter++;
                  return (
                    <span
                      key={`${lineIdx}-${wIdx}`}
                      className="mr-[0.26em] inline-block overflow-hidden align-bottom"
                    >
                      <span
                        ref={(el) => {
                          if (el) wordsRef.current[idx] = el;
                        }}
                        className={`inline-block will-change-transform ${
                          lineIdx === 1 ? "italic text-maroon" : ""
                        }`}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
            {hero.subcopy}
          </p>

          {/* CTAs are never hidden behind scroll or entrance delays */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href="#stories"
              onClick={() => scrollTo("#stories")}
              className="rounded-full bg-maroon px-6 py-3.5 text-sm font-medium tracking-wide text-cream shadow-md hover:bg-maroon-dark"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/25 bg-cream-card px-6 py-3.5 text-sm font-medium tracking-wide text-ink hover:border-maroon hover:text-maroon"
            >
              <MessageCircle className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </MagneticButton>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-5 font-caption text-[11px] tracking-[0.18em] uppercase text-ink-muted">
            {brand.services.map((svc) => (
              <span key={svc}>{svc}</span>
            ))}
          </div>
        </div>

        {/* Visual Frame Column with Ken Burns + Film Grain + Light Leak + Bokeh */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-cream-deep p-2.5 shadow-xl ring-1 ring-ink/10 sm:aspect-[16/11] sm:p-3">
            <div className="relative h-full w-full overflow-hidden rounded-xs">
              {hero.videoSrc ? (
                <video
                  src={hero.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={hero.photo.src}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={hero.photo.src}
                  alt={hero.photo.alt}
                  width={hero.photo.width}
                  height={hero.photo.height}
                  priority
                  placeholder="blur"
                  blurDataURL={WARM_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover animate-ken-burns"
                />
              )}

              {/* Subtle film grain & light-leak overlays */}
              <div
                aria-hidden="true"
                className="film-grain pointer-events-none absolute inset-0 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="light-leak pointer-events-none absolute inset-0"
              />
              <BokehCanvas />
            </div>

            {hero.photo.caption && (
              <div className="mt-2 flex items-center justify-between px-1 font-caption text-[11px] tracking-widest uppercase text-ink-muted">
                <span>{hero.photo.caption}</span>
                <span>{brand.instagramHandle}</span>
              </div>
            )}
          </div>

          {/* Subtle editorial corner accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none -bottom-4 -left-4 hidden h-24 w-24 border-b border-l border-gold/60 lg:absolute lg:block"
          />
        </div>
      </div>
    </section>
  );
}
