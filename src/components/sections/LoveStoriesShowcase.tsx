"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned horizontal-scroll showcase on desktop for featured Love Stories,
 * gracefully degrading to native horizontal snap-scroll on mobile and reduced-motion.
 */
export function LoveStoriesShowcase() {
  const { loveStories } = siteConfig;
  const { reducedMotion, isDesktopFinePointer } = useMotionCapabilities();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !isDesktopFinePointer) return;
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - wrapper.clientWidth + 64);

      if (getScrollAmount() <= 40) return;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: 0.9,
          start: "top 14%",
          end: () => `+=${getScrollAmount()}`,
          invalidateOnRefresh: true,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion, isDesktopFinePointer]);

  return (
    <section
      id="stories"
      className="overflow-hidden border-y border-ink/10 bg-cream-deep py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
              {loveStories.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
              {loveStories.heading}
            </h2>
            <p className="mt-3 font-sans text-base text-ink-muted">
              {loveStories.intro}
            </p>
          </div>
          <p className="font-caption text-[11px] tracking-[0.2em] uppercase text-ink-muted">
            {isDesktopFinePointer && !reducedMotion
              ? "Scroll to glide through stories →"
              : "Swipe to explore stories →"}
          </p>
        </div>
      </div>

      {/* Horizontal pinned container (desktop) / snap track (mobile) */}
      <div
        ref={wrapperRef}
        className="mt-10 overflow-x-auto px-4 pb-4 sm:px-6 lg:overflow-hidden lg:px-8"
      >
        <div
          ref={trackRef}
          className="flex w-max snap-x snap-mandatory gap-6 will-change-transform lg:snap-none lg:gap-8"
        >
          {loveStories.items.map((story, idx) => (
            <article
              key={story.slug}
              className="w-[82vw] shrink-0 snap-start rounded-sm bg-cream-card p-4 shadow-md ring-1 ring-ink/10 sm:w-[430px] lg:w-[490px]"
            >
              <Link
                href={`/stories/${story.slug}`}
                data-cursor="view"
                className="group block focus-visible:outline-maroon"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-cream-deep">
                  <Image
                    src={story.coverSrc}
                    alt={story.coverAlt}
                    width={1200}
                    height={800}
                    placeholder="blur"
                    blurDataURL={WARM_BLUR_DATA_URL}
                    sizes="(max-width: 640px) 82vw, 490px"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-cream/90 px-3 py-1 font-caption text-[10px] tracking-[0.2em] uppercase text-maroon">
                    Chapter 0{idx + 1}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-caption text-[11px] tracking-[0.18em] uppercase text-ink-muted">
                    {story.location} · {story.date}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-normal text-ink group-hover:text-maroon">
                    {story.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                    {story.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-caption text-xs tracking-[0.18em] uppercase text-maroon">
                    <span>Read Story &amp; Gallery</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}

          {/* Editorial end card ensures generous horizontal scroll travel on wide viewports */}
          <article className="flex w-[76vw] shrink-0 snap-start flex-col justify-between rounded-sm border border-maroon/20 bg-maroon p-8 text-cream shadow-md sm:w-[360px] lg:w-[400px]">
            <div>
              <p className="font-caption text-xs tracking-[0.24em] uppercase text-gold">
                Your Story Next
              </p>
              <h3 className="mt-3 font-serif text-3xl font-normal">
                Ready to reserve your dates?
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-cream/85">
                Explore our collections or message us with your wedding dates and venue for availability.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-maroon transition-colors hover:bg-gold hover:text-ink"
            >
              <span>Check Availability</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionCta
          promptText="Your celebration could be our next chapter."
          shootType="Wedding Photography & Film"
          secondaryLabel="View Packages"
          secondaryHref="#packages"
        />
      </div>
    </section>
  );
}
