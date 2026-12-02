"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { buildWhatsAppUrl } from "@/data/site";
import { venues, type VenueSlug } from "@/data/venues";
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
 * PAGE 2A — INTERACTIVE 1-SCREEN EXPERIENCES DISCOVERY STAGE (/[locale]/experiences)
 * Zero redundant scrolling: explore all 4 CAVO worlds, browse each venue's live HD photo filmstrip,
 * compare atmospheres, and reserve or enter any venue in 1 click.
 */
export function ExperiencesInteractiveHub({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [activeIdx, setActiveIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);

  const activeVenue = venues[activeIdx] ?? venues[0];
  const photos = activeVenue.gallery;
  const activePhoto = photos[photoIdx % photos.length] ?? photos[0];
  const activeMeta = HUB_META[activeVenue.slug];

  const selectVenue = (idx: number) => {
    setActiveIdx(idx);
    setPhotoIdx(0);
  };

  // Smooth keyboard navigation across the 4 worlds (Up/Down) and photos (Left/Right)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % venues.length);
        setPhotoIdx(0);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + venues.length) % venues.length);
        setPhotoIdx(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const waHref = buildWhatsAppUrl(
    activeVenue.whatsappDigits,
    isAr
      ? `مرحباً فريق ${activeVenue.name.ar}، أرغب في الاستفسار عن الحجز.`
      : `Hello ${activeVenue.name.en} team, I would like to inquire about a reservation.`
  );

  return (
    <div className="bg-[#F5F1E8] text-[#151920]">
      {/* MAIN INTERACTIVE DISCOVERY STAGE (FITS CLEANLY IN 1 DESKTOP SCREEN — ZERO SCROLL FATIGUE!) */}
      <section className="relative pt-24 pb-12 md:pt-28 md:pb-14">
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
          {/* Compact Top Editorial Header */}
          <div className="flex flex-col justify-between gap-3 border-b border-[#151920]/12 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                {isAr
                  ? "01 / اكتشف وجهات كافو التفاعلية"
                  : "01 / INTERACTIVE COLLECTION · NILE CITY BOAT"}
              </p>
              <h1 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#151920] sm:text-5xl lg:text-6xl">
                {isAr ? "أربع تجارب على النيل." : "Four Nile Experiences."}
              </h1>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#5A616D] sm:text-sm">
              {isAr
                ? "اختر أي تجربة لتستعرض صورها وأجواءها فوراً — بدون سكرول طويل."
                : "Select any world below to preview its atmosphere, real photography, and concierge line instantly."}
            </p>
          </div>

          {/* SPLIT INTERACTIVE STAGE: LEFT 5-COL WORLD SELECTOR | RIGHT 7-COL LIVE GALLERY STAGE */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* LEFT 5 COLS: 4 INTERACTIVE VENUE SELECTOR ROWS + LIVE ACTIVE ACTIONS */}
            <div className="flex flex-col justify-between lg:col-span-5">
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
                      <span className="font-mono text-[10px] text-[#C7A480]">
                        {v.number}
                      </span>
                      <span>{v.name[locale]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Interactive Selector List */}
              <div className="hidden divide-y divide-[#151920]/12 border-y border-[#151920]/12 lg:block">
                {venues.map((venue, idx) => {
                  const isCurrent = idx === activeIdx;
                  const meta = HUB_META[venue.slug];
                  return (
                    <button
                      key={venue.slug}
                      type="button"
                      onClick={() => selectVenue(idx)}
                      onMouseEnter={() => selectVenue(idx)}
                      aria-pressed={isCurrent}
                      className={`group relative flex w-full items-center justify-between px-5 py-4 text-start transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#EFE9DE] ps-7"
                          : "bg-transparent hover:bg-[#EFE9DE]/45"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 start-0 w-[3px] bg-[#6B4E34] transition-opacity duration-300 ${
                          isCurrent ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tracking-[0.2em] ${
                            isCurrent ? "text-[#6B4E34]" : "text-[#5A616D]"
                          }`}
                        >
                          {venue.number}
                        </span>
                        <div>
                          <span
                            className={`font-display block text-2xl italic transition-colors xl:text-3xl ${
                              isCurrent
                                ? "text-[#151920]"
                                : "text-[#151920]/65 group-hover:text-[#151920]"
                            }`}
                          >
                            {venue.name[locale]}
                          </span>
                          <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#6B4E34]">
                            {venue.role[locale]}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="hidden text-[11px] text-[#5A616D] xl:inline">
                          {meta.vibe[locale]}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-300 rtl:-scale-x-100 ${
                            isCurrent
                              ? "translate-x-0.5 -translate-y-0.5 text-[#6B4E34]"
                              : "text-[#151920]/30"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Venue Live Summary & Instant Actions */}
              <div
                key={activeVenue.slug}
                className="cavo-content-in mt-5 flex flex-1 flex-col justify-between border border-[#151920]/10 bg-[#EFE9DE]/75 p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.24em] text-[#6B4E34]">
                    <span>
                      {activeVenue.number} · {activeMeta.vibe[locale]}
                    </span>
                    <span className="font-mono text-[#5A616D]">
                      {activeMeta.peakHour[locale]}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#151920]/82">
                    {activeVenue.shortDesc[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeVenue.bestFor[locale].slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#151920]/12 bg-[#F5F1E8] px-2.5 py-1 text-[10.5px] font-medium text-[#151920]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#151920]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => openCavoReserve(activeVenue.slug)}
                    className="cavo-btn-bronze inline-flex h-11 items-center rounded-full px-6 text-[10.5px] font-bold uppercase tracking-[0.2em]"
                  >
                    {isAr ? "احجز الآن" : "Reserve"}
                  </button>

                  <Link
                    href={localePath(locale, `experiences/${activeVenue.slug}`)}
                    className="cavo-btn-ink-outline inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[10.5px] font-bold uppercase tracking-[0.18em]"
                  >
                    <span>
                      {isAr ? "ادخل الصفحة الكاملة" : "Enter Full Page"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </Link>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6B4E34] transition hover:text-[#151920]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS: LIVE INTERACTIVE CINEMA PHOTO STAGE */}
            <div className="flex flex-col border border-[#151920]/12 bg-[#151920] p-4 text-[#F5F1E8] sm:p-5 lg:col-span-7">
              {/* Main Zero-Black-Bar Cinema Viewport (Landscape fills 100%; Portrait pairs cleanly side-by-side -> 0% zoom, 0 black bars!) */}
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#101319] sm:min-h-[410px]">
                {isLandscapePhoto(activePhoto.src) ? (
                  <Image
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.alt[locale]}
                    fill
                    priority
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="cavo-content-in object-cover object-center"
                  />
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
                        className="cavo-content-in grid h-full w-full grid-cols-2 gap-2 bg-[#151920]"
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

                {/* Top Left Live Index Badge */}
                <div className="absolute top-3.5 start-3.5 flex items-center gap-2 bg-[#151920]/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5F1E8]">
                  <span className="font-mono text-[#C7A480]">
                    {activeVenue.number}
                  </span>
                  <span>{activeVenue.name[locale]}</span>
                </div>

                {/* Top Right Photo Counter */}
                <span className="absolute top-3.5 end-3.5 bg-[#151920]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#C7A480]">
                  {String((photoIdx % photos.length) + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>

                {/* Prev / Next Photo Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIdx((p) => (p - 1 + photos.length) % photos.length)
                  }
                  aria-label={isAr ? "الصورة السابقة" : "Previous photo"}
                  className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/75 text-[#F5F1E8] transition hover:border-[#C7A480] hover:bg-[#151920]"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((p) => (p + 1) % photos.length)}
                  aria-label={isAr ? "الصورة التالية" : "Next photo"}
                  className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#151920]/75 text-[#F5F1E8] transition hover:border-[#C7A480] hover:bg-[#151920]"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>

              {/* Interactive Thumbnail Filmstrip + Live Caption */}
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[#F5F1E8]/12 pt-4 sm:flex-row sm:items-center">
                <p className="line-clamp-1 text-xs text-[#F5F1E8]/75">
                  {activePhoto.alt[locale]}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  {photos.map((photo, idx) => {
                    const isThumbActive = idx === photoIdx % photos.length;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        aria-label={`Photo ${idx + 1}`}
                        className={`relative h-12 w-16 overflow-hidden border transition ${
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
        </div>
      </section>

      {/* COMPACT DEEP NILE INK "AT A GLANCE" COMPARISON STRIP */}
      <section className="cavo-wave-dark relative overflow-hidden bg-[#151920] py-12 text-[#F5F1E8]">
        <div className="mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 divide-y divide-[#F5F1E8]/12 border border-[#F5F1E8]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse">
            {venues.map((venue, idx) => {
              const meta = HUB_META[venue.slug];
              const isSelected = idx === activeIdx;
              return (
                <div
                  key={venue.slug}
                  className={`flex flex-col justify-between p-5 transition-colors ${
                    isSelected ? "bg-[#F5F1E8]/[0.05]" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#C7A480]">
                      <span>{venue.number}</span>
                      <span>{meta.peakHour[locale]}</span>
                    </div>
                    <h2 className="font-display mt-2 text-2xl font-normal italic text-[#F5F1E8]">
                      {venue.name[locale]}
                    </h2>
                    <p className="mt-1 text-xs text-[#F5F1E8]/68">
                      {meta.vibe[locale]}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F5F1E8]/12 pt-3 text-xs">
                    <a
                      href={`tel:${venue.phoneDisplay.replace(/\s+/g, "")}`}
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C7A480] hover:text-white"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{venue.phoneDisplay}</span>
                    </a>

                    <Link
                      href={localePath(locale, `experiences/${venue.slug}`)}
                      className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F5F1E8] transition hover:text-[#C7A480]"
                    >
                      <span>{isAr ? "التفاصيل" : "Enter"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
