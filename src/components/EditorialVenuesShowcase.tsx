"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  CurtainMediaFrame,
  EditorialReveal,
} from "@/components/motion/RevealStage";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
import { venues, type VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

interface VenueRowVisual {
  image: string;
  alt: string;
  aspectClass: string;
  widthClass: string;
  sizes: string;
}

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
 * CHAPTER 4 — CLEAN EDITORIAL PREVIEW OF CAVO'S 4 WORLDS
 * Keeps Home uncluttered (no 4 repeated Reserve buttons or phone blocks);
 * each world leads smoothly into the unified Experiences & Events page where full details & booking live.
 */
export function EditorialVenuesShowcase({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <div className="divide-y divide-[#151920]/12">
      {venues.map((venue, idx) => {
        const visual = VENUE_VISUALS[venue.slug];
        const isReversed = idx % 2 === 1;
        const venueHref = localePath(locale, `experiences?venue=${venue.slug}`);

        return (
          <article
            key={venue.slug}
            className={`group flex flex-col items-center gap-8 py-10 first:pt-2 last:pb-2 md:flex-row md:items-center md:justify-between md:gap-12 lg:gap-16 lg:py-13 ${
              isReversed ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* MUSEUM-MATTED REAL HD PHOTOGRAPH WITH CURTAIN REVEAL + WEBGL SHADER */}
            <Link
              href={venueHref}
              data-cursor="explore"
              className={`block shrink-0 border border-[#151920]/10 bg-[#EFE9DE] p-2.5 shadow-[0_24px_60px_-28px_rgba(21,25,32,0.22)] transition-all duration-500 group-hover:border-[#6B4E34]/45 group-hover:shadow-[0_32px_70px_-30px_rgba(107,78,52,0.28)] ${visual.widthClass}`}
            >
              <CurtainMediaFrame
                cursor="explore"
                className={`w-full bg-[#DDD5C7] ${visual.aspectClass}`}
              >
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  quality={90}
                  sizes={visual.sizes}
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
                <WebGLPhotoCurtain src={visual.image} intensity={0.95} />
                <span
                  dir="ltr"
                  className="absolute top-3 start-3 z-10 bg-[#F5F1E8]/94 px-2.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums tracking-[0.2em] text-[#151920]"
                >
                  {venue.number}
                </span>
              </CurtainMediaFrame>
            </Link>

            {/* SERENE EDITORIAL STORY BLOCK */}
            <EditorialReveal className="w-full flex-1" delay={0.05} y={20}>
              <div className="max-w-2xl">
                <div className="flex items-baseline gap-3.5">
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-normal leading-none tabular-nums text-[#6B4E34]/22"
                  >
                    {venue.number}
                  </span>
                  <p
                    className={`text-[11px] font-bold text-[#6B4E34] ${
                      isAr ? "" : "uppercase tracking-[0.26em]"
                    }`}
                  >
                    {venue.role[locale]}
                  </p>
                </div>

                <Link href={venueHref} className="mt-2 block">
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
                      className="border border-[#151920]/12 bg-[#EFE9DE]/80 px-3 py-1 text-[11px] font-medium text-[#151920]/82"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={venueHref}
                    className={`cavo-link-underline inline-flex items-center gap-2 border-b border-[#151920]/35 pb-1 text-[11px] font-bold text-[#151920] transition hover:border-[#6B4E34] hover:text-[#6B4E34] ${
                      isAr ? "" : "uppercase tracking-[0.22em]"
                    }`}
                  >
                    <span>
                      {isAr ? "التفاصيل والحجز" : "Explore Details & Reserve"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </article>
        );
      })}
    </div>
  );
}
