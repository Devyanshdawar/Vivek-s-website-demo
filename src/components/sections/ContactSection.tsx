"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { InstagramIcon } from "@/components/icons/LineDrawIcons";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { siteConfig } from "@/config/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FormState {
  name: string;
  phone: string;
  eventType: string;
  date: string;
  venueCity: string;
  budget: string;
  message: string;
}

export function ContactSection() {
  const { contact, contactForm, brand } = siteConfig;

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    eventType: contactForm.eventTypes[0] ?? "Wedding Photography + Film",
    date: "",
    venueCity: "",
    budget: contactForm.budgetOptions[0] ?? "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEndpointConfigured =
    contactForm.provider === "web3forms"
      ? Boolean(contactForm.web3formsAccessKey) &&
        !contactForm.web3formsAccessKey.includes("[")
      : contactForm.endpoint.startsWith("https://") &&
        !contactForm.endpoint.includes("[");

  const dynamicWhatsAppHref = buildWhatsAppUrl({
    shootType: form.eventType || "[shoot type]",
    date: form.date || "[date]",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!form.name.trim() || !form.phone.trim()) {
      setErrorMsg("Please enter your name and phone / WhatsApp number.");
      return;
    }

    if (!isEndpointConfigured) {
      // Graceful fallback when Formspree/Web3Forms placeholder hasn't been swapped yet
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        contactForm.provider === "web3forms"
          ? {
              access_key: contactForm.web3formsAccessKey,
              subject: `New Enquiry from ${form.name} (${form.eventType})`,
              ...form,
            }
          : form;

      const endpoint =
        contactForm.provider === "web3forms"
          ? "https://api.web3forms.com/submit"
          : contactForm.endpoint;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Could not submit enquiry.");
      }
      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Something went wrong sending the form. Please tap WhatsApp below for an instant reply."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-ink/10 bg-cream-deep py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels Column */}
          <div className="lg:col-span-5">
            <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
              {contact.heading}
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-ink-muted">
              {contact.intro}
            </p>

            <div className="mt-7">
              <MagneticButton
                href={dynamicWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full bg-forest px-6 py-4 text-sm font-medium text-cream shadow-md hover:bg-maroon sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp (Prefilled)</span>
              </MagneticButton>
            </div>

            <dl className="mt-8 space-y-4 border-t border-ink/12 pt-6 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-maroon" aria-hidden="true" />
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a
                    href={`tel:+${brand.whatsappNumberRaw}`}
                    className="font-medium text-ink hover:text-maroon"
                  >
                    {brand.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-maroon" aria-hidden="true" />
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    href={`mailto:${brand.email}`}
                    className="text-ink/85 hover:text-maroon"
                  >
                    {brand.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-center gap-3">
                <InstagramIcon className="h-4 w-4 text-maroon" />
                <dt className="sr-only">Instagram</dt>
                <dd>
                  <a
                    href={brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink/85 hover:text-maroon"
                  >
                    {brand.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm bg-cream-card p-6 shadow-md ring-1 ring-ink/10 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-forest"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-serif text-3xl text-ink">
                    Thank you, {form.name || "friend"}.
                  </h3>
                  <p className="mx-auto mt-2 max-w-md font-sans text-sm leading-relaxed text-ink-muted">
                    {isEndpointConfigured
                      ? "Your enquiry has been received. Expect a personal reply shortly."
                      : "Form preview complete (configure your Formspree/Web3Forms key in siteConfig.json to enable email delivery). You can also send these exact details directly on WhatsApp right now:"}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl({
                        customMessage: `Hi ${brand.name}, I'm ${form.name} (${form.phone}). Enquiring about ${form.eventType} on ${form.date || "[date]"} at ${form.venueCity || "[venue/city]"}. Budget: ${form.budget}. ${form.message}`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-medium text-cream hover:bg-maroon-dark"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-ink/25 px-5 py-3 text-sm font-medium text-ink hover:border-maroon"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                      >
                        Your Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="e.g., Partner A & Partner B"
                        className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enq-type"
                        className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                      >
                        Event / Shoot Type
                      </label>
                      <select
                        id="enq-type"
                        value={form.eventType}
                        onChange={(e) =>
                          setForm({ ...form, eventType: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                      >
                        {contactForm.eventTypes.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enq-date"
                        className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                      >
                        Event Date(s)
                      </label>
                      <input
                        id="enq-date"
                        type="date"
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enq-venue"
                        className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                      >
                        Venue / City
                      </label>
                      <input
                        id="enq-venue"
                        type="text"
                        value={form.venueCity}
                        onChange={(e) =>
                          setForm({ ...form, venueCity: e.target.value })
                        }
                        placeholder="Venue name or city"
                        className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enq-budget"
                        className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                      >
                        Estimated Budget
                      </label>
                      <select
                        id="enq-budget"
                        value={form.budget}
                        onChange={(e) =>
                          setForm({ ...form, budget: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-maroon focus:outline-none"
                      >
                        {contactForm.budgetOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-message"
                      className="block font-caption text-[11px] tracking-[0.18em] uppercase text-ink"
                    >
                      Tell us about your celebrations
                    </label>
                    <textarea
                      id="enq-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Ceremonies, vibe, or anything special you are planning..."
                      className="mt-1.5 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xs bg-maroon/10 px-3 py-2 text-xs font-medium text-maroon"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <MagneticButton
                      type="submit"
                      className="rounded-full bg-maroon px-7 py-3.5 text-sm font-medium text-cream shadow-sm hover:bg-maroon-dark"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {submitting ? "Sending..." : "Check Date Availability"}
                      </span>
                    </MagneticButton>

                    <span className="font-caption text-[11px] tracking-wider uppercase text-ink-muted">
                      Replies within a few hours
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
