import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Compass, MessageCircle, Phone } from "lucide-react";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialVenuesShowcase } from "@/components/EditorialVenuesShowcase";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HomeMenuShowcase } from "@/components/HomeMenuShowcase";
import { NileMapEmbed } from "@/components/NileMapEmbed";
import { NileRhythmSection } from "@/components/NileRhythmSection";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { isValidLocale, localePath } from "@/lib/i18n";

export default async function HomePage({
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
      ? "مرحباً فريق يخوت كافو، أرغب في الاستفسار عن حجز يخت خاص."
      : "Hello Yachts by Cavo, I would like to inquire about a private Nile yacht charter."
  );

  return (
    <div className="bg-[#0e0b09] text-[#f5efe6]">
      {/* CHAPTER 1 — FULL-BLEED INTERACTIVE 4-VENUE STAGE */}
      <EditorialHero locale={locale} />

      {/* CHAPTER 2 — SCROLL-ILLUMINATED STORY & 4 HOURS ON THE NILE */}
      <NileRhythmSection locale={locale} />

      {/* CHAPTER 3 — FOUR NILE VENUES (LARGE-FORMAT EDITORIAL GRID) */}
      <section
        id="experiences"
        className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "وجهات كافو الأربع" : "FOUR NILE WORLDS"}
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold italic text-white sm:text-5xl md:text-6xl">
              {isAr ? "اختر الإيقاع الذي يناسبك." : "Choose Your Rhythm."}
            </h2>
          </div>
          <Link
            href={localePath(locale, "experiences")}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#dfbe8d] transition hover:text-white"
          >
            <span>{isAr ? "مقارنة التجارب" : "Compare All Four"}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>

        <EditorialVenuesShowcase locale={locale} />
      </section>

      {/* CHAPTER 4 — THE CAVO KITCHEN */}
      <section
        id="menu"
        className="border-y border-white/10 bg-[#120e0b] px-5 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "مطبخ كافو" : "THE CAVO KITCHEN"}
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold italic text-white sm:text-5xl md:text-6xl">
              {isAr ? "أطباق صنعت للمشاركة." : "Crafted for the River Table."}
            </h2>
          </div>

          <HomeMenuShowcase locale={locale} />
        </div>
      </section>

      {/* CHAPTER 5 — YACHTS BY CAVO (CINEMATIC FULL-WIDTH FEATURE) */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="relative overflow-hidden rounded-[32px] border border-[#dfbe8d]/22 bg-[#14100d]">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative min-h-[340px] overflow-hidden lg:col-span-7 lg:min-h-[520px]">
              <Image
                src="/media/venues/private-yacht/yacht-exterior.jpg"
                alt="Yachts by Cavo gliding past Cairo Tower"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100d] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#14100d]" />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5 lg:p-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
                {isAr ? "يخوت كافو · مناسبات خاصة" : "YACHTS BY CAVO · PRIVATE CHARTERS"}
              </p>
              <h2 className="font-display mt-4 text-4xl font-semibold italic leading-[1.08] text-white sm:text-5xl">
                {isAr
                  ? "مناسبتك الخاصة وسط النيل."
                  : "Your Own Private Escape on the Nile."}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                {isAr
                  ? "أعياد ميلاد، خطوبة، وعزومات خاصة على متن يخوت كافو بسفرة كاملة من مطبخنا وإطلالة برج القاهرة."
                  : "Birthdays, proposals, and intimate dinners aboard a private cruiser — complete with onboard table service from CAVO's kitchen."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={localePath(locale, "private-events")}
                  className="cavo-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
                >
                  <span>{isAr ? "خطط لمناسبتك" : "Plan a Charter"}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Link>
                <a
                  href={yachtWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.16em]"
                >
                  <MessageCircle className="h-4 w-4 text-[#dfbe8d]" />
                  <span>{isAr ? "فريق اليخوت" : "WhatsApp Yachts"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 6 — MOMENTS AT CAVO (GALLERY STRIP) */}
      <section className="border-t border-white/10 bg-[#120e0b] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
                {isAr ? "من قلب المكان" : "MOMENTS AT CAVO"}
              </p>
              <h2 className="font-display mt-3 text-4xl font-semibold italic text-white sm:text-5xl md:text-6xl">
                {isAr ? "أجواء كافو بالصورة والفيديو." : "Inside Nile City Boat."}
              </h2>
            </div>
            <Link
              href={localePath(locale, "gallery")}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#dfbe8d] transition hover:text-white"
            >
              <span>{isAr ? "المعرض الكامل" : "Full Gallery & Films"}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
          </div>

          <GalleryGrid locale={locale} limit={6} showFilters={false} />
        </div>
      </section>

      {/* CHAPTER 7 — ARRIVAL & ZAMALEK MAP */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "في قلب الزمالك" : "ARRIVAL · ZAMALEK CORNICHE"}
            </p>
            <h2 className="font-display text-4xl font-semibold italic leading-tight text-white sm:text-5xl">
              {isAr ? "على متن مركب نايل سيتي." : "Moored Aboard Nile City Boat."}
            </h2>
            <p className="text-sm leading-relaxed text-white/65 sm:text-base">
              {siteConfig.hoursInstagramNote[locale]}
            </p>

            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#15100c] px-5 py-1">
              {siteConfig.contactLines.map((line) => (
                <div
                  key={line.id}
                  className="flex items-center justify-between py-3.5 text-xs"
                >
                  <span className="text-white/70">{line.label[locale]}</span>
                  <a
                    href={line.telHref}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#dfbe8d] hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {line.phoneDisplay}
                  </a>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={localePath(locale, "book")}
                className="cavo-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
              >
                <span>{isAr ? "احجز طاولتك" : "Reserve a Table"}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.16em]"
              >
                <Compass className="h-4 w-4 text-[#dfbe8d]" />
                <span>{isAr ? "الاتجاهات" : "Directions"}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <NileMapEmbed locale={locale} className="h-[340px] sm:h-[440px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
