import { siteConfig } from "@/config/siteConfig";

/**
 * Returns a valid URL for metadataBase, sitemap, and robots even while
 * siteConfig.seo.siteUrl contains a bracketed placeholder.
 */
export function getSafeSiteUrl(): URL {
  const raw = siteConfig.seo.siteUrl;
  if (raw && !raw.includes("[") && !raw.includes("]")) {
    try {
      return new URL(raw);
    } catch {
      // Fallback below
    }
  }
  return new URL("https://vivekpicturesque.example.com");
}
