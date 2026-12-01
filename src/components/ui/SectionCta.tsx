import { ArrowUpRight, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface SectionCtaProps {
  promptText: string;
  shootType?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * Conversion strip placed after every major section so couples can enquire
 * on WhatsApp or jump straight to packages/contact without scrolling back up.
 */
export function SectionCta({
  promptText,
  shootType = "Wedding Photography & Film",
  secondaryLabel = "View Packages",
  secondaryHref = "#packages",
}: SectionCtaProps) {
  return (
    <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/12 pt-7 sm:flex-row sm:items-center">
      <p className="font-serif text-xl italic text-ink/85 sm:text-2xl">
        {promptText}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <MagneticButton
          href={buildWhatsAppUrl({ shootType })}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-maroon px-5 py-2.5 text-sm font-medium text-cream shadow-sm hover:bg-maroon-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Check Date on WhatsApp</span>
        </MagneticButton>
        {secondaryHref && (
          <MagneticButton
            href={secondaryHref}
            className="rounded-full border border-ink/25 bg-cream-card px-5 py-2.5 text-sm font-medium text-ink hover:border-maroon hover:text-maroon"
          >
            <span>{secondaryLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        )}
      </div>
    </div>
  );
}
