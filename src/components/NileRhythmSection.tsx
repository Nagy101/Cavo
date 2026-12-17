"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EditorialReveal } from "@/components/motion/RevealStage";
import { localePath, type Locale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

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
  offsetClass: string;
}

const SENSORY_FRAMES: SensoryFrame[] = [
  {
    src: "/media/real/boat-arch-hd.jpg",
    alt: "CAVO Island iconic riverside entrance arch in Zamalek",
    sizeClass: "w-[250px] sm:w-[325px] aspect-[3/2]",
    offsetClass: "mb-2",
  },
  {
    src: "/media/real/nile-breakfast-hd.jpg",
    alt: "Traditional Egyptian feteer and morning breakfast overlooking the Nile",
    sizeClass: "w-[180px] sm:w-[225px] aspect-[3/4]",
    offsetClass: "mb-8",
  },
  {
    src: "/media/hero/main-evening.jpg",
    alt: "Warm illuminated timber pergola at CAVO Island at twilight",
    sizeClass: "w-[260px] sm:w-[340px] aspect-[16/10]",
    offsetClass: "mb-0",
  },
  {
    src: "/media/real/yacht-day-hd.jpg",
    alt: "Yachts by Cavo private cruiser deck with cognac booths on the Nile",
    sizeClass: "w-[185px] sm:w-[230px] aspect-[3/4]",
    offsetClass: "mb-6",
  },
  {
    src: "/media/real/cavo-kofta-hd.jpg",
    alt: "Charcoal-grilled kofta platter served with signature CAVO linens",
    sizeClass: "w-[215px] sm:w-[265px] aspect-square",
    offsetClass: "mb-3",
  },
  {
    src: "/media/real/elite-lobster-hd.jpg",
    alt: "Whole roasted lobster by candlelight inside CAVO Elite",
    sizeClass: "w-[185px] sm:w-[230px] aspect-[3/4]",
    offsetClass: "mb-8",
  },
  {
    src: "/media/real/boat-lounge-hd.jpg",
    alt: "Curved bouclé seating under CAVO's sunlit glass and timber roof",
    sizeClass: "w-[185px] sm:w-[230px] aspect-[3/4]",
    offsetClass: "mb-1",
  },
  {
    src: "/media/real/nile-steak-hd.jpg",
    alt: "Window-side steak dinner overlooking the Nile river",
    sizeClass: "w-[185px] sm:w-[225px] aspect-[3/4]",
    offsetClass: "mb-5",
  },
];

/**
 * CHAPTER 2 — SUNLIT ALABASTER EDITORIAL MANIFESTO (Zero-Rerender GSAP ScrollTrigger Word Illumination)
 * CHAPTER 3 — CONTINUOUS SENSORY FILMSTRIP WITH GALLERY CADENCE & SCROLL-VELOCITY DRIFT
 */
