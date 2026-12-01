"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { siteConfig } from "@/config/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { label: "Collage", href: "/#collage" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Films", href: "/#films" },
  { label: "Love Stories", href: "/#stories" },
  { label: "Packages", href: "/#packages" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (window.location.pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      scrollTo(href.slice(1));
      setOpen(false);
    } else {
      setOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.brand.name} home`}
          className="focus-visible:outline-maroon"
        >
          <BrandLogo compact />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-ink/80 transition-colors hover:text-maroon"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-maroon px-4 py-2 text-xs font-medium tracking-wide text-cream transition-colors hover:bg-maroon-dark sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Check Availability</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-ink/10 bg-cream px-4 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="block py-1.5 font-serif text-xl text-ink hover:text-maroon"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-5 py-3 text-sm font-medium text-cream"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
        </nav>
      )}
    </header>
  );
}
