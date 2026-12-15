"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EventPlannerForm } from "@/components/EventPlannerForm";
import { Magnetic } from "@/components/motion/Magnetic";
import { EditorialReveal } from "@/components/motion/RevealStage";
import { VirtualTour360Viewer } from "@/components/motion/VirtualTour360Viewer";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { futureFeaturesConfig } from "@/data/site";
import {
  privateYachtInquiryFormats,
  venues,
  type VenueSlug,
} from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

interface HubVenueMeta {
  vibe: Record<Locale, string>;
  peakHour: Record<Locale, string>;
}

const HUB_META: Record<VenueSlug, HubVenueMeta> = {
  "main-restaurant": {
    vibe: { en: "Sunlit & Social", ar: "مشمس وحيوي" },
    peakHour: { en: "8:00 AM – 4:00 AM", ar: "8:00 ص – 4:00 فجراً" },
  },
  boat: {
    vibe: { en: "Open-Air Nile Deck", ar: "هواء النيل المفتوح" },
    peakHour: { en: "Sunset & Nights", ar: "الغروب والسهرات" },
  },
  "private-yacht": {
    vibe: { en: "Bespoke & Private", ar: "خصوصية تامة على الماء" },
    peakHour: { en: "By Charter Inquiry", ar: "بالحجز المسبق" },
  },
  elite: {
    vibe: { en: "Candlelit & Refined", ar: "هادئ وراقٍ" },
    peakHour: { en: "Lunch – 4:00 AM", ar: "الغداء – 4:00 فجراً" },
  },
};

const LANDSCAPE_PHOTOS = new Set([
  "/media/real/nile-panorama-hd.jpg",
  "/media/hero/main-evening.jpg",
  "/media/hero/main-day.jpg",
  "/media/real/boat-arch-hd.jpg",
  "/media/real/cavo-kofta-hd.jpg",
]);

function isLandscapePhoto(src: string): boolean {
  return LANDSCAPE_PHOTOS.has(src);
}

/**
 * UNIFIED EXPERIENCES & PRIVATE EVENTS DESTINATION (/[locale]/experiences)
 * Consolidates all 4 CAVO worlds, full seating & highlight details, real HD photography,
 * Private Events & Yacht Charters, and a single clear Reserve flow — zero duplicate pages or repeated grids.
 */
