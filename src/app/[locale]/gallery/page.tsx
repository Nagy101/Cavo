import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { WatchIntroFilmButton } from "@/components/CavoWelcomeIntro";
import { GalleryGrid } from "@/components/GalleryGrid";
import { isValidLocale, localePath } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title:
      locale === "ar"
        ? "المعرض واللقطات | كافو آيلاند"
        : "Gallery & Films | CAVO Island",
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

  return (
    <div className="min-h-screen bg-[#0e0b09] pt-28 pb-28 text-[#f5efe6]">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "من قلب المكان" : "THE CAVO ARCHIVE"}
            </p>
            <h1 className="font-display mt-3 text-5xl font-semibold italic text-white sm:text-6xl">
              {isAr ? "المكان. المذاق. والليل." : "The Place. The Taste. After Dark."}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <WatchIntroFilmButton locale={locale} />
            <Link
              href={localePath(locale, "book")}
              className="cavo-btn-primary inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-extrabold uppercase tracking-[0.18em]"
            >
              <span>{isAr ? "احجز الآن" : "Reserve"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
        </header>

        <GalleryGrid locale={locale} showFilters />
      </div>
    </div>
  );
}
