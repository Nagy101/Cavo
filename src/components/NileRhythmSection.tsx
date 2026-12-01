"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { localePath, type Locale } from "@/lib/i18n";

const MANIFESTO_WORDS: Record<Locale, string[]> = {
  en: (
    "Four worlds moored along the Zamalek Nile. From eight-in-the-morning sunlit espresso " +
    "under sculpted timber pergolas to golden-hour river breeze, private yacht charters facing Cairo Tower, " +
    "and candlelit tables glowing until four in the morning."
  ).split(" "),
  ar: (
    "أربعة عوالم على ضفاف النيل في الزمالك. من قهوة الثامنة صباحاً تحت الأخشاب الدافئة، " +
    "إلى نسمة الغروب فوق سطح المركب، ورحلات اليخت الخاص أمام برج القاهرة، " +
    "وحتى عشاء هادئ وأمسيات مضيئة تستمر حتى الرابعة فجراً."
  ).split(" "),
};

interface SensoryFrame {
  src: string;
  alt: string;
  sizeClass: string;
}

// 100% REAL HIGH-RES CAVO ISLAND PHOTOGRAPHY — COMPACT GALLERY CADENCE, ZERO ZOOM
const SENSORY_FRAMES: SensoryFrame[] = [
  {
    src: "/media/real/boat-arch-hd.jpg",
    alt: "CAVO Island iconic riverside entrance arch in Zamalek",
    sizeClass: "w-[250px] sm:w-[320px] aspect-[3/2]",
  },
  {
    src: "/media/real/nile-breakfast-hd.jpg",
    alt: "Traditional Egyptian feteer and morning breakfast overlooking the Nile",
    sizeClass: "w-[180px] sm:w-[225px] aspect-[3/4]",
  },
  {
    src: "/media/hero/main-evening.jpg",
    alt: "Warm illuminated timber pergola at CAVO Island at twilight",
    sizeClass: "w-[260px] sm:w-[335px] aspect-[16/10]",
  },
  {
    src: "/media/real/yacht-day-hd.jpg",
    alt: "Yachts by Cavo private cruiser deck with cognac booths on the Nile",
    sizeClass: "w-[185px] sm:w-[230px] aspect-[3/4]",
  },
  {
    src: "/media/real/cavo-kofta-hd.jpg",
    alt: "Charcoal-grilled kofta platter served with signature CAVO linens",
    sizeClass: "w-[215px] sm:w-[265px] aspect-square",
  },
  {
    src: "/media/real/elite-lobster-hd.jpg",
    alt: "Whole roasted lobster by candlelight inside CAVO Elite",
    sizeClass: "w-[185px] sm:w-[230px] aspect-[3/4]",
  },
  {
    src: "/media/real/boat-lounge-hd.jpg",
    alt: "Curved bouclé seating under CAVO's sunlit glass and timber roof",
    sizeClass: "w-[185px] sm:w-[230px] aspect-[3/4]",
  },
  {
    src: "/media/real/nile-steak-hd.jpg",
    alt: "Window-side steak dinner overlooking the Nile river",
    sizeClass: "w-[185px] sm:w-[225px] aspect-[3/4]",
  },
];

/**
 * CHAPTER 2 — SUNLIT ALABASTER EDITORIAL MANIFESTO (White Desert 6-Column Architectural Grid)
 * CHAPTER 3 — CONTINUOUS CAPTIONLESS SENSORY FILMSTRIP (Amazónico Section 3)
 */
