import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone } from "lucide-react";
import { EventPlannerForm } from "@/components/EventPlannerForm";
import { buildWhatsAppUrl } from "@/data/site";
import { privateYachtInquiryFormats } from "@/data/venues";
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
        ? "المناسبات الخاصة واليخت | كافو آيلاند"
        : "Private Events & Yachts by Cavo",
    description:
      locale === "ar"
        ? "نظّم أعياد الميلاد والخطوبة وعشاء الشركات على متن يخوت كافو بالزمالك."
        : "Plan birthdays, proposals, and private dinners aboard Yachts by Cavo on the Zamalek Nile.",
    alternates: {
      canonical: `/${locale}/private-events`,
      languages: { en: "/en/private-events", ar: "/ar/private-events" },
    },
  };
}

export default async function PrivateEventsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const isAr = locale === "ar";

  const yachtWa = buildWhatsAppUrl(
    "201286666482",
    isAr
      ? "مرحباً فريق يخوت كافو، أرغب في الاستفسار عن حجز يخت أو مناسبة خاصة."
      : "Hello Yachts by Cavo, I would like to inquire about a private yacht charter or event."
  );

  return (
    <div className="min-h-screen bg-[#0e0b09] pt-28 pb-28 text-[#f5efe6]">
      <div className="mx-auto max-w-7xl space-y-16 px-5 md:px-10">
        {/* Cinematic Split Header */}
        <header className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "يخوت كافو · مناسبات خاصة" : "YACHTS BY CAVO · PRIVATE EVENTS"}
            </p>
            <h1 className="font-display text-5xl font-semibold italic leading-[1.06] text-white sm:text-6xl">
              {isAr
                ? "احتفل بمناسبتك الخاصة على النيل."
                : "Private Celebrations, Afloat on the Nile."}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {isAr
                ? "سواء عيد ميلاد، خطوبة، أو عشاء عمل خاص — شاركنا رؤيتك وسينسّق معك فريق يخوت كافو كل تفصيلة."
                : "From sunset proposals and milestone birthdays to private executive cruises — share your vision for tailored coordination."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={yachtWa}
                target="_blank"
                rel="noopener noreferrer"
                className="cavo-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? "واتساب فريق اليخوت" : "WhatsApp Yachts Desk"}</span>
              </a>
              <a
                href="tel:+201286666482"
                dir="ltr"
                className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-5 font-mono text-xs font-semibold text-[#dfbe8d]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>+20 128 666 6482</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 lg:col-span-5">
            <Image
              src="/media/venues/private-yacht/yacht-exterior.jpg"
              alt="Yachts by Cavo"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </header>

        {/* Clean Charter Planner Form */}
        <EventPlannerForm locale={locale} />

        {/* Three Minimal Charter Formats */}
        <section>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {isAr ? "تنسيقات مقترحة" : "CURATED FORMATS"}
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {privateYachtInquiryFormats.map((fmt) => (
              <div
                key={fmt.id}
                className="rounded-3xl border border-white/10 bg-[#15100c] p-6"
              >
                <h2 className="font-display text-2xl italic text-white">
                  {fmt.name[locale]}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  {fmt.subtitle[locale]}
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-white/75">
                  {fmt.suggestedFocus[locale].map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#dfbe8d]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