export function ExperiencesInteractiveHub({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const searchParams = useSearchParams();
  const venueParam = searchParams.get("venue");

  // Always initialize from index 0 to match static SSR HTML cleanly (zero React #418 hydration mismatch),
  // then sync any ?venue= query param immediately after mount.
  const [activeIdx, setActiveIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [selectedSeatingId, setSelectedSeatingId] = useState(
    venues[0]?.seatingOptions[0]?.id ?? ""
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [plannerOpen, setPlannerOpen] = useState(false);

  const activeVenue = venues[activeIdx] ?? venues[0];
  const photos = activeVenue.gallery;
  const activePhoto = photos[photoIdx % photos.length] ?? photos[0];
  const activeMeta = HUB_META[activeVenue.slug];

  const selectedSeating =
    activeVenue.seatingOptions.find((s) => s.id === selectedSeatingId) ??
    activeVenue.seatingOptions[0];

  const selectVenue = (idx: number) => {
    const next = venues[idx] ?? venues[0];
    setActiveIdx(idx);
    setPhotoIdx(0);
    setSelectedSeatingId(next.seatingOptions[0]?.id ?? "");
  };

  // Sync ?venue= query param and #private-events hash cleanly after hydration
  useEffect(() => {
    if (venueParam) {
      const idx = venues.findIndex((v) => v.slug === venueParam);
      if (idx >= 0) {
        setActiveIdx(idx);
        setPhotoIdx(0);
        setSelectedSeatingId(venues[idx].seatingOptions[0]?.id ?? "");
      }
    }
    if (typeof window !== "undefined" && window.location.hash === "#private-events") {
      setPlannerOpen(true);
    }
  }, [venueParam]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === "ArrowDown" && !lightboxOpen) {
        e.preventDefault();
        selectVenue((activeIdx + 1) % venues.length);
      } else if (e.key === "ArrowUp" && !lightboxOpen) {
        e.preventDefault();
        selectVenue((activeIdx - 1 + venues.length) % venues.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lightboxOpen]);

  const seatingNote = selectedSeating ? selectedSeating.label[locale] : undefined;

  const eyebrowTrack = isAr ? "" : "uppercase tracking-[0.26em]";
  const btnTrack = isAr ? "" : "uppercase tracking-[0.2em]";

  return (
    <div className="bg-[#F5F1E8] text-[#151920]">
      {/* SECTION 1 — UNIFIED 4-WORLD INTERACTIVE STAGE + FULL DETAILS */}
      <section className="relative pt-24 pb-14 md:pt-28 md:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1680px] grid-cols-6 px-6 md:grid md:px-10 lg:px-14"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-s border-[#151920]/[0.06] last:border-e"
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          {/* Clean Editorial Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#151920]/12 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                {isAr
                  ? "تجارب كافو والمناسبات الخاصة · مركب نايل سيتي"
                  : "EXPERIENCES & PRIVATE EVENTS · NILE CITY BOAT"}
              </p>
              <h1 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#151920] sm:text-5xl lg:text-6xl">
                {isAr ? "أربعة عوالم على النيل." : "Four Worlds on the Nile."}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#private-events"
                className={`cavo-btn-ink-outline inline-flex h-10 items-center gap-2 rounded-full px-5 text-[11px] font-bold ${btnTrack}`}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#6B4E34]" />
                <span>{isAr ? "المناسبات الخاصة واليخوت" : "Private Events & Yachts"}</span>
              </a>
              <Link
                href={localePath(locale, "menu")}
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6B4E34] transition hover:text-[#151920] ${btnTrack}`}
              >
                <span>{isAr ? "تصفح المنيو" : "Browse Menu"}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>

          {/* SPLIT STAGE: LEFT 5-COL SELECTOR & DETAILS | RIGHT 7-COL REAL HD GALLERY */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* LEFT 5 COLS */}
            <div className="flex flex-col lg:col-span-5">
              {/* Mobile Pill Switcher */}
              <div className="cavo-no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 lg:hidden">
                {venues.map((v, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <button
                      key={v.slug}
                      type="button"
                      onClick={() => selectVenue(idx)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                        isCurrent
                          ? "border-[#151920] bg-[#151920] text-[#F5F1E8]"
                          : "border-[#151920]/18 bg-[#EFE9DE] text-[#151920]"
                      }`}
                    >
                      <span dir="ltr" className="font-mono text-[10px] text-[#C7A480]">
                        {v.number}
                      </span>
                      <span>{v.name[locale]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop 4-World Selector */}
              <div className="hidden divide-y divide-[#151920]/12 border-y border-[#151920]/12 lg:block">
                {venues.map((venue, idx) => {
                  const isCurrent = idx === activeIdx;
                  const meta = HUB_META[venue.slug];
                  return (
                    <button
                      key={venue.slug}
                      type="button"
                      onClick={() => selectVenue(idx)}
                      aria-pressed={isCurrent}
                      className={`group relative flex w-full items-center justify-between px-5 py-3.5 text-start transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#EFE9DE] ps-7"
                          : "bg-transparent hover:bg-[#EFE9DE]/45"
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="hub-active-bar"
                          transition={{ type: "spring", duration: 0.36, bounce: 0.12 }}
                          aria-hidden="true"
                          className="absolute inset-y-0 start-0 w-[3px] bg-[#6B4E34]"
                        />
                      )}

                      <div className="flex items-baseline gap-3.5">
                        <span
                          dir="ltr"
                          className={`font-mono text-xs tabular-nums ${
                            isCurrent ? "text-[#6B4E34]" : "text-[#5A616D]"
                          }`}
                        >
                          {venue.number}
                        </span>
                        <div>
                          <span
                            className={`font-display block text-2xl italic transition-colors ${
                              isCurrent
                                ? "text-[#151920]"
                                : "text-[#151920]/65 group-hover:text-[#151920]"
                            }`}
                          >
                            {venue.name[locale]}
                          </span>
                          <span className="mt-0.5 block text-[10.5px] font-semibold text-[#6B4E34]">
                            {venue.role[locale]}
                          </span>
                        </div>
                      </div>

                      <span className="hidden text-[11px] text-[#5A616D] xl:inline">
                        {meta.vibe[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* ACTIVE VENUE COMPLETE DOSSIER + SEATING PICKER + SINGLE RESERVE FLOW */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVenue.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 space-y-5 border border-[#151920]/10 bg-[#EFE9DE]/80 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#6B4E34]">
                    <span>
                      {activeVenue.number} · {activeMeta.vibe[locale]}
                    </span>
                    <span className="tabular-nums text-[#5A616D]">
                      {activeMeta.peakHour[locale]}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-3xl font-normal italic text-[#151920]">
                      {activeVenue.name[locale]}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A616D]">
                      {activeVenue.fullStory[locale]}
                    </p>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 border-t border-[#151920]/10 pt-4 text-xs text-[#151920]/85">
                    {activeVenue.highlights[locale].slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4E34]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Seating Preference Picker */}
                  <div className="border-t border-[#151920]/10 pt-4">
                    <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                      {isAr ? "اختر الجلسة المفضلة قبل الحجز" : "Preferred Setting"}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeVenue.seatingOptions.map((option) => {
                        const active = option.id === selectedSeating?.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelectedSeatingId(option.id)}
                            aria-pressed={active}
                            className={`relative overflow-hidden border px-3 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#6B4E34] text-[#F5F1E8]"
                                : "border-[#151920]/15 bg-[#F5F1E8] text-[#151920]/80 hover:border-[#6B4E34]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="unified-seating-pill"
                                transition={{ type: "spring", duration: 0.34, bounce: 0.14 }}
                                className="absolute inset-0 bg-[#6B4E34]"
                              />
                            )}
                            <span className="relative z-10">{option.label[locale]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Single Clear Booking Action after reviewing details */}
                  <div className="border-t border-[#151920]/10 pt-5">
                    <Magnetic>
                      <button
                        type="button"
                        data-cursor="reserve"
                        onClick={() =>
                          openCavoReserve(activeVenue.slug, seatingNote)
                        }
                        className={`cavo-btn-bronze inline-flex h-12 items-center gap-2 rounded-full px-8 text-[11px] font-bold ${btnTrack}`}
                      >
                        <span>
                          {isAr ? "احجز هذه التجربة" : "Reserve This Experience"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                      </button>
                    </Magnetic>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT 7 COLS: LIVE REAL HD PHOTO STAGE + WEBGL SHADER */}
            <div className="flex flex-col border border-[#151920]/12 bg-[#151920] p-4 text-[#F5F1E8] sm:p-5 lg:sticky lg:top-24 lg:col-span-7">
              <div
                data-cursor="view"
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#101319] sm:min-h-[440px]"
              >
                {isLandscapePhoto(activePhoto.src) ? (
                  <div
                    key={activePhoto.src}
                    className="cavo-content-in absolute inset-0"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt[locale]}
                      fill
                      priority
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover object-center"
                    />
                    <WebGLPhotoCurtain src={activePhoto.src} intensity={0.85} />
                  </div>
                ) : (
                  (() => {
                    const companion =
                      photos.find(
                        (p, i) =>
                          i !== photoIdx % photos.length &&
                          !isLandscapePhoto(p.src)
                      ) ?? photos[(photoIdx + 1) % photos.length];
                    return (
                      <div
                        key={activePhoto.src}
                        className="cavo-content-in absolute inset-0 grid grid-cols-2 gap-2 bg-[#151920]"
                      >
                        <div className="relative h-full w-full overflow-hidden">
                          <Image
                            src={activePhoto.src}
                            alt={activePhoto.alt[locale]}
                            fill
                            priority
                            quality={90}
                            sizes="(max-width: 1024px) 50vw, 28vw"
                            className="object-cover object-center"
                          />
                        </div>
                        <div className="relative h-full w-full overflow-hidden">
                          <Image
                            src={companion.src}
                            alt={companion.alt[locale]}
                            fill
                            quality={88}
                            sizes="(max-width: 1024px) 50vw, 28vw"
                            className="object-cover object-center opacity-90"
                          />
                        </div>
                      </div>
                    );
                  })()
                )}

                <div className="absolute top-3.5 start-3.5 z-10 flex items-center gap-2 bg-[#151920]/85 px-3 py-1.5 text-[10.5px] font-bold text-[#F5F1E8]">
                  <span dir="ltr" className="font-mono text-[#C7A480]">
                    {activeVenue.number}
                  </span>
                  <span>{activeVenue.name[locale]}</span>
                </div>

                <div className="absolute top-3.5 end-3.5 z-10 flex items-center gap-2">
                  <span
                    dir="ltr"
                    className="bg-[#151920]/85 px-2.5 py-1 font-mono text-[10px] tabular-nums text-[#C7A480]"
                  >
                    {String((photoIdx % photos.length) + 1).padStart(2, "0")} /{" "}
                    {String(photos.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={isAr ? "عرض بملء الشاشة" : "Fullscreen"}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/80 text-[#F5F1E8] transition hover:border-[#C7A480]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setPhotoIdx((p) => (p - 1 + photos.length) % photos.length)
                  }
                  aria-label={isAr ? "الصورة السابقة" : "Previous photo"}
                  className="absolute start-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/75 text-[#F5F1E8] transition hover:border-[#C7A480] hover:bg-[#151920]"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((p) => (p + 1) % photos.length)}
                  aria-label={isAr ? "الصورة التالية" : "Next photo"}
                  className="absolute end-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/75 text-[#F5F1E8] transition hover:border-[#C7A480] hover:bg-[#151920]"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>

              {/* Thumbnail Strip + Caption */}
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[#F5F1E8]/12 pt-4 sm:flex-row sm:items-center">
                <p className="line-clamp-1 text-xs text-[#F5F1E8]/75">
                  {activePhoto.alt[locale]}
                </p>

                <div className="flex shrink-0 items-center gap-2 overflow-x-auto">
                  {photos.map((photo, idx) => {
                    const isThumbActive = idx === photoIdx % photos.length;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        aria-label={`Photo ${idx + 1}`}
                        className={`relative h-12 w-16 shrink-0 overflow-hidden border transition ${
                          isThumbActive
                            ? "border-[#C7A480] opacity-100"
                            : "border-[#F5F1E8]/15 opacity-55 hover:opacity-90"
                        }`}
                      >
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover object-center"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* OPTIONAL 360° REAL TOUR SLOT (activates automatically when configured in site.ts) */}
          {futureFeaturesConfig.virtualTour360.enabled &&
            futureFeaturesConfig.virtualTour360.supportedVenues.includes(
              activeVenue.slug
            ) &&
            (futureFeaturesConfig.virtualTour360.providerUrl ||
              futureFeaturesConfig.virtualTour360.panoramas?.[
                activeVenue.slug
              ]) && (
              <div className="mt-10 border-t border-[#151920]/12 pt-8">
                <p className={`mb-4 text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                  {isAr ? "جولة افتراضية حقيقية 360°" : "REAL 360° VIRTUAL TOUR"}
                </p>
                <VirtualTour360Viewer
                  locale={locale}
                  venueLabel={activeVenue.name[locale]}
                  providerUrl={futureFeaturesConfig.virtualTour360.providerUrl}
                  panoramaUrl={
                    futureFeaturesConfig.virtualTour360.panoramas?.[
                      activeVenue.slug
                    ]
                  }
                  className="h-[380px] sm:h-[460px]"
                />
              </div>
            )}
        </div>
      </section>

      {/* SECTION 2 — INTEGRATED PRIVATE EVENTS & YACHT CHARTERS (NO SEPARATE REDUNDANT PAGE NEEDED) */}
      <section
        id="private-events"
        className="relative scroll-mt-24 border-t border-[#151920]/10 bg-[#EFE9DE]/80 py-14 md:py-18"
      >
        <div className="mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          <EditorialReveal className="flex flex-col justify-between gap-4 border-b border-[#151920]/12 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                {isAr
                  ? "المناسبات الخاصة وحجز اليخوت · من 2 إلى 250 ضيف"
                  : "PRIVATE EVENTS & YACHT CHARTERS · 2 TO 250 GUESTS"}
              </p>
              <h2 className="font-display mt-2 text-3xl font-normal italic text-[#151920] sm:text-4xl lg:text-5xl">
                {isAr
                  ? "احتفل بمناسبتك الخاصة على النيل."
                  : "Celebrate Privately on the Nile."}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setPlannerOpen((v) => !v)}
              aria-expanded={plannerOpen}
              className={`cavo-btn-bronze inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-7 text-[11px] font-bold ${btnTrack}`}
            >
              <span>
                {plannerOpen
                  ? isAr
                    ? "إخفاء نموذج المناسبات"
                    : "Hide Event Planner"
                  : isAr
                    ? "خطّط لمناسبتك الخاصة"
                    : "Plan Your Private Event"}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  plannerOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </EditorialReveal>

          {/* 3 Curated Celebration Formats */}
          <EditorialReveal className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {privateYachtInquiryFormats.map((fmt, idx) => (
              <div
                key={fmt.id}
                className="flex flex-col justify-between border border-[#151920]/10 bg-[#F5F1E8] p-6 transition-all duration-300 hover:border-[#6B4E34]/45"
              >
                <div>
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-bold tabular-nums text-[#6B4E34]"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-normal italic text-[#151920]">
                    {fmt.name[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A616D]">
                    {fmt.subtitle[locale]}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#151920]/10 pt-4 text-xs text-[#151920]/85">
                    {fmt.suggestedFocus[locale].map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4E34]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openCavoReserve("private-yacht", fmt.name[locale])}
                  className={`mt-5 inline-flex items-center gap-1.5 border-t border-[#151920]/10 pt-4 text-[11px] font-bold text-[#6B4E34] transition hover:text-[#151920] ${btnTrack}`}
                >
                  <span>{isAr ? "احجز هذا التنسيق" : "Book This Format"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </button>
              </div>
            ))}
          </EditorialReveal>

          {/* Expandable Full Event Brief Form (on-demand only so page stays serene & uncluttered) */}
          <AnimatePresence initial={false}>
            {plannerOpen && (
              <motion.div
                key="event-planner-collapse"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-8 border-t border-[#151920]/12 pt-8">
                  <EventPlannerForm locale={locale} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FULLSCREEN PHOTO LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="hub-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt[locale]}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#151920]/96 p-4 text-[#F5F1E8] backdrop-blur-xl sm:p-8"
          >
            <div className="mb-4 flex w-full max-w-5xl items-center justify-between">
              <span dir="ltr" className="font-mono text-xs tabular-nums text-[#C7A480]">
                {String((photoIdx % photos.length) + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={isAr ? "إغلاق" : "Close"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8] transition hover:border-[#C7A480]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[74vh] w-full max-w-5xl items-center justify-center"
            >
              <button
                type="button"
                onClick={() =>
                  setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)
                }
                aria-label={isAr ? "السابق" : "Previous"}
                className="absolute start-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/80 text-[#F5F1E8] transition hover:border-[#C7A480]"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              <div className="relative h-full w-full px-14">
                <Image
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt[locale]}
                  fill
                  sizes="90vw"
                  className="cavo-dish-reveal object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setPhotoIdx((i) => (i + 1) % photos.length)}
                aria-label={isAr ? "التالي" : "Next"}
                className="absolute end-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/80 text-[#F5F1E8] transition hover:border-[#C7A480]"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>
            <p className="mt-4 max-w-2xl text-center text-xs text-[#F5F1E8]/75 sm:text-sm">
              {activePhoto.alt[locale]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
