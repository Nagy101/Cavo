"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Magnetic } from "@/components/motion/Magnetic";
import { EditorialReveal } from "@/components/motion/RevealStage";
import { VirtualTour360Viewer } from "@/components/motion/VirtualTour360Viewer";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { buildWhatsAppUrl, futureFeaturesConfig } from "@/data/site";
import { privateYachtInquiryFormats, venues, type VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";
import type { VenueData } from "@/types/cavo";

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

const OTHER_THUMB: Record<VenueSlug, string> = {
  "main-restaurant": "/media/real/nile-panorama-hd.jpg",
  boat: "/media/real/boat-arch-hd.jpg",
  "private-yacht": "/media/real/yacht-day-hd.jpg",
  elite: "/media/real/elite-service-hd.jpg",
};

/**
 * PAGE 2B — SERENE SUNLIT ALABASTER VENUE EXPERIENCE (/[locale]/experiences/[slug])
 * - Zero heavy dark-blue header block: breathes cleanly on Sunlit Alabaster (#F5F1E8) with
 *   6-column White Desert architectural hairlines, Warm Linen (#EFE9DE) museum-matted photo stage,
 *   interactive seating/charter selector, 1-click 4-venue switcher, and compact architectural dossier.
 */
export function VenueDetailClient({
  venue,
  locale,
}: {
  venue: VenueData;
  locale: Locale;
}) {
  const isAr = locale === "ar";
  const [photoIdx, setPhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedSeatingId, setSelectedSeatingId] = useState(
    venue.seatingOptions[0]?.id ?? ""
  );
  const [charterIdx, setCharterIdx] = useState(0);

  const photos = venue.gallery;
  const activePhoto = photos[photoIdx % photos.length] ?? photos[0];
  const selectedSeating =
    venue.seatingOptions.find((s) => s.id === selectedSeatingId) ??
    venue.seatingOptions[0];
  const otherVenues = venues.filter((v) => v.slug !== venue.slug);

  const seatingNote = selectedSeating
    ? selectedSeating.label[locale]
    : undefined;

  const waHref = buildWhatsAppUrl(
    venue.whatsappDigits,
    isAr
      ? `مرحباً فريق ${venue.name.ar}، أرغب في الحجز${seatingNote ? ` (${seatingNote})` : ""}.`
      : `Hello ${venue.name.en} team, I would like to reserve${seatingNote ? ` — Preference: ${seatingNote}` : ""}.`
  );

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
      } else if (e.key === "ArrowRight") {
        setPhotoIdx((i) => (i + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, photos.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lightboxOpen]);

  const activeCharter =
    privateYachtInquiryFormats[charterIdx] ?? privateYachtInquiryFormats[0];

  return (
    <div className="relative bg-[#F5F1E8] text-[#151920]">
      {/* Subtle Continuous 6-Column White Desert Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1680px] grid-cols-6 px-6 md:grid md:px-10 lg:px-14"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-full border-s border-[#151920]/[0.055] last:border-e"
          />
        ))}
      </div>

      {/* PART 1 — SERENE SUNLIT ALABASTER INTERACTIVE STAGE (ZERO DARK-BLUE HERO!) */}
      <section className="relative z-10 border-b border-[#151920]/10 pt-24 pb-12 md:pt-28 md:pb-14">
        <div className="mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          {/* Top Quiet Navigation & 1-Click 4-Venue Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#151920]/12 pb-5">
            <Link
              href={localePath(locale)}
              className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#6B4E34] transition hover:text-[#151920]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              <span>{isAr ? "الرئيسية" : "Back to Home"}</span>
            </Link>

            <nav
              aria-label={isAr ? "التنقل السريع بين الوجهات" : "Quick switch venue"}
              className="flex flex-wrap items-center gap-5"
            >
              {venues.map((v) => {
                const current = v.slug === venue.slug;
                return (
                  <Link
                    key={v.slug}
                    href={localePath(locale, `experiences/${v.slug}`)}
                    className={`relative pb-1 text-xs font-semibold transition ${
                      current
                        ? "text-[#151920]"
                        : "text-[#5A616D] hover:text-[#6B4E34]"
                    }`}
                  >
                    <span className="me-1.5 font-mono text-[10px] text-[#6B4E34]">
                      {v.number}
                    </span>
                    <span className="font-display text-base italic">
                      {v.name[locale]}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#6B4E34] transition-transform duration-300 ${
                        current ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Main 12-Col Sunlit Editorial Stage */}
          <div className="mt-9 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* LEFT 5 COLS: CALM ALABASTER TYPOGRAPHY + SEATING PICKER + BOOKING */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-normal leading-none text-[#6B4E34]/22"
                  >
                    {venue.number}
                  </span>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                    {venue.role[locale]}
                  </p>
                </div>

                <h1 className="font-display mt-2.5 text-5xl font-normal italic leading-[1.04] text-[#151920] sm:text-6xl">
                  {venue.name[locale]}
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-[#5A616D] sm:text-base">
                  {venue.shortDesc[locale]}
                </p>

                {/* INTERACTIVE SEATING / CRUISE PREFERENCE SELECTOR */}
                <div className="mt-7 border-t border-[#151920]/12 pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6B4E34]">
                    {isAr
                      ? "اختر نوع الجلسة أو الرحلة المفضلة"
                      : "Choose Your Preferred Setting"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {venue.seatingOptions.map((option) => {
                      const active = option.id === selectedSeatingId;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedSeatingId(option.id)}
                          aria-pressed={active}
                          className={`relative overflow-hidden border px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? "border-[#6B4E34] text-[#F5F1E8]"
                              : "border-[#151920]/16 bg-[#EFE9DE]/70 text-[#151920]/80 hover:border-[#6B4E34] hover:text-[#6B4E34]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="venue-seating-active"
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
              </div>

              {/* Instant Booking & Concierge Row */}
              <div className="mt-7 space-y-4 border-t border-[#151920]/12 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A616D]">
                  <span>{venue.hours[locale]}</span>
                  <a
                    href={`tel:${venue.phoneDisplay.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#6B4E34] hover:text-[#151920]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{venue.phoneDisplay}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <button
                      type="button"
                      data-cursor="reserve"
                      onClick={() => openCavoReserve(venue.slug, seatingNote)}
                      className="cavo-btn-bronze inline-flex h-12 items-center gap-2 rounded-full px-8 text-[11px] font-bold uppercase tracking-[0.22em]"
                    >
                      <span>
                        {isAr ? "احجز بهذا الاختيار" : "Reserve This Setting"}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </button>
                  </Magnetic>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cavo-btn-ink-outline inline-flex h-12 items-center gap-2 rounded-full px-6 text-[11px] font-bold uppercase tracking-[0.18em]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#6B4E34]" />
                    <span>{isAr ? "واتساب مباشر" : "WhatsApp"}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS: MUSEUM-MATTED WARM LINEN INTERACTIVE GALLERY STAGE (ZERO BLACK/BLUE BOX!) */}
            <div className="flex flex-col border border-[#151920]/10 bg-[#EFE9DE] p-3.5 shadow-[0_28px_70px_-34px_rgba(21,25,32,0.2)] sm:p-4 lg:col-span-7">
              <div
                data-cursor="view"
                className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#DDD5C7] sm:min-h-[430px]"
              >
                {isLandscapePhoto(activePhoto.src) ? (
                  <div key={activePhoto.src} className="cavo-dish-reveal absolute inset-0">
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
                        className="cavo-dish-reveal grid h-full w-full grid-cols-2 gap-2 bg-[#EFE9DE]"
                      >
                        <div className="relative h-full w-full overflow-hidden bg-[#DDD5C7]">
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
                        <div className="relative h-full w-full overflow-hidden bg-[#DDD5C7]">
                          <Image
                            src={companion.src}
                            alt={companion.alt[locale]}
                            fill
                            quality={88}
                            sizes="(max-width: 1024px) 50vw, 28vw"
                            className="object-cover object-center"
                          />
                        </div>
                      </div>
                    );
                  })()
                )}

                {/* Crisp Alabaster Counter & Fullscreen Expand */}
                <span className="absolute top-3 start-3 bg-[#F5F1E8]/94 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#151920]">
                  {String((photoIdx % photos.length) + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={isAr ? "عرض بملء الشاشة" : "Expand fullscreen"}
                  className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1E8]/92 text-[#151920] shadow-sm transition hover:bg-white hover:text-[#6B4E34]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)
                  }
                  aria-label={isAr ? "الصورة السابقة" : "Previous photo"}
                  className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5F1E8]/90 text-[#151920] shadow-md transition hover:bg-white hover:text-[#6B4E34]"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((i) => (i + 1) % photos.length)}
                  aria-label={isAr ? "الصورة التالية" : "Next photo"}
                  className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5F1E8]/90 text-[#151920] shadow-md transition hover:bg-white hover:text-[#6B4E34]"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>

              {/* Interactive Thumbnail Strip + Active Caption */}
              <div className="mt-3.5 flex flex-col justify-between gap-3 border-t border-[#151920]/10 pt-3.5 sm:flex-row sm:items-center">
                <p className="line-clamp-1 text-xs text-[#5A616D]">
                  {activePhoto.alt[locale]}
                </p>

                <div className="flex shrink-0 items-center gap-2 overflow-x-auto">
                  {photos.map((photo, idx) => {
                    const isThumb = idx === photoIdx % photos.length;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        aria-label={`View photo ${idx + 1}`}
                        className={`relative h-12 w-16 shrink-0 overflow-hidden border transition ${
                          isThumb
                            ? "border-[#6B4E34] opacity-100 ring-1 ring-[#6B4E34]"
                            : "border-[#151920]/14 opacity-60 hover:opacity-100"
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

      {/* PART 2 — COMPACT SUNLIT ALABASTER ARCHITECTURAL DOSSIER */}
      <section className="relative z-10 border-b border-[#151920]/10 py-12 md:py-14">
        <div className="mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                {isAr ? "01 / قصة المكان" : "01 / THE ATMOSPHERE"}
              </p>
              <p className="font-display mt-2.5 text-2xl font-normal italic leading-snug text-[#151920] sm:text-[1.75rem]">
                {venue.tagline[locale]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A616D]">
                {venue.fullStory[locale]}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {venue.bestFor[locale].map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#151920]/12 bg-[#EFE9DE] px-3 py-1 text-[11px] font-medium text-[#151920]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-s lg:border-[#151920]/12 lg:ps-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                {isAr ? "02 / أبرز المزايا" : "02 / HIGHLIGHTS"}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#151920]/85">
                {venue.highlights[locale].map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6B4E34]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#151920]/12 bg-[#EFE9DE]/80 p-6 lg:col-span-3">
              {venue.slug === "private-yacht" ? (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6B4E34]">
                    {isAr ? "03 / باقات الرحلات" : "03 / CHARTER FORMATS"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {privateYachtInquiryFormats.map((fmt, i) => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setCharterIdx(i)}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
                          i === charterIdx
                            ? "bg-[#6B4E34] text-[#F5F1E8]"
                            : "border border-[#151920]/15 bg-[#F5F1E8] text-[#151920]/75 hover:border-[#6B4E34]"
                        }`}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                  <h3 className="font-display mt-3 text-xl font-normal italic text-[#151920]">
                    {activeCharter.name[locale]}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A616D]">
                    {activeCharter.subtitle[locale]}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openCavoReserve("private-yacht", activeCharter.name[locale])
                    }
                    className="cavo-btn-bronze mt-4 inline-flex h-10 w-full items-center justify-center rounded-full text-[10.5px] font-bold uppercase tracking-[0.2em]"
                  >
                    {isAr ? "اطلب هذه الرحلة" : "Inquire This Charter"}
                  </button>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#6B4E34]">
                      {isAr ? "03 / الاستقبال المباشر" : "03 / DIRECT DESK"}
                    </p>
                    <p
                      className="mt-3 font-mono text-sm font-semibold text-[#151920]"
                      dir="ltr"
                    >
                      {venue.phoneDisplay}
                    </p>
                    {venue.secondaryPhoneDisplay && (
                      <p
                        className="mt-1 font-mono text-xs text-[#5A616D]"
                        dir="ltr"
                      >
                        {venue.secondaryPhoneDisplay}
                      </p>
                    )}
                    <p className="mt-2.5 text-xs text-[#5A616D]">
                      {venue.hours[locale]}
                    </p>
                    <a
                      href={venue.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block font-mono text-xs text-[#6B4E34] hover:underline"
                    >
                      {venue.instagramHandle}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCavoReserve(venue.slug, seatingNote)}
                    className="cavo-btn-bronze mt-5 inline-flex h-10 w-full items-center justify-center rounded-full text-[10.5px] font-bold uppercase tracking-[0.2em]"
                  >
                    {isAr ? "احجز طاولتك" : "Book a Table"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OPTIONAL 360° REAL PHOTOSPHERE / MATTERPORT TOUR (auto-activates when configured in site.ts) */}
      {futureFeaturesConfig.virtualTour360.enabled &&
        futureFeaturesConfig.virtualTour360.supportedVenues.includes(venue.slug) &&
        (futureFeaturesConfig.virtualTour360.providerUrl ||
          futureFeaturesConfig.virtualTour360.panoramas?.[venue.slug]) && (
          <section className="relative z-10 border-b border-[#151920]/10 py-10">
            <EditorialReveal className="mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
              <p className="mb-4 text-[10.5px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                {isAr ? "جولة افتراضية حقيقية 360°" : "REAL 360° VIRTUAL TOUR"}
              </p>
              <VirtualTour360Viewer
                locale={locale}
                venueLabel={venue.name[locale]}
                providerUrl={futureFeaturesConfig.virtualTour360.providerUrl}
                panoramaUrl={futureFeaturesConfig.virtualTour360.panoramas?.[venue.slug]}
                className="h-[380px] sm:h-[460px]"
              />
            </EditorialReveal>
          </section>
        )}

      {/* PART 3 — ULTRA-COMPACT HORIZONTAL STRIP FOR OTHER THREE WORLDS */}
      <section className="relative z-10 py-10">
        <div className="mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
              {isAr ? "انتقل لتجربة أخرى" : "EXPLORE OTHER WORLDS"}
            </p>
            <Link
              href={localePath(locale, "menu")}
              className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#151920] hover:text-[#6B4E34]"
            >
              {isAr ? "تصفح المنيو ↗" : "Explore Menu ↗"}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherVenues.map((other) => (
              <Link
                key={other.slug}
                href={localePath(locale, `experiences/${other.slug}`)}
                className="group flex items-center gap-4 border border-[#151920]/10 bg-[#EFE9DE]/75 p-2.5 transition-all hover:border-[#6B4E34]/45 hover:bg-[#EFE9DE]"
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-[#DDD5C7]">
                  <Image
                    src={OTHER_THUMB[other.slug]}
                    alt={other.name[locale]}
                    fill
                    sizes="96px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] text-[#6B4E34]">
                    {other.number} · {other.role[locale]}
                  </span>
                  <h3 className="font-display truncate text-2xl font-normal italic text-[#151920] transition group-hover:text-[#6B4E34]">
                    {other.name[locale]}
                  </h3>
                </div>
                <ArrowUpRight className="me-2 h-4 w-4 shrink-0 text-[#6B4E34] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WARM ESPRESSO CHARCOAL FULLSCREEN LIGHTBOX WITH MOTION SPRING */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="venue-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt[locale]}
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#1A1612]/96 p-4 text-[#F5F1E8] backdrop-blur-xl sm:p-8"
          >
            <div className="mb-4 flex w-full max-w-5xl items-center justify-between">
              <span dir="ltr" className="font-mono text-xs tabular-nums tracking-[0.24em] text-[#C7A480]">
                {String((photoIdx % photos.length) + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={isAr ? "إغلاق" : "Close"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8] transition hover:border-[#C7A480] active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[74vh] w-full max-w-5xl items-center justify-center"
            >
              <button
                type="button"
                onClick={() =>
                  setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)
                }
                aria-label={isAr ? "السابق" : "Previous"}
                className="absolute start-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#1A1612]/80 text-[#F5F1E8] transition hover:border-[#C7A480] active:scale-95"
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
                className="absolute end-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 bg-[#1A1612]/80 text-[#F5F1E8] transition hover:border-[#C7A480] active:scale-95"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </motion.div>

            <p className="mt-4 max-w-2xl text-center text-xs text-[#F5F1E8]/75 sm:text-sm">
              {activePhoto.alt[locale]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
