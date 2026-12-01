"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";
import type { PhotoAsset } from "@/types/site";

interface LightboxModalProps {
  items: PhotoAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

/**
 * Keyboard-navigable and touch-swipeable editorial lightbox with AA contrast
 * and safe focus restoration.
 */
export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  const goPrev = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || items.length === 0) return;
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevActive?.focus?.();
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || activeIndex === null) return null;

  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || item.alt}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-ink/95 p-4 text-cream sm:p-8"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        if (Math.abs(delta) > 48) {
          if (delta > 0) goPrev();
          else goNext();
        }
        touchStartX.current = null;
      }}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-caption text-xs tracking-[0.25em] uppercase text-cream/75">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 bg-ink text-cream transition-colors hover:border-gold hover:text-gold"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Frame */}
      <div
        className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-0 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/80 text-cream transition-colors hover:border-gold hover:text-gold sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="relative max-h-[75vh] w-full overflow-hidden rounded-sm bg-cream-deep/10">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            placeholder="blur"
            blurDataURL={WARM_BLUR_DATA_URL}
            className="mx-auto max-h-[75vh] w-auto max-w-full object-contain"
            priority
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-0 z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/80 text-cream transition-colors hover:border-gold hover:text-gold sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption & Mobile Controls */}
      <div
        className="mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-3 sm:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center sm:text-left">
          {item.caption && (
            <p className="font-serif text-lg italic text-cream">
              {item.caption}
            </p>
          )}
          {item.location && (
            <p className="font-caption text-xs tracking-wider uppercase text-cream/70">
              {item.location}
            </p>
          )}
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="rounded-full border border-cream/30 px-4 py-1.5 font-caption text-xs uppercase text-cream"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="rounded-full border border-cream/30 px-4 py-1.5 font-caption text-xs uppercase text-cream"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