export function NileRhythmSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const storyRef = useRef<HTMLDivElement>(null);
  const [litRatio, setLitRatio] = useState(0.28);

  const words = MANIFESTO_WORDS[locale];

  useEffect(() => {
    const update = () => {
      const el = storyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.22 - rect.height * 0.25;
      const ratio = (start - rect.top) / Math.max(start - end, 1);
      setLitRatio(Math.min(Math.max(ratio, 0.14), 1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const litCount = Math.round(litRatio * words.length);

  return (
    <section
      id="cavo-manifesto"
      className="relative bg-[#F5F1E8] text-[#151920]"
    >
      {/* Persistent White Desert 6-Column 1px Architectural Hairline Grid */}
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

      {/* CHAPTER 2 — EDITORIAL MANIFESTO */}
      <div className="relative z-10 mx-auto max-w-[1680px] px-6 pt-16 pb-12 md:px-10 lg:px-14 md:pt-20 md:pb-16">
        {/* Top Architectural Metadata Row */}
        <div className="flex items-center justify-between border-b border-[#151920]/12 pb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
          <span>
            {isAr ? "01 / الجزيرة على النيل" : "01 / THE SANCTUARY"}
          </span>
          <span className="text-[#5A616D]">
            {isAr ? "الزمالك · مركب نايل سيتي" : "ZAMALEK · NILE CITY BOAT"}
          </span>
        </div>

        {/* Scroll-Illuminated Serif Manifesto */}
        <div ref={storyRef} className="mt-8 max-w-5xl md:mt-10">
          <p className="font-display text-2xl font-normal leading-[1.32] tracking-[-0.01em] sm:text-4xl md:text-[2.75rem] md:leading-[1.24]">
            {words.map((word, idx) => {
              const lit = idx < litCount;
              return (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block transition-colors duration-300"
                  style={{
                    color: lit ? "#151920" : "rgba(21, 25, 32, 0.22)",
                  }}
                >
                  {word}&nbsp;
                </span>
              );
            })}
          </p>
        </div>

        {/* White Desert Hanging-Indent Invitation & Restrained Dual CTAs */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-12">
          <div className="md:col-span-5" />
          <div className="space-y-5 md:col-span-7">
            <p className="max-w-lg text-sm leading-relaxed text-[#5A616D]">
              {isAr
                ? "وجهة ضيافة متكاملة تجمع بين المطبخ المتقن والعمارة الدافئة وإطلالة النيل المفتوحة — سواء جئت لفطار الصباح أو لعشاء هادئ أو للاحتفال على متن يختك الخاص."
                : "A singular Cairo destination uniting craft dining, sculptural timber architecture, and unbroken Nile views — whether you arrive for morning espresso, sunset drinks, or a private celebration on the water."}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openCavoReserve()}
                className="cavo-btn-bronze inline-flex h-11 items-center justify-center rounded-full px-7 text-[11px] font-bold uppercase tracking-[0.22em]"
              >
                {isAr ? "احجز طاولتك" : "Reserve a Table"}
              </button>

              <Link
                href={localePath(locale, "menu")}
                className="cavo-btn-ink-outline inline-flex h-11 items-center gap-2 rounded-full px-6 text-[11px] font-bold uppercase tracking-[0.2em]"
              >
                <span>{isAr ? "تصفح القوائم" : "Explore Menus"}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CHAPTER 3 — CONTINUOUS CAPTIONLESS SENSORY FILMSTRIP (Amazónico Section 3) */}
      <div
        aria-label={isAr ? "لقطات حقيقية من كافو آيلاند" : "Sensory glimpses of CAVO Island"}
        className="relative z-10 w-full overflow-hidden pb-14 pt-2 md:pb-16"
        dir="ltr"
      >
        <div className="cavo-sensory-marquee items-end gap-4 md:gap-6">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-end gap-4 pe-4 md:gap-6 md:pe-6"
            >
              {SENSORY_FRAMES.map((frame, frameIdx) => (
                <div
                  key={`${dupIndex}-${frameIdx}`}
                  className={`relative shrink-0 overflow-hidden bg-[#DDD5C7] ${frame.sizeClass}`}
                >
                  <Image
                    src={frame.src}
                    alt={dupIndex === 0 ? frame.alt : ""}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 320px, 430px"
                    className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
