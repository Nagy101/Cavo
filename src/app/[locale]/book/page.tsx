import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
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
        ? "احجز طاولتك | كافو آيلاند"
        : "Reserve Your Table | CAVO Island",
    description:
      locale === "ar"
        ? "احجز طاولتك في المطعم الرئيسي، المركب، اليخت الخاص، أو كافو إيليت على نيل الزمالك."
        : "Reserve Main Restaurant, The Boat, Yachts by Cavo, or CAVO Elite aboard Nile City Boat, Zamalek.",
    alternates: {
      canonical: `/${locale}/book`,
      languages: { en: "/en/book", ar: "/ar/book" },
    },
  };
}

export default async function BookPage({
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
        <header className="mb-12 max-w-2xl border-b border-white/10 pb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {isAr ? "الحجز المباشر · مركب نايل سيتي" : "RESERVATIONS · NILE CITY BOAT"}
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold italic text-white sm:text-6xl">
            {isAr ? "احجز مكانك على النيل." : "Reserve Your Table."}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
            {isAr
              ? "اختر الوجهة والوقت المناسبين ليصل طلبك مباشرة إلى مكتب الاستقبال المختص."
              : "Choose your setting and hour — your brief goes straight to that venue's host desk."}
          </p>
        </header>

        <Suspense
          fallback={
            <div className="rounded-3xl border border-white/10 bg-[#15100c] p-12 text-center text-sm text-white/50">
              {isAr ? "جاري التحميل..." : "Loading reservations..."}
            </div>
          }
        >
          <BookingForm locale={locale} />
        </Suspense>
      </div>
    </div>
  );
}
