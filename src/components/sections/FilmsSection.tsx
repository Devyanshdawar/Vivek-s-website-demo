"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";

export function FilmsSection() {
  const { films } = siteConfig;
  const [activeFilmIds, setActiveFilmIds] = useState<Record<string, boolean>>(
    {}
  );

  const activateFilm = (id: string) => {
    setActiveFilmIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="films" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
            {films.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
            {films.heading}
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-ink-muted">
            {films.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {films.items.map((film) => {
            const isActivated = Boolean(activeFilmIds[film.id]);
            const hasValidUrl =
              film.embedUrl.startsWith("http://") ||
              film.embedUrl.startsWith("https://");

            return (
              <article
                key={film.id}
                className="flex flex-col overflow-hidden rounded-sm bg-cream-card p-3 shadow-sm ring-1 ring-ink/10"
              >
                <div
                  className="relative aspect-video w-full overflow-hidden bg-ink"
                  data-cursor="play"
                >
                  {isActivated && hasValidUrl ? (
                    <iframe
                      src={film.embedUrl}
                      title={film.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <>
                      <Image
                        src={film.posterSrc}
                        alt={film.posterAlt}
                        width={1280}
                        height={720}
                        placeholder="blur"
                        blurDataURL={WARM_BLUR_DATA_URL}
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink/25 p-4 text-center">
                        {isActivated && !hasValidUrl ? (
                          <div className="max-w-xs rounded-sm bg-cream/95 p-3 text-ink shadow-md">
                            <p className="font-caption text-[11px] tracking-wider uppercase text-maroon">
                              Film Embed Slot
                            </p>
                            <p className="mt-1 font-sans text-xs text-ink-muted">
                              {film.note}
                            </p>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => activateFilm(film.id)}
                            aria-label={`Play ${film.title}`}
                            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 text-maroon shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-maroon hover:text-cream"
                          >
                            <Play
                              className="ml-0.5 h-6 w-6 fill-current"
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>
                      <span className="absolute right-3 bottom-3 rounded-full bg-ink/80 px-2.5 py-0.5 font-caption text-[10px] tracking-widest text-cream">
                        {film.duration}
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <p className="font-caption text-[11px] tracking-[0.2em] uppercase text-maroon">
                      {film.category} · {film.location}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-normal text-ink">
                      {film.title}
                    </h3>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <SectionCta
          promptText="Dreaming of a film scored to your own vows?"
          shootType="Cinematic Wedding Film"
          secondaryLabel="See Film Packages"
          secondaryHref="#packages"
        />
      </div>
    </section>
  );
}
