"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ApertureTransition } from "@/components/motion/ApertureTransition";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";
import type { GalleryCategory } from "@/types/site";

export function FeaturedGallerySection() {
  const { gallery } = siteConfig;
  const [activeTab, setActiveTab] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [shutterCount, setShutterCount] = useState(0);

  const filteredItems = useMemo(() => {
    if (activeTab === "All") return gallery.items;
    return gallery.items.filter((item) => item.category === activeTab);
  }, [activeTab, gallery.items]);

  const handleTabChange = (tab: GalleryCategory) => {
    if (tab === activeTab) return;
    setShutterCount((c) => c + 1);
    setActiveTab(tab);
  };

  const handleOpenLightbox = (index: number) => {
    setShutterCount((c) => c + 1);
    setLightboxIdx(index);
  };

  return (
    <section id="gallery" className="bg-cream-deep/65 py-16 sm:py-24">
      <ApertureTransition triggerKey={shutterCount} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
              {gallery.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
              {gallery.heading}
            </h2>
            <p className="mt-3 font-sans text-base text-ink-muted">
              {gallery.intro}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {gallery.categories.map((cat) => {
              const selected = activeTab === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleTabChange(cat)}
                  className={`rounded-full px-4 py-2 font-caption text-xs tracking-[0.16em] uppercase transition-colors ${
                    selected
                      ? "bg-maroon text-cream shadow-xs"
                      : "border border-ink/20 bg-cream-card text-ink hover:border-maroon hover:text-maroon"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Masonry Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout="position"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group break-inside-avoid overflow-hidden rounded-sm bg-cream-card p-2.5 shadow-sm ring-1 ring-ink/10"
            >
              <button
                type="button"
                onClick={() => handleOpenLightbox(idx)}
                data-cursor={item.category === "Reels" ? "play" : "view"}
                aria-label={`Open ${item.caption || item.alt} in lightbox`}
                className="block w-full overflow-hidden text-left focus-visible:outline-maroon"
              >
                <div className="relative overflow-hidden bg-cream-deep">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    placeholder="blur"
                    blurDataURL={WARM_BLUR_DATA_URL}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-cream/90 px-2.5 py-1 font-caption text-[10px] tracking-[0.18em] uppercase text-ink">
                    {item.category}
                  </span>
                </div>
                {item.caption && (
                  <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-1">
                    <span className="font-serif text-lg italic text-ink">
                      {item.caption}
                    </span>
                    {item.location && (
                      <span className="shrink-0 font-caption text-[10px] tracking-wider uppercase text-ink-muted">
                        {item.location}
                      </span>
                    )}
                  </figcaption>
                )}
              </button>
            </motion.figure>
          ))}
        </div>

        <SectionCta
          promptText="Looking for pre-wedding or wedding coverage in your city?"
          shootType={activeTab === "All" ? "Wedding Photography" : activeTab}
          secondaryLabel="Watch Our Films"
          secondaryHref="#films"
        />
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
}
