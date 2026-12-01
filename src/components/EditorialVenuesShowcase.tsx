"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { venues, type VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

interface VenueRowVisual {
  image: string;
  alt: string;
  aspectClass: string;
  widthClass: string;
  sizes: string;
}

/**
 * Exact native aspect ratios (0% crop, 0% zoom) in compact museum-matted frames:
 * - 01 Main Restaurant: 1600x900 (16:9 landscape)
 * - 02 The Boat:        1280x854 (3:2 landscape)
 * - 03 Private Yacht:   1350x1800 (3:4 portrait)
 * - 04 CAVO Elite:      1080x1440 (3:4 portrait)
 */
const VENUE_VISUALS: Record<VenueSlug, VenueRowVisual> = {
  "main-restaurant": {
    image: "/media/real/nile-panorama-hd.jpg",
    alt: "Main Restaurant sunlit timber pergola and Nile booths",
    aspectClass: "aspect-[16/9]",
    widthClass: "w-full md:w-[50%] lg:w-[48%]",
    sizes: "(max-width: 768px) 100vw, 48vw",
  },
  boat: {
    image: "/media/real/boat-arch-hd.jpg",
    alt: "CAVO Island open-air Zamalek riverside arch",
    aspectClass: "aspect-[3/2]",
    widthClass: "w-full md:w-[46%] lg:w-[44%]",
    sizes: "(max-width: 768px) 100vw, 44vw",
  },
  "private-yacht": {
    image: "/media/real/yacht-day-hd.jpg",
    alt: "Yachts by Cavo daytime cruiser deck on the Nile",
    aspectClass: "aspect-[3/4]",
    widthClass: "w-full max-w-[320px] md:w-[290px] lg:w-[310px]",
    sizes: "(max-width: 768px) 320px, 310px",
  },
  elite: {
    image: "/media/real/elite-service-hd.jpg",
    alt: "CAVO Elite candlelit Nile-view dining booth",
    aspectClass: "aspect-[3/4]",
    widthClass: "w-full max-w-[320px] md:w-[290px] lg:w-[310px]",
    sizes: "(max-width: 768px) 320px, 310px",
  },
};

/**
 * CHAPTER 4 — OPEN FLOATING ALTERNATING LEFT/RIGHT EDITORIAL ROWS ("واحد شمال وواحد يمين")
 * - Breathes directly on Sunlit Alabaster (#F5F1E8) with ZERO heavy grey enclosing card box.
 * - Spans the full widescreen max-w-[1680px] container cleanly (no empty side voids on 1600/1920px screens).
 * - Compact vertical cadence (~360–410px per row) + exact native real HD proportions (0% zoom / 0% crop).
 */
export function EditorialVenuesShowcase({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <div className="divide-y divide-[#151920]/12">
      {venues.map((venue, idx) => {
        const visual = VENUE_VISUALS[venue.slug];
        const isReversed = idx % 2 === 1; // 01 Left, 02 Right, 03 Left, 04 Right

        return (
          <article
            key={venue.slug}
            className={`group flex flex-col items-center gap-8 py-9 first:pt-2 last:pb-2 md:flex-row md:items-center md:justify-between md:gap-12 lg:gap-16 lg:py-11 ${
              isReversed ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* MUSEUM-MATTED FINE-ART PHOTOGRAPH FRAME (EXACT NATIVE RATIO) */}
            <Link
              href={localePath(locale, `experiences/${venue.slug}`)}
              className={`block shrink-0 border border-[#151920]/10 bg-[#EFE9DE] p-2.5 shadow-[0_22px_55px_-28px_rgba(21,25,32,0.22)] transition-all duration-500 group-hover:border-[#6B4E34]/45 ${visual.widthClass}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#DDD5C7] ${visual.aspectClass}`}
              >
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  quality={90}
                  sizes={visual.sizes}
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 start-3 bg-[#F5F1E8]/94 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#151920]">
                  {venue.number}
                </span>
              </div>
            </Link>

            {/* OPEN EDITORIAL STORY BLOCK DIRECTLY ON SUNLIT ALABASTER */}
            <div className="w-full flex-1">
              <div className="max-w-2xl">
                <div className="flex items-baseline gap-3.5">
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-normal leading-none text-[#6B4E34]/22"
                  >
                    {venue.number}
                  </span>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.26em] text-[#6B4E34]">
                    {venue.role[locale]}
                  </p>
                </div>

                <Link
                  href={localePath(locale, `experiences/${venue.slug}`)}
                  className="mt-2 block"
                >
                  <h3 className="font-display text-4xl font-normal italic leading-[1.08] text-[#151920] transition-colors duration-300 group-hover:text-[#6B4E34] sm:text-5xl">
                    {venue.name[locale]}
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-relaxed text-[#5A616D] sm:text-base">
                  {venue.shortDesc[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {venue.bestFor[locale].slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#151920]/12 bg-[#EFE9DE]/80 px-3 py-1 text-[11px] font-medium text-[#151920]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#151920]/10 py-3 text-xs text-[#5A616D]">
                  <span>{venue.hours[locale]}</span>
                  <a
                    href={`tel:${venue.phoneDisplay.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#6B4E34] transition hover:text-[#151920]"
                  >
                    <Phone className="h-3 w-3" />
                    <span>{venue.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => openCavoReserve(venue.slug)}
                    className="cavo-btn-bronze inline-flex h-11 items-center rounded-full px-7 text-[11px] font-bold uppercase tracking-[0.2em]"
                  >
                    {isAr ? "احجز الآن" : "Reserve"}
                  </button>

                  <Link
                    href={localePath(locale, `experiences/${venue.slug}`)}
                    className="inline-flex items-center gap-1.5 border-b border-[#151920]/35 pb-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#151920] transition hover:border-[#6B4E34] hover:text-[#6B4E34]"
                  >
                    <span>{isAr ? "استكشف التفاصيل" : "Explore Venue"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
