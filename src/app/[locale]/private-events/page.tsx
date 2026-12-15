import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { EventPlannerForm } from "@/components/EventPlannerForm";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  CurtainMediaFrame,
  EditorialReveal,
} from "@/components/motion/RevealStage";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
import { buildWhatsAppUrl } from "@/data/site";
import { privateYachtInquiryFormats } from "@/data/venues";
import { isValidLocale, localePath } from "@/lib/i18n";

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
        ? "المناسبات الخاصة واليخت"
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

  const eyebrowTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.26em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";
  const containerPad =
    "mx-auto max-w-[1680px] px-5 md:px-10 lg:ps-14 lg:pe-16 xl:pe-20";

  const yachtWa = buildWhatsAppUrl(
    "201286666482",
    isAr
      ? "مرحباً فريق يخوت كافو، أرغب في الاستفسار عن حجز يخت أو مناسبة خاصة."
      : "Hello Yachts by Cavo, I would like to inquire about a private yacht charter or event."
  );

  return (
    <div className="relative min-h-screen bg-[#F5F1E8] text-[#151920]">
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

      {/* CHAPTER 1 — SUNLIT EDITORIAL SPLIT OPENING */}
      <header className={`relative z-10 pt-[82px] pb-12 md:pt-[92px] md:pb-16 ${containerPad}`}>
        <div
          className={`flex items-center justify-between border-b border-[#151920]/12 pb-2.5 text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}
        >
          <span>
            {isAr
              ? "يخوت كافو · مناسبات خاصة وحجوزات VIP"
              : "YACHTS BY CAVO · PRIVATE EVENTS & CHARTERS"}
          </span>
          <span className="hidden text-[#5A616D] sm:inline">
            {isAr ? "مرسى نايل سيتي · الزمالك" : "NILE CITY MOORING · ZAMALEK"}
          </span>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            <h1 className="font-display text-[2.55rem] font-normal italic leading-[1.06] text-[#151920] sm:text-5xl lg:text-[3.85rem]">
              {isAr
                ? "احتفل بمناسبتك الخاصة على صفحة النيل."
                : "Private Celebrations, Afloat on the Nile."}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#5A616D] sm:text-[15px]">
              {isAr
                ? "سواء عيد ميلاد، خطوبة وقت الغروب، أو عشاء عمل خاص — شاركنا رؤيتك وسينسّق معك فريق يخوت كافو كل تفصيلة من الديكور حتى السفرة والإبحار."
                : "From golden-hour proposals and milestone birthdays to private executive cruises — share your vision and our Yachts by Cavo hosts will choreograph every detail."}
            </p>

            {/* Architectural Spec Strip */}
            <div className="grid grid-cols-3 gap-4 border-y border-[#151920]/12 py-4">
              <div>
                <p className={`text-[10px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                  {isAr ? "الضيوف" : "CAPACITY"}
                </p>
                <p className="mt-1 font-mono text-sm font-bold tabular-nums text-[#151920]">
                  {isAr ? "من 2 إلى 250" : "2 – 250"}
                </p>
              </div>
              <div className="border-s border-[#151920]/12 ps-4">
                <p className={`text-[10px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                  {isAr ? "الإعداد" : "CURATION"}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#151920]">
                  {isAr ? "ديكور وسفرة كاملة" : "Tailored Decor & Dining"}
                </p>
              </div>
              <div className="border-s border-[#151920]/12 ps-4">
                <p className={`text-[10px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                  {isAr ? "مكتب اليخوت" : "YACHTS DESK"}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#151920]">
                  {isAr ? "تنسيق مباشر يومياً" : "Direct Daily Concierge"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Magnetic>
                <a
                  href="#charter-planner"
                  className={`cavo-btn-bronze inline-flex h-11 items-center gap-2 rounded-full px-7 text-[11px] font-bold ${btnTrack}`}
                >
                  <span>{isAr ? "صمّم مناسبتك الآن" : "Plan Your Event"}</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </Magnetic>
              <a
                href={yachtWa}
                target="_blank"
                rel="noopener noreferrer"
                className={`cavo-btn-ink-outline inline-flex h-11 items-center gap-2 rounded-full px-5 text-[11px] font-bold ${btnTrack}`}
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#6B4E34]" />
                <span>{isAr ? "واتساب اليخوت" : "WhatsApp Desk"}</span>
              </a>
              <a
                href="tel:+201286666482"
                dir="ltr"
                className="inline-flex h-11 items-center gap-1.5 px-2 font-mono text-xs font-semibold tabular-nums text-[#6B4E34] transition hover:text-[#151920]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>+20 128 666 6482</span>
              </a>
            </div>
          </div>

          {/* Right 6 Cols: Museum-Matted Dual Real HD Yacht Showcase */}
          <div className="lg:col-span-6">
            <div className="border border-[#151920]/12 bg-[#EFE9DE] p-3 shadow-[0_32px_80px_-40px_rgba(21,25,32,0.28)] sm:p-4">
              <div className="grid grid-cols-12 gap-3">
                <CurtainMediaFrame
                  cursor="view"
                  parallax={false}
                  className="col-span-12 aspect-[16/10] bg-[#DDD5C7] sm:col-span-8 sm:aspect-[4/3]"
                >
                  <Image
                    src="/media/real/yacht-day-hd.jpg"
                    alt="Yachts by Cavo Daytime Nile Charter"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover object-center"
                  />
                  <WebGLPhotoCurtain src="/media/real/yacht-day-hd.jpg" intensity={0.85} />
                </CurtainMediaFrame>
                <CurtainMediaFrame
                  cursor="view"
                  parallax={false}
                  className="col-span-12 aspect-[16/9] bg-[#DDD5C7] sm:col-span-4 sm:aspect-auto"
                >
                  <Image
                    src="/media/real/yacht-night-hd.jpg"
                    alt="Yachts by Cavo Evening Cruise"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 20vw"
                    className="object-cover object-center"
                  />
                  <WebGLPhotoCurtain src="/media/real/yacht-night-hd.jpg" intensity={0.85} />
                </CurtainMediaFrame>
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-[#5A616D]">
                <span className="font-display text-base italic text-[#151920]">
                  {isAr ? "يخوت كافو · إبحار خاص من الزمالك" : "Yachts by Cavo · Private Zamalek Sailings"}
                </span>
                <Link
                  href={localePath(locale, "experiences/private-yacht")}
                  className="inline-flex items-center gap-1 font-semibold text-[#6B4E34] transition hover:text-[#151920]"
                >
                  <span>{isAr ? "تفاصيل اليخت" : "Explore Yacht"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CHAPTER 2 — THREE CURATED CHARTER FORMATS */}
      <section className="relative z-10 border-y border-[#151920]/10 bg-[#EFE9DE]/75 py-12 md:py-16">
        <div className={containerPad}>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
                {isAr ? "تنسيقات مقترحة للمناسبات" : "CURATED CHARTER FORMATS"}
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-normal italic text-[#151920] sm:text-4xl">
                {isAr ? "ثلاث تجارب مُصمَّمة لاحتفالك." : "Three Signature Ways to Celebrate."}
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#5A616D]">
              {isAr
                ? "كل تنسيق قابل للتخصيص بالكامل من حيث عدد الضيوف، قائمة الطعام، والتوقيت."
                : "Every format is fully bespoke — tailored around your guest list, culinary spread, and sailing hour."}
            </p>
          </div>

          <EditorialReveal className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {privateYachtInquiryFormats.map((fmt, idx) => (
              <div
                key={fmt.id}
                className="flex flex-col justify-between border border-[#151920]/10 bg-[#F5F1E8] p-6 transition-all duration-300 hover:border-[#6B4E34]/45 hover:shadow-[0_24px_55px_-34px_rgba(21,25,32,0.2)]"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold tabular-nums text-[#6B4E34]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-normal italic text-[#151920] sm:text-[1.7rem]">
                    {fmt.name[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A616D]">
                    {fmt.subtitle[locale]}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#151920]/10 pt-4 text-xs text-[#151920]/85">
                    {fmt.suggestedFocus[locale].map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B4E34]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#charter-planner"
                  className={`mt-6 inline-flex items-center gap-1.5 border-t border-[#151920]/10 pt-4 text-[11px] font-bold text-[#6B4E34] transition hover:text-[#151920] ${btnTrack}`}
                >
                  <span>{isAr ? "اطلب هذا التنسيق" : "Inquire About Format"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </a>
              </div>
            ))}
          </EditorialReveal>
        </div>
      </section>

      {/* CHAPTER 3 — INTERACTIVE CHARTER & EVENT PLANNER */}
      <section
        id="charter-planner"
        className={`relative z-10 scroll-mt-24 py-12 md:py-16 ${containerPad}`}
      >
        <div className="mb-8 max-w-2xl">
          <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
            {isAr ? "خطّط مناسبتك في دقيقتين" : "TAILORED EVENT BRIEF"}
          </p>
          <h2 className="font-display mt-1.5 text-3xl font-normal italic text-[#151920] sm:text-4xl">
            {isAr
              ? "شاركنا تفاصيل احتفالك وسيتواصل معك فريق التنسيق فوراً."
              : "Share Your Vision with Our Private Events Desk."}
          </h2>
        </div>

        <EventPlannerForm locale={locale} />
      </section>
    </div>
  );
}
