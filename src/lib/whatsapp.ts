import { siteConfig } from "@/config/siteConfig";

/**
 * Builds a clean wa.me link with a prefilled enquiry message.
 */
export function buildWhatsAppUrl(params?: {
  shootType?: string;
  date?: string;
  customMessage?: string;
}): string {
  const number = siteConfig.brand.whatsappNumberRaw.replace(/[^\d]/g, "");

  if (params?.customMessage) {
    return `https://wa.me/${number}?text=${encodeURIComponent(params.customMessage)}`;
  }

  const shootType = params?.shootType || "[shoot type]";
  const date = params?.date || "[date]";
  const message = `Hi ${siteConfig.brand.name}, I saw your work and want to enquire about a ${shootType} on ${date}.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
