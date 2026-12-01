import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compass, Mail, MessageCircle, Phone } from "lucide-react";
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

  return (
    <div className="min-h-screen bg-[#0e0b09] pt-28 pb-28 text-[#f5efe6]">
      <div className="mx-auto max-w-7xl space-y-16 px-5 md:px-10">
        {/* Clean Editorial Header */}
        <header className="max-w-2xl border-b border-white/10 pb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {isAr ? "مركب نايل سيتي · الزمالك" : "NILE CITY BOAT · ZAMALEK"}
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold italic text-white sm:text-6xl">
            {isAr ? "تواصل معنا وموقعنا." : "Arrival & Concierge."}
          </h1>
          <p className="mt-3 text-sm text-white/60 sm:text-base">
            {siteConfig.hoursInstagramNote[locale]}
          </p>
        </header>

        {/* Map + 3 Concierge Desks */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <NileMapEmbed locale={locale} className="h-[340px] sm:h-[460px]" />
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-3">
              {siteConfig.contactLines.map((line) => (
                <div
                  key={line.id}
                  className="rounded-3xl border border-white/10 bg-[#15100c] p-5"
                >
                  <p className="font-display text-2xl italic text-white">
                    {line.label[locale]}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={line.telHref}
                      dir="ltr"
                      className="cavo-btn-ghost inline-flex h-10 items-center gap-1.5 rounded-full px-4 font-mono text-xs font-semibold text-[#dfbe8d]"
                    >
                      <Phone className="h-3.5 w-3.5" />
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
                      className="cavo-btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-bold"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-xs">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-white/75 hover:text-[#dfbe8d]"
              >
                <Mail className="h-4 w-4 text-[#dfbe8d]" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#dfbe8d] hover:text-white"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{isAr ? "افتح الخريطة" : "Directions"}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Direct Message Form + Calm FAQ */}
        <section className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <VisitContactForm locale={locale} />
          </div>
          <div className="space-y-4 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "الأسئلة الشائعة" : "FREQUENT QUESTIONS"}
            </p>
            <FaqAccordion locale={locale} />
          </div>
        </section>
      </div>
    </div>
  );
}