export function NileRhythmSection({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const storyRef = useRef<HTMLDivElement>(null);
  const stripWrapRef = useRef<HTMLDivElement>(null);
  const stripShiftRef = useRef<HTMLDivElement>(null);
  const [stripNearViewport, setStripNearViewport] = useState(false);

  const words = MANIFESTO_WORDS[locale];

  useEffect(() => {
    const stripWrap = stripWrapRef.current;
    if (!stripWrap || stripNearViewport) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStripNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    io.observe(stripWrap);
    return () => io.disconnect();
  }, [stripNearViewport]);

  useEffect(() => {
    const story = storyRef.current;
    const stripWrap = stripWrapRef.current;
    const stripShift = stripShiftRef.current;
    if (!story) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const wordEls = story.querySelectorAll<HTMLElement>("[data-manifesto-word]");
    if (prefersReduced) {
      wordEls.forEach((w) => {
        w.style.opacity = "1";
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.045,
          ease: "none",
          scrollTrigger: {
            trigger: story,
            start: "top 86%",
            end: "bottom 42%",
            scrub: 0.45,
          },
        }
      );

      if (stripWrap && stripShift) {
        gsap.fromTo(
          stripShift,
          { xPercent: 0 },
          {
            xPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: stripWrap,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          }
        );
      }
    }, story);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section
      id="cavo-manifesto"
      className="relative bg-[#F5F1E8] text-[#151920]"
    >
      {/* Persistent 6-Column 1px Architectural Hairline Grid */}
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
      <div className="relative z-10 mx-auto max-w-[1680px] px-6 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16 lg:px-14">
        <div
          className={`flex items-center justify-between border-b border-[#151920]/12 pb-4 text-[10.5px] font-bold text-[#6B4E34] ${
            isAr ? "" : "uppercase tracking-[0.28em]"
          }`}
        >
          <span>{isAr ? "01 / الجزيرة على النيل" : "01 / THE SANCTUARY"}</span>
          <span className="text-[#5A616D]">
            {isAr ? "الزمالك · مركب نايل سيتي" : "ZAMALEK · NILE CITY BOAT"}
          </span>
        </div>

        {/* GPU-Driven Scroll-Illuminated Serif Manifesto (Zero React Scroll Re-renders!) */}
        <div ref={storyRef} className="mt-8 max-w-5xl md:mt-10">
          <p
            className={`font-display text-2xl font-normal text-[#151920] sm:text-4xl md:text-[2.75rem] ${
              isAr
                ? "leading-[1.45] md:leading-[1.38]"
                : "leading-[1.32] tracking-[-0.01em] md:leading-[1.24]"
            }`}
          >
            {words.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                data-manifesto-word
                className="inline-block"
                style={{ opacity: idx < 5 ? 1 : 0.22 }}
              >
                {word}&nbsp;
              </span>
            ))}
          </p>
        </div>

        {/* Hanging-Indent Editorial Subtitle (zero duplicate Reserve CTA right beneath Hero) */}
        <EditorialReveal className="mt-7 grid grid-cols-1 gap-6 md:mt-9 md:grid-cols-12">
          <div className="md:col-span-5" />
          <div className="md:col-span-7">
            <p className="max-w-lg text-sm leading-relaxed text-[#5A616D] sm:text-[15px]">
              {isAr
                ? "وجهة ضيافة متكاملة تجمع بين المطبخ المتقن والعمارة الدافئة وإطلالة النيل المفتوحة — سواء جئت لفطار الصباح أو لعشاء هادئ أو للاحتفال على متن يختك الخاص."
                : "A singular Cairo destination uniting craft dining, sculptural timber architecture, and unbroken Nile views — whether you arrive for morning espresso, sunset drinks, or a private celebration on the water."}
            </p>
          </div>
        </EditorialReveal>
      </div>

      {/* CHAPTER 3 — CONTINUOUS SENSORY FILMSTRIP WITH STAGGERED GALLERY CADENCE */}
      <div
        ref={stripWrapRef}
        aria-label={
          isAr ? "لقطات حقيقية من كافو آيلاند" : "Sensory glimpses of CAVO Island"
        }
        className="relative z-10 w-full overflow-hidden pb-14 pt-3 md:pb-20"
        dir="ltr"
      >
        <div ref={stripShiftRef} style={{ willChange: "transform" }}>
          <div className="cavo-sensory-marquee items-end gap-4 md:gap-6">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-end gap-4 pe-4 md:gap-6 md:pe-6"
              >
                {SENSORY_FRAMES.map((frame, frameIdx) => (
                  <Link
                    key={`${dupIndex}-${frameIdx}`}
                    href={localePath(locale, "gallery")}
                    data-cursor="view"
                    tabIndex={dupIndex === 1 ? -1 : 0}
                    className={`group relative shrink-0 overflow-hidden border border-[#151920]/10 bg-[#EFE9DE] p-1.5 shadow-[0_20px_50px_-28px_rgba(21,25,32,0.22)] transition-transform duration-500 ease-out hover:-translate-y-1.5 ${frame.offsetClass}`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#DDD5C7] ${frame.sizeClass}`}
                    >
                      <Image
                        src={frame.src}
                        alt={dupIndex === 0 ? frame.alt : ""}
                        fill
                        loading={stripNearViewport ? "eager" : "lazy"}
                        decoding="async"
                        sizes="(max-width: 640px) 260px, 340px"
                        className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
