import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { StoryGalleryClient } from "@/components/story/StoryGalleryClient";
import { siteConfig } from "@/config/siteConfig";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return siteConfig.loveStories.items.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = siteConfig.loveStories.items.find((s) => s.slug === slug);
  if (!story) return {};

  return {
    title: `${story.title} — Wedding Story`,
    description: `${story.excerpt} Captured by ${siteConfig.brand.name} in ${story.location}.`,
    openGraph: {
      title: `${story.title} | ${siteConfig.brand.name}`,
      description: story.excerpt,
      images: [{ url: story.coverSrc, width: 1200, height: 800, alt: story.coverAlt }],
    },
  };
}

export default async function LoveStoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const stories = siteConfig.loveStories.items;
  const index = stories.findIndex((s) => s.slug === slug);
  const story = stories[index];

  if (!story) {
    notFound();
  }

  const nextStory = stories[(index + 1) % stories.length];
  const hasValidFilmUrl =
    Boolean(story.filmEmbedUrl) &&
    (story.filmEmbedUrl!.startsWith("http://") ||
      story.filmEmbedUrl!.startsWith("https://"));

  return (
    <article className="bg-cream py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#stories"
          className="inline-flex items-center gap-2 font-caption text-xs tracking-[0.2em] uppercase text-ink-muted hover:text-maroon"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Love Stories</span>
        </Link>

        {/* Story Header */}
        <header className="mt-6">
          <p className="font-caption text-xs tracking-[0.24em] uppercase text-maroon">
            {story.location} · {story.date}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal text-ink sm:text-6xl">
            {story.title}
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-2xl italic text-ink/85">
            {story.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {story.services.map((svc) => (
              <span
                key={svc}
                className="rounded-full border border-ink/15 bg-cream-card px-3.5 py-1 font-caption text-[11px] tracking-wider uppercase text-ink-muted"
              >
                {svc}
              </span>
            ))}
          </div>
        </header>

        {/* Hero Cover Plate */}
        <div className="mt-8 overflow-hidden rounded-sm bg-cream-card p-3 shadow-lg ring-1 ring-ink/10">
          <Image
            src={story.coverSrc}
            alt={story.coverAlt}
            width={1200}
            height={800}
            priority
            placeholder="blur"
            blurDataURL={WARM_BLUR_DATA_URL}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Poetic Narrative */}
        <div className="mx-auto mt-10 max-w-3xl space-y-5">
          <blockquote className="border-l-2 border-maroon pl-4 font-serif text-2xl italic text-maroon">
            {story.poeticQuote}
          </blockquote>
          {story.storyParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="font-sans text-base leading-relaxed text-ink/85 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Optional Wedding Film Block */}
        {story.filmPosterSrc && (
          <section className="mt-12">
            <h2 className="font-caption text-xs tracking-[0.24em] uppercase text-maroon">
              The Wedding Film
            </h2>
            <div className="mt-3 aspect-video overflow-hidden rounded-sm bg-ink shadow-md ring-1 ring-ink/10">
              {hasValidFilmUrl ? (
                <iframe
                  src={story.filmEmbedUrl}
                  title={`${story.title} Wedding Film`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="relative h-full w-full">
                  <Image
                    src={story.filmPosterSrc}
                    alt={`${story.title} film poster`}
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/35 p-4 text-center">
                    <p className="rounded-sm bg-cream/95 px-4 py-2 font-caption text-xs tracking-wider uppercase text-ink">
                      Paste {story.title} embed URL in siteConfig.json
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Story Gallery with Lightbox */}
        <section className="mt-14">
          <h2 className="mb-6 font-caption text-xs tracking-[0.24em] uppercase text-maroon">
            Selected Story Frames (Tap to Enlarge)
          </h2>
          <StoryGalleryClient photos={story.gallery} />
        </section>

        {/* Conversion CTA + Next Story */}
        <div className="mt-16 flex flex-col justify-between gap-6 rounded-sm border border-ink/15 bg-cream-deep p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-serif text-2xl italic text-ink">
              Planning a celebration like {story.title}?
            </p>
            <p className="mt-1 font-sans text-sm text-ink-muted">
              Check availability for your dates directly on WhatsApp.
            </p>
          </div>
          <MagneticButton
            href={buildWhatsAppUrl({
              shootType: `Wedding Story (inspired by ${story.title})`,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-maroon px-6 py-3.5 text-sm font-medium text-cream hover:bg-maroon-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Check Availability</span>
          </MagneticButton>
        </div>

        {nextStory && nextStory.slug !== story.slug && (
          <div className="mt-10 flex justify-end border-t border-ink/10 pt-6">
            <Link
              href={`/stories/${nextStory.slug}`}
              className="group inline-flex items-center gap-3 text-right"
            >
              <div>
                <p className="font-caption text-[11px] tracking-[0.2em] uppercase text-ink-muted">
                  Next Story
                </p>
                <p className="font-serif text-2xl text-ink group-hover:text-maroon">
                  {nextStory.title}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 text-maroon transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
