import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Compass, Phone } from "lucide-react";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialVenuesShowcase } from "@/components/EditorialVenuesShowcase";
import { NileMapEmbed } from "@/components/NileMapEmbed";
import { NileRhythmSection } from "@/components/NileRhythmSection";
import { ReserveTriggerButton } from "@/components/ReserveTriggerButton";
import { siteConfig } from "@/data/site";
import { isValidLocale, localePath } from "@/lib/i18n";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const isAr = locale === "ar";

  return (
    <div className="bg-[#F5F1E8] text-[#151920]">
      {/* CHAPTER 1 — PURE AMAZÓNICO CINEMA HERO */}
      <EditorialHero locale={locale} />

      {/* CHAPTER 2 — SUNLIT ALABASTER MANIFESTO (6-COL GRID) & CHAPTER 3 — SENSORY FILMSTRIP */}
      <NileRhythmSection locale={locale} />

      {/* CHAPTER 4 — COMPACT ALTERNATING LEFT/RIGHT EDITORIAL ROWS */}
      <section
        id="experiences"
        className="relative border-t border-[#151920]/10 bg-[#F5F1E8] py-14 md:py-18"
      >
        {/* Continuous 6-Column 1px Architectural Hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1680px] grid-cols-6 px-6 md:grid md:px-10 lg:px-14"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-s border-[#151920]/[0.06] last:border-e"
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#151920]/12 pb-6 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                {isAr ? "02 / أربعة عوالم على النيل" : "02 / FOUR NILE WORLDS"}
              </p>
              <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.08] text-[#151920] sm:text-5xl">
                {isAr ? "اختر إيقاعك على الماء." : "Choose Your Rhythm."}
              </h2>
            </div>

            <Link
              href={localePath(locale, "experiences")}
              className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#6B4E34] transition hover:text-[#151920]"
            >
              <span>{isAr ? "مقارنة الوجهات الأربع" : "Compare All Four"}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
            </Link>
          </div>

          <EditorialVenuesShowcase locale={locale} />
        </div>
      </section>

      {/* CHAPTER 5 — AMAZÓNICO 50/50 MAGAZINE SPLITS (COMPACT HEIGHT, ZERO EXCESS SCROLL) */}
      <section
        aria-label={isAr ? "تجارب كافو المختارة" : "Signature CAVO Experiences"}
        className="space-y-1.5 bg-[#F5F1E8] pb-1.5"
      >
        {/* SPLIT ROW 1: THE KITCHEN & MENUS + LIVE NIGHTS ON THE RIVER */}
        <div className="grid grid-cols-1 gap-1.5 bg-[#F5F1E8] lg:grid-cols-2">
          {/* LEFT: THE KITCHEN & MENUS */}
          <article className="group relative min-h-[420px] w-full bg-[#151920] text-[#F5F1E8] lg:min-h-[500px]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/media/menu/breakfast-spread.jpg"
                alt="CAVO Island Nile breakfast and kitchen spread"
                fill
                quality={88}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151920]/86 via-[#151920]/40 to-[#151920]/28" />
            </div>

            <div className="relative z-10 flex min-h-[420px] flex-col justify-end px-6 py-12 md:px-12 md:py-14 lg:min-h-[500px]">
              <div className="max-w-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C7A480]">
                  {isAr
                    ? "03 / أكثر من 378 صنفاً · من الفطار حتى الفجر"
                    : "03 / 378+ CREATIONS · DAWN TO 4:00 AM"}
                </p>
                <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#F5F1E8] sm:text-5xl">
                  {isAr ? "مطبخ كافو والقوائم" : "The Kitchen & Menus"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/82">
                  {isAr
                    ? "من فطار النيل المصري والمخبوزات الطازجة إلى مشويات الفحم والطواجن والباستا والموكتيلات المبتكرة."
                    : "Morning Nile spreads and warm pastries flowing into charcoal grills, slow-baked tajins, artisan pastas, and signature mocktails."}
                </p>
                <Link
                  href={localePath(locale, "menu")}
                  className="mt-5 inline-flex items-center gap-2.5 border-b border-[#C7A480] pb-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#F5F1E8] transition hover:border-white hover:text-[#C7A480]"
                >
                  <span>{isAr ? "استكشف القائمة الكاملة" : "Explore the Menu"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
            </div>
          </article>

          {/* RIGHT: LIVE NIGHTS ON THE RIVER */}
          <article className="group relative min-h-[420px] w-full bg-[#151920] text-[#F5F1E8] lg:min-h-[500px]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/media/real/live-night-pergola-hd.jpg"
                alt="Golden-lit evening gathering beneath CAVO Island's timber pergola on the Nile"
                fill
                quality={88}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151920]/86 via-[#151920]/42 to-[#151920]/28" />
            </div>

            <div className="relative z-10 flex min-h-[420px] flex-col justify-end px-6 py-12 md:px-12 md:py-14 lg:min-h-[500px]">
              <div className="max-w-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C7A480]">
                  {isAr
                    ? "سهرات حية · تختيستا · موسيقى كل أسبوع"
                    : "LIVE MUSIC · TAKHTISTA · NIGHTLY ATMOSPHERE"}
                </p>
                <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#F5F1E8] sm:text-5xl">
                  {isAr ? "ليالي كافو الحية" : "Live Nights on the River"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/82">
                  {isAr
                    ? "مع انعكاس أضواء الزمالك على صفحة النيل، تتألق قاعة كافو بليالي الطرب والموسيقى الحية في أجواء دافئة لا تُنسى."
                    : "As Zamalek's lights shimmer across the water, CAVO's warm timber pergola comes alive with oriental acoustic ensembles and timeless Cairo energy."}
                </p>
                <Link
                  href={localePath(locale, "gallery")}
                  className="mt-5 inline-flex items-center gap-2.5 border-b border-[#C7A480] pb-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#F5F1E8] transition hover:border-white hover:text-[#C7A480]"
                >
                  <span>{isAr ? "معرض الصور واللحظات" : "View Moments & Gallery"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* SPLIT ROW 2: YACHTS BY CAVO + CAVO ELITE */}
        <div className="grid grid-cols-1 gap-1.5 bg-[#F5F1E8] lg:grid-cols-2">
          {/* LEFT: YACHTS BY CAVO */}
          <article className="group relative min-h-[420px] w-full bg-[#151920] text-[#F5F1E8] lg:min-h-[500px]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/media/real/yacht-night-hd.jpg"
                alt="Yachts by Cavo illuminated private Nile cruiser deck at night"
                fill
                quality={88}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151920]/86 via-[#151920]/42 to-[#151920]/30" />
            </div>

            <div className="relative z-10 flex min-h-[420px] flex-col justify-end px-6 py-12 md:px-12 md:py-14 lg:min-h-[500px]">
              <div className="max-w-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C7A480]">
                  {isAr ? "رحلات ومناسبات خاصة" : "PRIVATE CHARTERS · CELEBRATIONS"}
                </p>
                <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#F5F1E8] sm:text-5xl">
                  {isAr ? "يخوت كافو الخاصة" : "Yachts by Cavo"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/80">
                  {isAr
                    ? "يختك الخاص في قلب النيل للخطوبة وأعياد الميلاد والعزومات بضيافة كاملة من مطبخ كافو."
                    : "Your own private cruiser gliding past Zamalek — tailored for proposals, birthdays, and intimate dinners on the water."}
                </p>
                <Link
                  href={localePath(locale, "private-events")}
                  className="mt-5 inline-flex items-center gap-2.5 border-b border-[#C7A480] pb-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#F5F1E8] transition hover:border-white hover:text-[#C7A480]"
                >
                  <span>{isAr ? "خطط لرحلتك الخاصة" : "Plan a Private Charter"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
            </div>
          </article>

          {/* RIGHT: CAVO ELITE · AFTER DARK */}
          <article className="group relative min-h-[420px] w-full bg-[#151920] text-[#F5F1E8] lg:min-h-[500px]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/media/venues/elite/cavo-sign-glow.jpg"
                alt="CAVO Elite backlit architecture and late-night Nile atmosphere"
                fill
                quality={88}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151920]/86 via-[#151920]/42 to-[#151920]/30" />
            </div>

            <div className="relative z-10 flex min-h-[420px] flex-col justify-end px-6 py-12 md:px-12 md:py-14 lg:min-h-[500px]">
              <div className="max-w-md">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C7A480]">
                  {isAr ? "عشاء راقٍ ولاونج مسائي" : "AFTER DARK · FINE DINING"}
                </p>
                <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#F5F1E8] sm:text-5xl">
                  {isAr ? "كافو إيليت" : "CAVO Elite"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/80">
                  {isAr
                    ? "إضاءة خافتة، بوثات مطلة على النيل، وأطباق بحرية وستيك مختارة لأمسيات أكثر هدوءاً وخصوصية."
                    : "Low-lit Nile window booths, signature seafood and prime cuts, and unhurried Cairo hospitality glowing until 4:00 AM."}
                </p>
                <Link
                  href={localePath(locale, "experiences/elite")}
                  className="mt-5 inline-flex items-center gap-2.5 border-b border-[#C7A480] pb-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#F5F1E8] transition hover:border-white hover:text-[#C7A480]"
                >
                  <span>{isAr ? "ادخل عالم إيليت" : "Enter CAVO Elite"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* CHAPTER 6 — DRAMATIC DEEP NILE INK TONAL INVERSION (ARRIVAL & TELEMETRY) */}
      <section
        id="arrival"
        className="cavo-wave-dark relative overflow-hidden bg-[#151920] py-16 text-[#F5F1E8] md:py-20"
      >
        {/* Subtle Dark-Mode 6-Column Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1680px] grid-cols-6 px-6 md:grid md:px-10 lg:px-14"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-full border-s border-[#F5F1E8]/[0.06] last:border-e"
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1680px] px-6 md:px-10 lg:px-14">
          {/* Monumental Condensed Architectural Telemetry Header */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C7A480]">
                {isAr ? "04 / الوصول والموقع" : "04 / ARRIVAL & TELEMETRY"}
              </p>
              <h2
                dir="ltr"
                className="font-watermark mt-3 text-6xl leading-[0.88] tracking-[0.01em] text-[#F5F1E8] sm:text-8xl lg:text-[7.25rem]"
              >
                ZAMALEK — NILE
              </h2>
            </div>

            <div className="md:text-end">
              <p
                dir="ltr"
                className="font-mono text-xs tracking-[0.2em] text-[#C7A480]"
              >
                [ 30° 04&apos; 08&quot; N, 31° 13&apos; 29&quot; E ]
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.24em] text-[#F5F1E8]/60">
                {isAr
                  ? "مركب نايل سيتي · الزمالك · القاهرة"
                  : "NILE CITY BOAT · ZAMALEK · CAIRO"}
              </p>
            </div>
          </div>

          {/* 3-Stat Architectural Hairline Band */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#F5F1E8]/14 border-y border-[#F5F1E8]/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-6 sm:pe-8">
              <p
                dir="ltr"
                className="font-display text-3xl font-normal italic text-[#F5F1E8] sm:text-4xl"
              >
                08:00 – 04:00
              </p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#C7A480]">
                {isAr ? "ساعات العمل يومياً" : "Daily Waterfront Hours"}
              </p>
            </div>

            <div className="py-6 sm:px-8">
              <p className="font-display text-3xl font-normal italic text-[#F5F1E8] sm:text-4xl">
                04
              </p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#C7A480]">
                {isAr ? "وجهات متميزة على النيل" : "Distinct Nile Venues"}
              </p>
            </div>

            <div className="py-6 sm:ps-8">
              <p className="font-display text-3xl font-normal italic text-[#F5F1E8] sm:text-4xl">
                378+
              </p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#C7A480]">
                {isAr ? "أصناف ومشروبات مختارة" : "Culinary & Bar Creations"}
              </p>
            </div>
          </div>

          {/* Lower 12-Col Concierge & Real Arrival Architecture Split */}
          <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="font-display text-3xl font-normal italic leading-tight text-[#F5F1E8] sm:text-4xl">
                  {isAr
                    ? "بانتظاركم على متن مركب نايل سيتي."
                    : "Moored Aboard Nile City Boat."}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5F1E8]/70">
                  {siteConfig.hoursInstagramNote[locale]}
                </p>
              </div>

              {/* 3 Direct Concierge Lines */}
              <div className="divide-y divide-[#F5F1E8]/12 border-y border-[#F5F1E8]/12">
                {siteConfig.contactLines.map((line) => (
                  <div
                    key={line.id}
                    className="flex items-center justify-between py-4 text-xs"
                  >
                    <span className="text-[#F5F1E8]/75">
                      {line.label[locale]}
                    </span>
                    <a
                      href={line.telHref}
                      dir="ltr"
                      className="inline-flex items-center gap-2 font-mono font-semibold text-[#C7A480] transition hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{line.phoneDisplay}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <ReserveTriggerButton className="cavo-btn-alabaster inline-flex h-12 items-center gap-2 rounded-full px-8 text-[11px] font-bold uppercase tracking-[0.22em]">
                  <span>{isAr ? "احجز طاولتك" : "Reserve a Table"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </ReserveTriggerButton>

                <a
                  href={siteConfig.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-[11px] font-semibold uppercase tracking-[0.2em]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#C7A480]" />
                  <span>{isAr ? "الاتجاهات" : "Directions"}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <NileMapEmbed
                locale={locale}
                className="h-[380px] sm:h-[460px]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
