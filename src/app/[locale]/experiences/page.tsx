import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExperiencesInteractiveHub } from "@/components/ExperiencesInteractiveHub";
import { isValidLocale } from "@/lib/i18n";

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
        ? "أماكن كافو والمناسبات الخاصة"
        : "Our Venues & Private Events",
    description:
      locale === "ar"
        ? "شوف أماكن كافو الأربعة على النيل في الزمالك: المطعم الرئيسي، المركب، اليخت الخاص، وكافو إيليت، مع الحجز المباشر."
        : "Main Restaurant, The Boat, Yachts by Cavo, and CAVO Elite on Nile City Boat in Zamalek, plus private event bookings.",
    alternates: {
      canonical: `/${locale}/experiences`,
      languages: {
        en: "/en/experiences",
        ar: "/ar/experiences",
      },
    },
  };
}

export default async function ExperiencesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1E8] pt-32 text-center text-sm text-[#5A616D]">
          {locale === "ar" ? "جاري تحميل التجارب..." : "Loading experiences..."}
        </div>
      }
    >
      <ExperiencesInteractiveHub locale={locale} />
    </Suspense>
  );
}
