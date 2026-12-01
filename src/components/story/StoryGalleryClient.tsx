"use client";

import { useState } from "react";
import Image from "next/image";
import { ApertureTransition } from "@/components/motion/ApertureTransition";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";
import type { PhotoAsset } from "@/types/site";

export function StoryGalleryClient({ photos }: { photos: PhotoAsset[] }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [shutterCount, setShutterCount] = useState(0);

  const openAt = (idx: number) => {
    setShutterCount((c) => c + 1);
    setLightboxIdx(idx);
  };

  return (
    <>
      <ApertureTransition triggerKey={shutterCount} />
      <div className="columns-1 gap-5 space-y-5 sm:columns-2">
        {photos.map((photo, idx) => (
          <figure
            key={photo.id}
            className="group break-inside-avoid rounded-sm bg-cream-card p-3 shadow-sm ring-1 ring-ink/10"
          >
            <button
              type="button"
              onClick={() => openAt(idx)}
              data-cursor="view"
              className="block w-full text-left focus-visible:outline-maroon"
            >
              <div className="overflow-hidden bg-cream-deep">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  placeholder="blur"
                  blurDataURL={WARM_BLUR_DATA_URL}
                  sizes="(max-width: 640px) 100vw, 48vw"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              {photo.caption && (
                <figcaption className="mt-3 px-1 font-serif text-lg italic text-ink/90">
                  {photo.caption}
                </figcaption>
              )}
            </button>
          </figure>
        ))}
      </div>

      <LightboxModal
        items={photos}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
