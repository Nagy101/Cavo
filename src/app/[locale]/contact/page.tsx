import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compass, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { NileMapEmbed } from "@/components/NileMapEmbed";
import { VisitContactForm } from "@/components/VisitContactForm";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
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
        ? "تواصل معنا والموقع | كافو آيلاند"
        : "Contact & Arrival | CAVO Island",
    description:
      locale === "ar"
        ? "موقع كافو آيلاند على مركب نايل سيتي بالزمالك، أرقام الاستقبال والواتساب، ومواعيد العمل اليومية."
        : "Direct phone and WhatsApp desks for CAVO Island aboard Nile City Boat in Zamalek, directions, and visitor FAQ.",
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { en: "/en/contact", ar: "/ar/contact" },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isAr = locale === "ar";

  const eyebrowTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.26em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";
  const containerPad =
    "mx-auto max-w-[1680px] px-5 md:px-10 lg:ps-14 lg:pe-16 xl:pe-20";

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

      <div className={`relative z-10 space-y-14 pt-[82px] md:space-y-16 md:pt-[92px] ${containerPad}`}>
        {/* CHAPTER 1 — EDITORIAL HEADER */}
        <header className="border-b border-[#151920]/12 pb-8">
          <div
            className={`flex items-center justify-between border-b border-[#151920]/10 pb-2.5 text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}
          >
            <span>
              {isAr
                ? "مركب نايل سيتي · كورنيش الزمالك، القاهرة"
                : "NILE CITY BOAT · ZAMALEK CORNICHE, CAIRO"}
            </span>
            <span className="hidden text-[#5A616D] sm:inline">
              {isAr ? "استقبال يومي · 8 ص – 4 فجراً" : "DAILY CONCIERGE · 8 AM – 4 AM"}
            </span>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-display text-[2.5rem] font-normal italic leading-[1.05] text-[#151920] sm:text-5xl lg:text-[3.75rem]">
                {isAr ? "تواصل معنا وموقعنا." : "Arrival & Concierge."}
              </h1>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5A616D] sm:text-[15px]">
                {siteConfig.hoursInstagramNote[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`cavo-btn-bronze inline-flex h-10 items-center gap-2 rounded-full px-6 text-[11px] font-bold ${btnTrack}`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{isAr ? "الاتجاهات على الخريطة" : "Get Directions"}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A616D]">
                <MapPin className="h-3.5 w-3.5 text-[#6B4E34]" />
                {siteConfig.address[locale]}
              </span>
            </div>
          </div>
        </header>

        {/* CHAPTER 2 — ARCHITECTURAL NILE MAP + 3 DEDICATED CONCIERGE DESKS */}
        <section className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="border border-[#151920]/12 bg-[#EFE9DE] p-2.5 shadow-[0_28px_70px_-38px_rgba(21,25,32,0.22)] lg:col-span-7">
            <NileMapEmbed
              locale={locale}
              className="h-[340px] sm:h-[460px] lg:h-full lg:min-h-[450px]"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3.5">
              {siteConfig.contactLines.map((line, idx) => (
                <div
                  key={line.id}
                  className="border border-[#151920]/12 bg-[#EFE9DE] p-5 transition-colors hover:border-[#6B4E34]/45"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-display text-2xl font-normal italic text-[#151920]">
                      {line.label[locale]}
                    </p>
                    <span className="font-mono text-[10px] font-bold tabular-nums text-[#6B4E34]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={line.telHref}
                      dir="ltr"
                      className="cavo-btn-ink-outline inline-flex h-10 items-center gap-1.5 rounded-full bg-[#F5F1E8] px-4 font-mono text-xs font-semibold tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#6B4E34]" />
                      {line.phoneDisplay}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        line.whatsappDigits,
                        isAr
                          ? `مرحباً كافو (${line.label.ar})`
                          : `Hello CAVO (${line.label.en})`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`cavo-btn-bronze inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-[11px] font-bold ${btnTrack}`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#151920]/12 bg-[#EFE9DE]/75 px-5 py-4 text-xs">
              <a
                href={`mailto:${siteConfig.email}`}
                dir="ltr"
                className="inline-flex items-center gap-2 font-medium text-[#151920] transition hover:text-[#6B4E34]"
              >
                <Mail className="h-4 w-4 text-[#6B4E34]" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#6B4E34] transition hover:text-[#151920]"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{isAr ? "افتح خرائط جوجل" : "Open Directions"}</span>
              </a>
            </div>
          </div>
        </section>

        {/* CHAPTER 3 — DIRECT MESSAGE STUDIO + CALM EDITORIAL FAQ */}
        <section className="grid items-start gap-10 border-t border-[#151920]/12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <VisitContactForm locale={locale} />
          </div>
          <div className="space-y-4 lg:col-span-7">
            <div>
              <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                {isAr ? "الأسئلة الشائعة" : "FREQUENT QUESTIONS"}
              </p>
              <h2 className="font-display mt-1 text-3xl font-normal italic text-[#151920]">
                {isAr ? "كل ما تحتاج معرفته قبل الزيارة." : "Before Your Visit."}
              </h2>
            </div>
            <FaqAccordion locale={locale} />
          </div>
        </section>
      </div>
    </div>
  );
}
