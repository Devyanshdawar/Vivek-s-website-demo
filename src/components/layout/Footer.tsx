import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { InstagramIcon } from "@/components/icons/LineDrawIcons";
import { siteConfig } from "@/config/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const { brand, loveStories } = siteConfig;

  return (
    <footer className="border-t border-ink/15 bg-cream-deep pb-24 pt-14 text-ink sm:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <BrandLogo />
          <p className="mt-4 max-w-sm font-serif text-xl italic text-ink/90">
            “{brand.tagline}”
          </p>
          <p className="mt-2 font-sans text-sm text-ink-muted">
            Based in {brand.city} · Available for celebrations across{" "}
            {brand.country} &amp; destination venues.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-caption text-xs tracking-[0.2em] uppercase text-maroon">
            Services
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink/85">
            {brand.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <p className="mt-3 font-caption text-[11px] uppercase tracking-wider text-ink-muted">
            Featured Stories
          </p>
          <ul className="mt-1.5 space-y-1.5 text-sm">
            {loveStories.items.map((story) => (
              <li key={story.slug}>
                <Link
                  href={`/stories/${story.slug}`}
                  className="text-ink/85 underline decoration-ink/25 underline-offset-4 hover:text-maroon"
                >
                  {story.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-caption text-xs tracking-[0.2em] uppercase text-maroon">
            Connect Directly
          </h3>
          <ul className="mt-3 space-y-3 text-sm">
            <li>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-maroon hover:text-maroon-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp: {brand.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:+${brand.whatsappNumberRaw}`}
                className="inline-flex items-center gap-2 text-ink/85 hover:text-maroon"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{brand.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-2 text-ink/85 hover:text-maroon"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{brand.email}</span>
              </a>
            </li>
            <li>
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink/85 hover:text-maroon"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{brand.instagramHandle}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-start justify-between gap-2 border-t border-ink/10 px-4 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
        <p className="font-caption tracking-wider uppercase">
          Cinematic Wedding Films &amp; Photography
        </p>
      </div>
    </footer>
  );
}
