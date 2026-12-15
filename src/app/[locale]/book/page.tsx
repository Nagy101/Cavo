import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { EditorialReveal } from "@/components/motion/RevealStage";
import { isValidLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title: locale === "ar" ? "احجز طاولتك" : "Reserve Your Table",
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

  const eyebrowTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.26em]";
  const containerPad =
    "mx-auto max-w-[1680px] px-5 md:px-10 lg:px-14";

  return (
    <div className="relative min-h-screen bg-[#F5F1E8] pb-24 text-[#151920]">
      {/* Subtle 6-Column White Desert Architectural Hairlines */}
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

      <div className={`relative z-10 pt-[82px] md:pt-[92px] ${containerPad}`}>
        <header className="mb-10 border-b border-[#151920]/12 pb-8">
          <div
            className={`flex items-center justify-between border-b border-[#151920]/10 pb-2.5 text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}
          >
            <span>
              {isAr
                ? "الحجز المباشر · مركب نايل سيتي، الزمالك"
                : "DIRECT RESERVATIONS · NILE CITY BOAT, ZAMALEK"}
            </span>
            <span className="hidden text-[#5A616D] sm:inline">
              {isAr ? "يومياً من 8 ص حتى 4 فجراً" : "DAILY · 8:00 AM – 4:00 AM"}
            </span>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.5rem] font-normal italic leading-[1.05] text-[#151920] sm:text-5xl lg:text-[3.75rem]">
                {isAr ? "احجز مكانك على النيل." : "Reserve Your Table."}
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5A616D] sm:text-[15px]">
                {isAr
                  ? "اختر الوجهة والوقت وتفضيل الجلسة ليصل طلبك مباشرة إلى مكتب الاستقبال المختص في دقائق."
                  : "Select your riverfront setting, preferred hour, and seating mood — your brief goes straight to that venue's dedicated host desk."}
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs text-[#5A616D]">
              <div>
                <p className={`text-[10px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                  {isAr ? "تأكيد فوري" : "DIRECT DESK"}
                </p>
                <p className="mt-0.5 font-medium text-[#151920]">
                  {isAr ? "مباشرة مع استقبال كل تجربة" : "Routed to each venue's host"}
                </p>
              </div>
              <div className="border-s border-[#151920]/12 ps-6">
                <p className={`text-[10px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                  {isAr ? "الخدمة" : "ARRIVAL"}
                </p>
                <p className="mt-0.5 font-medium text-[#151920]">
                  {isAr ? "مرسى نايل سيتي · الزمالك" : "Valet at Nile City Boat"}
                </p>
              </div>
            </div>
          </div>
        </header>

        <EditorialReveal>
          <Suspense
            fallback={
              <div className="border border-[#151920]/12 bg-[#EFE9DE] p-12 text-center text-sm text-[#5A616D]">
                {isAr ? "جاري تحميل نموذج الحجز..." : "Loading reservations studio..."}
              </div>
            }
          >
            <BookingForm locale={locale} />
          </Suspense>
        </EditorialReveal>
      </div>
    </div>
  );
}
