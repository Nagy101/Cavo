"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";

const STORY_COPY: Record<Locale, string[]> = {
  en: (
    "Four worlds moored along the Zamalek Nile. From eight-in-the-morning sunlit espresso " +
    "under timber pergolas to golden-hour river breeze, private yacht charters facing Cairo Tower, " +
    "and candlelit tables glowing until four in the morning."
  ).split(" "),
  ar: (
    "أربعة عوالم على ضفاف النيل في الزمالك. من قهوة الصباح المشمسة تحت الأخشاب الدافئة، " +
    "إلى نسمة الغروب فوق سطح المركب، ورحلات اليخت الخاص أمام برج القاهرة، " +
    "وحتى عشاء هادئ وسهرات مضيئة تستمر حتى الرابعة فجراً."
  ).split(" "),
};

const NILE_HOURS = [
  {
    id: "morning",
    hour: "08:00",
    period: { en: "Morning", ar: "الصباح" },
    title: { en: "Sunlit Nile Breakfast", ar: "فطار الصباح على النيل" },
    note: {
      en: "Flaky croissants, Egyptian spreads, and specialty espresso.",
      ar: "كرواسون طازج وفطار مصري وقهوة مختصة أمام المياه.",
    },
    image: "/media/menu/times/morning-nile-table.jpg",
    href: "menu",
  },
  {
    id: "afternoon",
    hour: "14:00",
    period: { en: "Afternoon", ar: "الظهيرة" },
    title: { en: "Waterfront Long Lunch", ar: "غداء رايق على النيل" },
    note: {
      en: "Wood-fired pizza, crisp salads, and passing feluccas.",
      ar: "بيتزا طازجة وسلطات ومشروبات باردة وسط هواء النيل.",
    },
    image: "/media/menu/times/afternoon-nile-table.jpg",
    href: "experiences/main-restaurant",
  },
  {
    id: "sunset",
    hour: "18:00",
    period: { en: "Golden Hour", ar: "الغروب" },
    title: { en: "Sunset Grills & Deck", ar: "الغروب والمشويات" },
    note: {
      en: "Amber skies over Zamalek, charcoal grills, and sunset mocktails.",
      ar: "أجمل ساعة على النيل مع مشويات الفحم والموكتيلات.",
    },
    image: "/media/menu/times/sunset-nile-table.jpg",
    href: "experiences/boat",
  },
  {
    id: "night",
    hour: "23:00",
    period: { en: "After Dark", ar: "الليل" },
    title: { en: "Candlelit Until 4 AM", ar: "سهرة حتى الرابعة فجراً" },
    note: {
      en: "Intimate table lamps, CAVO Elite dining, and live music nights.",
      ar: "إضاءة خافتة، عشاء كافو إيليت، وليالي الطرب الحي.",
    },
    image: "/media/menu/times/night-nile-table.jpg",
    href: "experiences/elite",
  },
] as const;

export function NileRhythmSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const storyRef = useRef<HTMLDivElement>(null);
  const [litRatio, setLitRatio] = useState(0.22);
  const [activeHour, setActiveHour] = useState(2);

  const words = STORY_COPY[locale];

  useEffect(() => {
    const update = () => {
      const el = storyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.2 - rect.height * 0.2;
      const ratio = (start - rect.top) / Math.max(start - end, 1);
      setLitRatio(Math.min(Math.max(ratio, 0.08), 1));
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
      id="nile-rhythm"
      className="relative border-b border-white/10 bg-[#0e0b09] px-5 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Scroll-Illuminated Manifesto */}
        <div ref={storyRef} className="max-w-5xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {isAr ? "من الصباح حتى الرابعة فجراً" : "FROM DAWN TO 4:00 AM"}
          </p>

          <p className="font-display mt-6 text-3xl font-medium leading-[1.35] tracking-tight sm:text-5xl md:text-[3.4rem] md:leading-[1.25]">
            {words.map((word, idx) => {
              const lit = idx < litCount;
              return (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block transition-colors duration-300"
                  style={{
                    color: lit ? "#f5efe6" : "rgba(245, 239, 230, 0.18)",
                  }}
                >
                  {word}&nbsp;
                </span>
              );
            })}
          </p>
        </div>

        {/* Interactive Four Hours on the Nile Strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:flex lg:h-[440px] lg:gap-4">
          {NILE_HOURS.map((item, idx) => {
            const expanded = idx === activeHour;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveHour(idx)}
                onClick={() => setActiveHour(idx)}
                className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#16110d] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  expanded ? "h-[340px] lg:h-full lg:flex-[2.2]" : "h-[260px] lg:h-full lg:flex-1"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={`object-cover transition-transform duration-1000 ease-out ${
                    expanded ? "scale-105" : "scale-100 opacity-75 group-hover:opacity-95"
                  }`}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0e0b09]/75 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b09]/92 via-[#0e0b09]/35 to-transparent" />

                <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-[#0e0b09]/65 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#dfbe8d] backdrop-blur-md">
                    {item.hour}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#0e0b09]/65 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                    {item.period[locale]}
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5">
                  <h3 className="font-display text-2xl italic text-white sm:text-3xl">
                    {item.title[locale]}
                  </h3>
                  <p
                    className={`mt-2 max-w-md text-xs leading-relaxed text-white/75 transition-opacity duration-500 sm:text-sm ${
                      expanded ? "opacity-100" : "lg:line-clamp-1 lg:opacity-70"
                    }`}
                  >
                    {item.note[locale]}
                  </p>
                  {expanded && (
                    <Link
                      href={localePath(locale, item.href)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#dfbe8d] transition hover:text-white"
                    >
                      <span>{isAr ? "استكشف" : "Explore"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
