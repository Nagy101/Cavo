"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Maximize2, Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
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

type MediaFilter = "all" | "image" | "video";

export function GalleryGrid({
  locale,
  limit,
  showFilters = true,
}: GalleryGridProps) {
  const isAr = locale === "ar";
  const [category, setCategory] = useState<"all" | GalleryCategory>("all");
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const microTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.2em]";
  const containerPad =
    "mx-auto max-w-[1680px] px-5 md:px-10 lg:px-14";

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    map.set("all", galleryItems.length);
    for (const item of galleryItems) {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    }
    return map;
  }, []);

  const displayed = useMemo(() => {
    const filtered = galleryItems.filter((item) => {
      const catMatch = category === "all" ? true : item.category === category;
      const mediaMatch =
        mediaFilter === "all" ? true : item.mediaType === mediaFilter;
      return catMatch && mediaMatch;
    });
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }, [category, mediaFilter, limit]);

  useEffect(() => {
    if (activeIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") {
        setActiveIdx((i) =>
          i === null
            ? null
            : isAr
              ? (i - 1 + displayed.length) % displayed.length
              : (i + 1) % displayed.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx((i) =>
          i === null
            ? null
            : isAr
              ? (i + 1) % displayed.length
              : (i - 1 + displayed.length) % displayed.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, displayed.length, isAr]);

  const activeItem = activeIdx !== null ? displayed[activeIdx] : null;
  const useEditorialRhythm = !limit && displayed.length >= 5;

  const getEditorialSpan = (idx: number) => {
    if (!useEditorialRhythm) return "lg:col-span-4";
    const mod = idx % 5;
    if (mod === 0) return "sm:col-span-2 lg:col-span-8";
    if (mod === 1) return "lg:col-span-4";
    return "lg:col-span-4";
  };

  const getImageAspect = (idx: number) => {
    if (!useEditorialRhythm) return "aspect-[4/3]";
    const mod = idx % 5;
    if (mod === 0) return "aspect-[16/10] lg:aspect-[16/9]";
    if (mod === 1) return "aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[300px]";
    return "aspect-[4/3]";
  };

  return (
    <div className="relative z-10">
      {/* STICKY EDITORIAL CATEGORY & MEDIA FILTER RAIL */}
      {showFilters && (
        <nav
          aria-label={isAr ? "تصنيفات المعرض" : "Gallery chapters"}
          className="sticky top-[68px] z-30 border-y border-[#151920]/10 bg-[#F5F1E8]/96 backdrop-blur-md"
        >
          <div
            className={`flex flex-col gap-2 py-0 sm:flex-row sm:items-center sm:justify-between ${containerPad}`}
          >
            <div className="cavo-no-scrollbar flex items-center gap-5 overflow-x-auto lg:gap-7">
              {galleryCategories.map((cat) => {
                const active = category === cat.id;
                const count = categoryCounts.get(cat.id) ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setCategory(cat.id);
                      setActiveIdx(null);
                    }}
                    className={`relative shrink-0 py-3.5 text-[12.5px] font-semibold transition-colors ${
                      isAr ? "tracking-normal" : "tracking-[0.03em]"
                    } ${
                      active
                        ? "text-[#151920]"
                        : "text-[#5A616D] hover:text-[#6B4E34]"
                    }`}
                  >
                    <span>{cat.label[locale]}</span>
                    <span className="ms-1.5 font-mono text-[10px] tabular-nums text-[#6B4E34]/75">
                      {count}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="gallery-cat-bar"
                        transition={{ type: "spring", duration: 0.36, bounce: 0.14 }}
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#6B4E34]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Subtle All / Photos / Films Segmented Control */}
            <div
              role="group"
              aria-label={isAr ? "نوع الوسائط" : "Media type"}
              className="mb-2.5 inline-flex shrink-0 self-start rounded-full border border-[#151920]/14 bg-[#EFE9DE]/85 p-0.5 sm:mb-0 sm:self-auto"
            >
              {(
                [
                  { id: "all", label: isAr ? "الكل" : "All", icon: null },
                  { id: "image", label: isAr ? "صور" : "Stills", icon: ImageIcon },
                  { id: "video", label: isAr ? "أفلام" : "Films", icon: Film },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = mediaFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setMediaFilter(id);
                      setActiveIdx(null);
                    }}
                    aria-pressed={active}
                    className={`relative inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold transition-colors ${
                      active
                        ? "text-[#F5F1E8]"
                        : "text-[#5A616D] hover:text-[#151920]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gallery-media-pill"
                        transition={{ type: "spring", duration: 0.32, bounce: 0.14 }}
                        className="absolute inset-0 rounded-full bg-[#151920] shadow-sm"
                      />
                    )}
                    {Icon && <Icon className="relative z-10 h-3 w-3" />}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* MUSEUM-MATTED ARCHITECTURAL GALLERY GRID */}
      <section className={`py-8 md:py-10 ${showFilters ? containerPad : ""}`}>
        {displayed.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-3xl italic text-[#151920]">
              {isAr ? "لا توجد لقطات مطابقة لهذا التصنيف." : "No frames match this filter."}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setMediaFilter("all");
              }}
              className="cavo-btn-bronze mt-5 rounded-full px-6 py-2.5 text-xs font-bold"
            >
              {isAr ? "عرض كل اللقطات" : "Show All Frames"}
            </button>
          </div>
        ) : (
          <div
            key={`${category}-${mediaFilter}`}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6"
          >
            {displayed.map((item, idx) => {
              const thumbSrc =
                item.mediaType === "video" ? item.poster ?? item.src : item.src;
              const isLead = useEditorialRhythm && idx % 5 === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor={item.mediaType === "video" ? "play" : "view"}
                  onClick={() => setActiveIdx(idx)}
                  style={{ animationDelay: `${Math.min(idx, 10) * 35}ms` }}
                  className={`cavo-card-in group flex flex-col overflow-hidden border border-[#151920]/10 bg-[#EFE9DE] p-2.5 text-start transition-all duration-300 hover:border-[#6B4E34]/45 hover:shadow-[0_26px_60px_-32px_rgba(21,25,32,0.28)] ${getEditorialSpan(
                    idx
                  )}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#DDD5C7] ${getImageAspect(
                      idx
                    )}`}
                  >
                    <Image
                      src={thumbSrc}
                      alt={item.title[locale]}
                      fill
                      priority={idx < 2}
                      sizes={
                        isLead
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {isLead && item.mediaType === "image" && (
                      <WebGLPhotoCurtain src={thumbSrc} intensity={0.8} />
                    )}

                    {/* Subtle Top-Start Frame Number / Film Tag */}
                    <div className="absolute top-3 start-3 flex items-center gap-1.5">
                      <span
                        dir="ltr"
                        className="bg-[#F5F1E8]/94 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#151920]"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {item.mediaType === "video" && (
                        <span
                          className={`inline-flex items-center gap-1 bg-[#151920]/85 px-2.5 py-0.5 text-[10px] font-bold text-[#F5F1E8] ${microTrack}`}
                        >
                          <Film className="h-2.5 w-2.5 text-[#C7A480]" />
                          <span>{isAr ? "فيلم" : "Film"}</span>
                        </span>
                      )}
                    </div>

                    {/* Hover Inspect Indicator */}
                    <span className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F1E8]/92 text-[#151920] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>

                    {/* Centered Cinema Play Button for Videos */}
                    {item.mediaType === "video" && (
                      <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F1E8]/45 bg-[#151920]/65 text-[#F5F1E8] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#6B4E34] group-hover:bg-[#6B4E34]">
                        <Play className="h-5 w-5 fill-current" />
                      </span>
                    )}
                  </div>

                  {/* Clean Architectural Museum Caption Plate Below Photo (Zero Muddy Dark Gradient!) */}
                  <div className="flex items-end justify-between gap-3 px-1.5 pt-3 pb-1">
                    <div className="min-w-0">
                      <p
                        className={`text-[10px] font-bold text-[#6B4E34] ${microTrack}`}
                      >
                        {item.venueTag[locale]}
                      </p>
                      <h3
                        className={`font-display mt-0.5 font-normal italic leading-snug text-[#151920] transition-colors group-hover:text-[#6B4E34] ${
                          isLead ? "text-2xl sm:text-[1.65rem]" : "text-xl"
                        }`}
                      >
                        {item.title[locale]}
                      </h3>
                      {isLead && (
                        <p className="mt-1 line-clamp-1 max-w-xl text-xs text-[#5A616D]">
                          {item.caption[locale]}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* DEEP NILE INK CINEMA LIGHTBOX (PORTALED WITH MOTION TRANSITION) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeItem && activeIdx !== null && (
              <motion.div
                key="gallery-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={activeItem.title[locale]}
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                onClick={() => setActiveIdx(null)}
                className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#151920]/96 p-4 text-[#F5F1E8] backdrop-blur-xl sm:p-8"
              >
                {/* Top Bar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mx-auto flex w-full max-w-6xl items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      dir="ltr"
                      className="font-mono text-xs font-semibold tabular-nums text-[#C7A480]"
                    >
                      {String(activeIdx + 1).padStart(2, "0")} /{" "}
                      {String(displayed.length).padStart(2, "0")}
                    </span>
                    <span className="h-3 w-px bg-[#F5F1E8]/20" />
                    <span
                      className={`text-[10.5px] font-bold text-[#F5F1E8]/75 ${microTrack}`}
                    >
                      {activeItem.venueTag[locale]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIdx(null)}
                    aria-label={isAr ? "إغلاق" : "Close"}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#F5F1E8]/8 text-[#F5F1E8] transition hover:border-[#C7A480] hover:bg-[#F5F1E8]/16 active:scale-95"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Center Stage with Side Controls */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx(
                        (activeIdx - 1 + displayed.length) % displayed.length
                      );
                    }}
                    aria-label={isAr ? "السابق" : "Previous"}
                    className="absolute start-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/70 text-[#F5F1E8] backdrop-blur-md transition hover:border-[#C7A480] hover:bg-[#6B4E34] active:scale-95"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                  </button>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mx-12 flex w-full max-w-4xl items-center justify-center sm:mx-16"
                  >
                    {activeItem.mediaType === "video" ? (
                      <div className="aspect-video max-h-[68vh] w-full overflow-hidden border border-[#F5F1E8]/15 bg-black">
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
                      <div className="relative h-[64vh] w-full sm:h-[68vh]">
                        <Image
                          key={activeItem.src}
                          src={activeItem.src}
                          alt={activeItem.title[locale]}
                          fill
                          sizes="90vw"
                          className="cavo-dish-reveal object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx((activeIdx + 1) % displayed.length);
                    }}
                    aria-label={isAr ? "التالي" : "Next"}
                    className="absolute end-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/70 text-[#F5F1E8] backdrop-blur-md transition hover:border-[#C7A480] hover:bg-[#6B4E34] active:scale-95"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                  </button>
                </motion.div>

                {/* Bottom Editorial Caption Plate */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mx-auto w-full max-w-2xl border-t border-[#F5F1E8]/12 pt-4 text-center"
                >
                  <h3 className="font-display text-2xl font-normal italic text-[#F5F1E8] sm:text-3xl">
                    {activeItem.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E8]/68 sm:text-sm">
                    {activeItem.caption[locale]}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
