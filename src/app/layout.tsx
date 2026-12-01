import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Cormorant_Garamond,
  Courier_Prime,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Preloader } from "@/components/motion/Preloader";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { siteConfig } from "@/config/siteConfig";
import { getSafeSiteUrl } from "@/lib/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex",
  display: "swap",
});

const siteUrl = getSafeSiteUrl();

export const viewport: Viewport = {
  themeColor: "#F6EFE6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl.toString(),
    siteName: siteConfig.brand.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    url: siteUrl.toString(),
    telephone: siteConfig.brand.whatsappDisplay,
    email: siteConfig.brand.email,
    image: new URL(siteConfig.seo.ogImage, siteUrl).toString(),
    sameAs: [siteConfig.brand.instagramUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.brand.city,
      addressCountry: siteConfig.brand.country,
    },
    makesOffer: siteConfig.brand.services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${courier.variable} ${alexBrush.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScrollProvider>

        <Analytics />
      </body>
    </html>
  );
}
