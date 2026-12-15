import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { EditorialHero } from "@/components/EditorialHero";
import { EditorialVenuesShowcase } from "@/components/EditorialVenuesShowcase";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  CurtainMediaFrame,
  EditorialReveal,
} from "@/components/motion/RevealStage";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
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
  const eyebrowTrack = isAr ? "" : "uppercase tracking-[0.28em]";
  const btnTrack = isAr ? "" : "uppercase tracking-[0.22em]";

  const splitCards = [
    {
      image: "/media/menu/breakfast-spread.jpg",
      alt: "CAVO Island Nile breakfast and kitchen spread",
      eyebrow: isAr
        ? "03 / أكثر من 378 صنفاً · من الفطار حتى الفجر"
        : "03 / 378+ CREATIONS · DAWN TO 4:00 AM",
      title: isAr ? "مطبخ كافو والقوائم" : "The Kitchen & Menus",
      desc: isAr
        ? "من فطار النيل المصري والمخبوزات الطازجة إلى مشويات الفحم والطواجن والباستا والموكتيلات المبتكرة."
        : "Morning Nile spreads and warm pastries flowing into charcoal grills, slow-baked tajins, artisan pastas, and signature mocktails.",
      cta: isAr ? "استكشف القائمة الكاملة" : "Explore the Menu",
      href: localePath(locale, "menu"),
    },
    {
      image: "/media/real/live-night-pergola-hd.jpg",
      alt: "Golden-lit evening gathering beneath CAVO Island's timber pergola on the Nile",
      eyebrow: isAr
        ? "سهرات حية · تختيستا · موسيقى كل أسبوع"
        : "LIVE MUSIC · TAKHTISTA · NIGHTLY ATMOSPHERE",
      title: isAr ? "ليالي كافو واللقطات" : "Live Nights & Gallery",
      desc: isAr
        ? "مع انعكاس أضواء الزمالك على صفحة النيل، تتألق قاعة كافو بليالي الطرب والموسيقى الحية في أجواء دافئة لا تُنسى."
        : "As Zamalek's lights shimmer across the water, CAVO's warm timber pergola comes alive with oriental acoustic ensembles and timeless Cairo energy.",
      cta: isAr ? "معرض الصور واللحظات" : "View Moments & Gallery",
      href: localePath(locale, "gallery"),
    },
  ];

  return (
    <div className="bg-[#F5F1E8] text-[#151920]">
      {/* CHAPTER 1 — PURE CINEMA HERO */}
      <EditorialHero locale={locale} />

      {/* CHAPTER 2 — SUNLIT ALABASTER MANIFESTO & CHAPTER 3 — SENSORY FILMSTRIP */}
      <NileRhythmSection locale={locale} />

      {/* CHAPTER 4 — ALTERNATING LEFT/RIGHT EDITORIAL VENUES WITH WEBGL SHADER */}
      <section
        id="experiences"
        className="relative border-t border-[#151920]/10 bg-[#F5F1E8] py-16 md:py-22"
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
          <EditorialReveal className="mb-8 flex flex-col justify-between gap-4 border-b border-[#151920]/12 pb-6 md:mb-10 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p
                className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}
              >
                {isAr ? "02 / أربعة عوالم على النيل" : "02 / FOUR NILE WORLDS"}
              </p>
              <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.08] text-[#151920] sm:text-5xl">
                {isAr ? "اختر إيقاعك على الماء." : "Choose Your Rhythm."}
              </h2>
            </div>

            <Link
              href={localePath(locale, "experiences")}
              className={`group inline-flex shrink-0 items-center gap-2 text-[11px] font-bold text-[#6B4E34] transition hover:text-[#151920] ${btnTrack}`}
            >
              <span>
                {isAr ? "كل التجارب والمناسبات" : "All Experiences & Events"}
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
            </Link>
          </EditorialReveal>

          <EditorialVenuesShowcase locale={locale} />
        </div>
      </section>

      {/* CHAPTER 5 — SINGLE 50/50 MAGAZINE SPLIT (KITCHEN & LIVE NIGHTS — ZERO DUPLICATE VENUES) */}
      <section
        aria-label={isAr ? "المطبخ والليالي الحية" : "Kitchen & Live Nights"}
        className="bg-[#F5F1E8] pb-1.5"
      >
        <div className="grid grid-cols-1 gap-1.5 bg-[#F5F1E8] lg:grid-cols-2">
          {splitCards.map((card) => (
            <article
              key={card.href}
              data-cursor="explore"
              className="group relative min-h-[430px] w-full overflow-hidden bg-[#151920] text-[#F5F1E8] lg:min-h-[510px]"
            >
              <CurtainMediaFrame
                cursor="explore"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  quality={88}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <WebGLPhotoCurtain src={card.image} intensity={0.75} />
                <div className="absolute inset-0 z-[3] bg-gradient-to-t from-[#151920]/88 via-[#151920]/42 to-[#151920]/26" />
              </CurtainMediaFrame>

              <div className="relative z-10 flex min-h-[430px] flex-col justify-end px-6 py-12 md:px-12 md:py-14 lg:min-h-[510px]">
                <EditorialReveal className="max-w-md" y={18}>
                  <p
                    className={`text-[10.5px] font-bold text-[#C7A480] ${eyebrowTrack}`}
                  >
                    {card.eyebrow}
                  </p>
                  <h2 className="font-display mt-2 text-4xl font-normal italic leading-[1.06] text-[#F5F1E8] sm:text-5xl">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/84">
                    {card.desc}
                  </p>
                  <Link
                    href={card.href}
                    className={`mt-5 inline-flex items-center gap-2.5 border-b border-[#C7A480] pb-1 text-[11px] font-bold text-[#F5F1E8] transition hover:border-white hover:text-[#C7A480] ${btnTrack}`}
                  >
                    <span>{card.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                  </Link>
                </EditorialReveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CHAPTER 6 — DRAMATIC DEEP NILE INK TONAL INVERSION (ARRIVAL & TELEMETRY) */}
      <section
        id="arrival"
        className="cavo-wave-dark relative overflow-hidden bg-[#151920] py-16 text-[#F5F1E8] md:py-22"
      >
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
          <EditorialReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p
                className={`text-[10.5px] font-bold text-[#C7A480] ${eyebrowTrack}`}
              >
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
                className="font-mono text-xs tabular-nums tracking-[0.2em] text-[#C7A480]"
              >
                [ 30° 04&apos; 08&quot; N, 31° 13&apos; 29&quot; E ]
              </p>
              <p
                className={`mt-1.5 text-xs text-[#F5F1E8]/65 ${
                  isAr ? "" : "uppercase tracking-[0.24em]"
                }`}
              >
                {isAr
                  ? "مركب نايل سيتي · الزمالك · القاهرة"
                  : "NILE CITY BOAT · ZAMALEK · CAIRO"}
              </p>
            </div>
          </EditorialReveal>

          {/* 3-Stat Architectural Hairline Band */}
          <EditorialReveal
            delay={0.08}
            className="mt-12 grid grid-cols-1 divide-y divide-[#F5F1E8]/14 border-y border-[#F5F1E8]/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            <div className="py-6 sm:pe-8">
              <p
                dir="ltr"
                className="font-display text-3xl font-normal italic tabular-nums text-[#F5F1E8] sm:text-4xl"
              >
                08:00 – 04:00
              </p>
              <p
                className={`mt-1.5 text-[10.5px] font-bold text-[#C7A480] ${eyebrowTrack}`}
              >
                {isAr ? "ساعات العمل يومياً" : "Daily Waterfront Hours"}
              </p>
            </div>

            <div className="py-6 sm:px-8">
              <p className="font-display text-3xl font-normal italic tabular-nums text-[#F5F1E8] sm:text-4xl">
                04
              </p>
              <p
                className={`mt-1.5 text-[10.5px] font-bold text-[#C7A480] ${eyebrowTrack}`}
              >
                {isAr ? "وجهات متميزة على النيل" : "Distinct Nile Venues"}
              </p>
            </div>

            <div className="py-6 sm:ps-8">
              <p className="font-display text-3xl font-normal italic tabular-nums text-[#F5F1E8] sm:text-4xl">
                378+
              </p>
              <p
                className={`mt-1.5 text-[10.5px] font-bold text-[#C7A480] ${eyebrowTrack}`}
              >
                {isAr ? "أصناف ومشروبات مختارة" : "Culinary & Bar Creations"}
              </p>
            </div>
          </EditorialReveal>

          {/* Lower 12-Col Concierge & Real Arrival Architecture Split (zero phone duplication with Footer) */}
          <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <EditorialReveal className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="font-display text-3xl font-normal italic leading-tight text-[#F5F1E8] sm:text-4xl">
                  {isAr
                    ? "بانتظاركم على متن مركب نايل سيتي."
                    : "Moored Aboard Nile City Boat."}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5F1E8]/74">
                  {siteConfig.hoursInstagramNote[locale]}
                </p>
                <p className="text-xs leading-relaxed text-[#F5F1E8]/58">
                  {isAr
                    ? "اختر طاولتك على النيل أو نسّق مناسبتك الخاصة مباشرة مع فريق الاستقبال في خطوة واحدة."
                    : "Reserve your waterside table or arrange a private Nile celebration directly with our Zamalek host team."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Magnetic>
                  <ReserveTriggerButton
                    className={`cavo-btn-alabaster inline-flex h-12 items-center gap-2 rounded-full px-8 text-[11px] font-bold ${btnTrack}`}
                  >
                    <span>{isAr ? "احجز طاولتك" : "Reserve Your Table"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </ReserveTriggerButton>
                </Magnetic>

                <Link
                  href={localePath(locale, "contact")}
                  className={`cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-[11px] font-semibold ${btnTrack}`}
                >
                  <span>{isAr ? "تواصل والأسئلة الشائعة" : "Contact & FAQ"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
            </EditorialReveal>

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
