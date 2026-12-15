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
        ? "التجارب والمناسبات الخاصة"
        : "Experiences & Private Events",
    description:
      locale === "ar"
        ? "تعرّف على تجارب كافو الأربع على النيل في الزمالك والمناسبات الخاصة واليخوت مع الحجز المباشر."
        : "Explore CAVO Island's four Nile venues and private yacht charters aboard Nile City Boat, Zamalek, with direct reservations.",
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
