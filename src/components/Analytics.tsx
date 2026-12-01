import Script from "next/script";
import { siteConfig } from "@/config/siteConfig";

/**
 * Analytics-ready wrapper supporting Google Analytics 4 and Plausible.
 * Scripts only inject when real (non-placeholder) IDs are provided in siteConfig.json.
 */
export function Analytics() {
  const { ga4MeasurementId, plausibleDomain } = siteConfig.analytics;

  const hasGa4 =
    Boolean(ga4MeasurementId) &&
    !ga4MeasurementId.includes("[") &&
    ga4MeasurementId.startsWith("G-");

  const hasPlausible =
    Boolean(plausibleDomain) &&
    !plausibleDomain.includes("[") &&
    plausibleDomain.includes(".");

  return (
    <>
      {hasGa4 && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ga4MeasurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {hasPlausible && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
