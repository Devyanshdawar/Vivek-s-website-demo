import { Check, MessageCircle, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function PackagesSection() {
  const { packages } = siteConfig;

  return (
    <section id="packages" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
            {packages.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
            {packages.heading}
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-ink-muted">
            {packages.intro}
          </p>
        </div>

        {/* 3 Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {packages.tiers.map((tier) => (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-sm p-6 transition-shadow sm:p-8 ${
                tier.featured
                  ? "bg-maroon text-cream shadow-xl ring-2 ring-gold/60"
                  : "bg-cream-card text-ink shadow-sm ring-1 ring-ink/12"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-3xl font-normal">
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 font-caption text-[10px] tracking-widest uppercase text-ink">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Popular
                    </span>
                  )}
                </div>

                <p
                  className={`mt-2 font-sans text-sm ${
                    tier.featured ? "text-cream/85" : "text-ink-muted"
                  }`}
                >
                  {tier.tagline}
                </p>

                <p
                  className={`mt-5 border-y py-3 font-serif text-2xl italic ${
                    tier.featured
                      ? "border-cream/20 text-gold"
                      : "border-ink/10 text-maroon"
                  }`}
                >
                  {tier.startingPrice}
                </p>

                <dl className="mt-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt
                      className={
                        tier.featured ? "text-cream/75" : "text-ink-muted"
                      }
                    >
                      Coverage
                    </dt>
                    <dd className="text-right font-medium">{tier.hours}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt
                      className={
                        tier.featured ? "text-cream/75" : "text-ink-muted"
                      }
                    >
                      Stills
                    </dt>
                    <dd className="text-right font-medium">
                      {tier.editedPhotos}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt
                      className={
                        tier.featured ? "text-cream/75" : "text-ink-muted"
                      }
                    >
                      Motion
                    </dt>
                    <dd className="text-right font-medium">{tier.filmOrReel}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt
                      className={
                        tier.featured ? "text-cream/75" : "text-ink-muted"
                      }
                    >
                      Delivery
                    </dt>
                    <dd className="text-right font-medium">
                      {tier.deliveryTime}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2 text-sm">
                  {tier.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.featured ? "text-gold" : "text-forest"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-current/15 pt-4">
                  <p className="font-caption text-[10px] tracking-[0.2em] uppercase opacity-75">
                    Optional Add-ons
                  </p>
                  <p className="mt-1 text-xs opacity-85">
                    {tier.addOns.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <MagneticButton
                  href={buildWhatsAppUrl({ shootType: tier.whatsappNote })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full rounded-full px-5 py-3 text-sm font-medium ${
                    tier.featured
                      ? "bg-cream text-maroon hover:bg-cream-deep"
                      : "bg-maroon text-cream hover:bg-maroon-dark"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire for {tier.name}</span>
                </MagneticButton>
              </div>
            </article>
          ))}
        </div>

        {/* Destination / Custom Quote Card */}
        <div className="mt-8 rounded-sm border border-forest/25 bg-forest p-6 text-cream shadow-md sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-caption text-xs tracking-[0.24em] uppercase text-gold">
                {packages.destinationCard.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
                {packages.destinationCard.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-cream/85 sm:text-base">
                {packages.destinationCard.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-caption text-[11px] tracking-wider uppercase text-gold">
                {packages.destinationCard.inclusions.map((inc) => (
                  <span key={inc}>• {inc}</span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <MagneticButton
                href={buildWhatsAppUrl({
                  shootType: "Destination / Custom Wedding Quote",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-cream px-6 py-3.5 text-sm font-medium text-forest hover:bg-gold hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{packages.destinationCard.ctaLabel}</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        <SectionCta
          promptText="Not sure which collection fits your ceremony schedule?"
          shootType="Custom Wedding Package Consultation"
          secondaryLabel="Send Enquiry Form"
          secondaryHref="#contact"
        />
      </div>
    </section>
  );
}
