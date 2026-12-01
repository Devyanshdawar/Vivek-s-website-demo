"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";

export function TestimonialsAndFaqSection() {
  const { testimonials, faq } = siteConfig;
  const [openId, setOpenId] = useState<string | null>(
    faq.items[0]?.id ?? null
  );

  return (
    <>
      {/* Testimonials Section (clearly marks placeholder quotes until real ones are added) */}
      <section
        id="testimonials"
        className="border-t border-ink/10 bg-cream-deep/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
                {testimonials.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
                {testimonials.heading}
              </h2>
            </div>
            {testimonials.items.some((t) => t.isPlaceholder) && (
              <p className="rounded-full border border-gold/60 bg-cream-card px-4 py-1.5 font-caption text-[11px] tracking-wider uppercase text-ink-muted">
                {testimonials.note}
              </p>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.items.map((item) => (
              <blockquote
                key={item.id}
                className={`flex flex-col justify-between rounded-sm p-6 shadow-xs ${
                  item.isPlaceholder
                    ? "border border-dashed border-ink/25 bg-cream-card/75"
                    : "bg-cream-card ring-1 ring-ink/10"
                }`}
              >
                <div>
                  {item.isPlaceholder && (
                    <span className="mb-3 inline-block rounded-full bg-gold/20 px-2.5 py-0.5 font-caption text-[10px] tracking-widest uppercase text-maroon">
                      Placeholder — Awaiting Real Quote
                    </span>
                  )}
                  <p className="font-serif text-xl leading-relaxed italic text-ink/90">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-sans text-sm font-medium text-ink">
                    {item.couple}
                  </p>
                  <p className="font-caption text-[11px] tracking-wider uppercase text-ink-muted">
                    {item.eventType} · {item.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
              {faq.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
              {faq.heading}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-2 text-left focus-visible:outline-maroon"
                  >
                    <span className="font-serif text-xl font-normal text-ink sm:text-2xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-maroon transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`panel-${item.id}`}
                      className="pt-2 pb-3 pr-8 font-sans text-sm leading-relaxed text-ink-muted sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <SectionCta
            promptText="Have another question about dates, travel, or deliverables?"
            shootType="Wedding Enquiry"
            secondaryLabel="Ask via Contact Form"
            secondaryHref="#contact"
          />
        </div>
      </section>
    </>
  );
}
