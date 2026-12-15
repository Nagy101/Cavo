import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WatchIntroFilmButton } from "@/components/CavoWelcomeIntro";
import { GalleryGrid } from "@/components/GalleryGrid";
import { galleryItems } from "@/data/gallery";
import { isValidLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title: locale === "ar" ? "المعرض واللقطات" : "Gallery & Films",
    description:
      locale === "ar"
        ? "صور وفيديوهات حقيقية من المطعم الرئيسي، المركب، اليخت الخاص، وكافو إيليت على نيل الزمالك."
        : "Curated photography and official films from CAVO Island aboard Nile City Boat, Zamalek.",
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: { en: "/en/gallery", ar: "/ar/gallery" },
    },
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isAr = locale === "ar";

  const eyebrowTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.26em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";
  const containerPad = "mx-auto max-w-[1680px] px-5 md:px-10 lg:px-14";

  const photoCount = galleryItems.filter((i) => i.mediaType === "image").length;
  const filmCount = galleryItems.filter((i) => i.mediaType === "video").length;

  return (
    <div className="relative min-h-screen bg-[#F5F1E8] pb-10 text-[#151920]">
      {/* Subtle 6-Column Architectural Hairlines */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden grid-cols-6 md:grid ${containerPad}`}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-full border-s border-[#151920]/[0.055] last:border-e"
          />
        ))}
      </div>

      {/* AIRY SUNLIT ALABASTER EDITORIAL OPENING */}
      <header className={`relative z-10 pt-[82px] pb-6 md:pt-[90px] ${containerPad}`}>
        <div
          className={`flex items-center justify-between border-b border-[#151920]/12 pb-2.5 text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}
        >
          <span>
            {isAr
              ? `أرشيف كافو البصري · ${photoCount} صورة و${filmCount} أفلام حقيقية`
              : `THE CAVO ARCHIVE · ${photoCount} STILLS & ${filmCount} FILMS`}
          </span>
          <span className="hidden text-[#5A616D] sm:inline">
            {isAr ? "الزمالك · مركب نايل سيتي" : "ZAMALEK · NILE CITY BOAT"}
          </span>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-[2.45rem] font-normal italic leading-[1.05] text-[#151920] sm:text-5xl lg:text-[3.7rem]">
              {isAr ? "المكان. المذاق. والليل." : "The Place. The Taste. After Dark."}
            </h1>
            <p className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed text-[#5A616D]">
              {isAr
                ? "لقطات وأفلام حقيقية من قلب كافو آيلاند على نيل الزمالك — من شمس الصباح وتراسات المركب إلى سهرات كافو إيليت ورحلات اليخت."
                : "Authentic photography and cinema captured across CAVO Island in Zamalek — from sunlit Nile breakfasts and open-air decks to candlelit Elite dinners."}
            </p>
          </div>

          <WatchIntroFilmButton
            locale={locale}
            className={`cavo-btn-ink-outline inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[11px] font-bold ${btnTrack}`}
          />
        </div>
      </header>

      {/* CURATED ARCHITECTURAL PHOTOGRAPHY & FILMS GRID */}
      <GalleryGrid locale={locale} showFilters />
    </div>
  );
}
