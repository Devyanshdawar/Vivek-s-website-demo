import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Displays the owner's supplied black-on-white logo file when available,
 * with a crisp typographic fallback matching "Vivek" script over "PICTURESQUE".
 */
export function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  const { logoImageSrc, useCustomLogoImage, name, scriptWord, capsWord } =
    siteConfig.brand;

  if (useCustomLogoImage && logoImageSrc) {
    return (
      <span
        className={`inline-flex items-center rounded-sm bg-white px-2.5 py-1 shadow-xs ring-1 ring-ink/10 ${className}`}
      >
        <Image
          src={logoImageSrc}
          alt={`${name} logo`}
          width={compact ? 112 : 148}
          height={compact ? 34 : 45}
          priority
          className="h-auto w-auto max-h-9 object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex flex-col items-center justify-center rounded-sm bg-white px-3 py-1 text-ink ring-1 ring-ink/10 ${className}`}
    >
      <span className="font-script text-2xl leading-none tracking-normal">
        {scriptWord}
      </span>
      <span className="mt-0.5 font-sans text-[9px] font-medium tracking-[0.42em] uppercase">
        {capsWord}
      </span>
    </span>
  );
}
