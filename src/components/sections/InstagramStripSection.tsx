import Image from "next/image";
import { InstagramIcon } from "@/components/icons/LineDrawIcons";
import { siteConfig } from "@/config/siteConfig";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";

export function InstagramStripSection() {
  const { instagramStrip, brand } = siteConfig;

  return (
    <section
      id="instagram"
      className="border-t border-ink/10 bg-cream py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
              {instagramStrip.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-ink sm:text-4xl">
              {instagramStrip.heading}
            </h2>
          </div>

          <a
            href={brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-cream-card px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-ink transition-colors hover:border-maroon hover:text-maroon"
          >
            <InstagramIcon className="h-4 w-4 text-maroon" />
            <span>{instagramStrip.ctaLabel}</span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {instagramStrip.tiles.map((tile) => (
            <a
              key={tile.id}
              href={tile.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className="group relative aspect-[4/5] overflow-hidden rounded-xs bg-cream-deep ring-1 ring-ink/10"
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                width={900}
                height={1125}
                placeholder="blur"
                blurDataURL={WARM_BLUR_DATA_URL}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="font-caption text-[10px] tracking-wider uppercase text-cream">
                  {tile.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
