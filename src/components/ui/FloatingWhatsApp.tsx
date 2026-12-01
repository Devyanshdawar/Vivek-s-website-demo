"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Sticky mobile-first WhatsApp conversion button with prefilled shoot-type & date template.
 */
export function FloatingWhatsApp() {
  return (
    <div className="fixed right-4 bottom-4 z-30 sm:right-6 sm:bottom-6">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Enquire with ${siteConfig.brand.name} on WhatsApp`}
        className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-4 py-3 text-sm font-medium text-cream shadow-lg ring-1 ring-gold/40 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-maroon focus-visible:outline-maroon"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75 motion-reduce:hidden" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
        </span>
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="sm:hidden">WhatsApp Us</span>
        <span className="hidden sm:inline">Enquire on WhatsApp</span>
      </a>
    </div>
  );
}
