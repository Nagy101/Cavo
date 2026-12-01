"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import type { Locale } from "@/lib/i18n";

interface GalleryGridProps {
  locale: Locale;
  limit?: number;
  showFilters?: boolean;
}

export function GalleryGrid({
  locale,
  limit,
  showFilters = true,
}: GalleryGridProps) {
  const [category, setCategory] = useState<"all" | GalleryCategory>("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const items = galleryItems.filter((item) =>
    category === "all" ? true : item.category === category
  );
  const displayed = typeof limit === "number" ? items.slice(0, limit) : items;

  useEffect(() => {
    if (activeIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((i) => (i === null ? null : (i + 1) % displayed.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + displayed.length) % displayed.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, displayed.length]);

  const activeItem = activeIdx !== null ? displayed[activeIdx] : null;

  return (
    <div>
      {showFilters && (
        <div className="mb-10 flex flex-wrap gap-2">
          {galleryCategories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategory(cat.id);
                  setActiveIdx(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                    : "border-white/12 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {cat.label[locale]}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((item, idx) => {
          const thumbSrc = item.mediaType === "video" ? item.poster ?? item.src : item.src;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative aspect-[4/3.2] overflow-hidden rounded-3xl border border-white/10 bg-[#17120e] text-start"
            >
              <Image
                src={thumbSrc}
                alt={item.title[locale]}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-107"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b09]/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />

              {item.mediaType === "video" && (
                <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-[#dfbe8d] backdrop-blur-md transition group-hover:scale-110 group-hover:bg-[#dfbe8d] group-hover:text-[#140e0a]">
                  <Play className="h-5 w-5 fill-current" />
                </span>
              )}

              <div className="absolute inset-x-5 bottom-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#dfbe8d]">
                  {item.venueTag[locale]}
                </p>
                <p className="font-display mt-0.5 text-xl italic text-white">
                  {item.title[locale]}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Cinema Lightbox */}
      {activeItem && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/94 p-4 backdrop-blur-xl sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIdx(null)}
            aria-label="Close"
            className="absolute top-6 end-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx - 1 + displayed.length) % displayed.length);
            }}
            aria-label="Previous"
            className="absolute start-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 sm:start-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-5xl flex-col items-center gap-4"
          >
            {activeItem.mediaType === "video" ? (
              <div className="aspect-video max-h-[75vh] w-full overflow-hidden rounded-2xl bg-black">
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  autoPlay
                  muted
                  playsInline
                  controls
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="relative h-[74vh] w-full">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title[locale]}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>
            )}
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#dfbe8d]">
                {activeItem.venueTag[locale]}
              </p>
              <p className="font-display text-2xl italic text-white">
                {activeItem.title[locale]}
              </p>
              <p className="mt-1 max-w-xl text-xs text-white/60">
                {activeItem.caption[locale]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx + 1) % displayed.length);
            }}
            aria-label="Next"
            className="absolute end-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 sm:end-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
