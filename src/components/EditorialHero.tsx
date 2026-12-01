"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Pause,
  Play,
  Plus,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { triggerCavoIntroReplay } from "@/components/CavoWelcomeIntro";
import { buildWhatsAppUrl } from "@/data/site";
import { venues, type VenueSlug } from "@/data/venues";
import { trackCavoEvent } from "@/lib/analytics";
import { localePath, type Locale } from "@/lib/i18n";
import { getTodayCairoDateString } from "@/lib/validations/booking";

interface VenueStageMeta {
  slug: VenueSlug;
  watermark: string;
  bgPhoto: string;
  thumbPhoto: string;
  moodBg: string;
  accent: string;
  accentInk: string;
  glow: string;
  eyebrow: Record<Locale, string>;
  headline: Record<Locale, string>;
  poeticLine: Record<Locale, string>;
}

const VENUE_STAGES: VenueStageMeta[] = [
  {
    slug: "main-restaurant",
    watermark: "MAIN",
    bgPhoto: "/media/hero/main-evening.jpg",
    thumbPhoto: "/media/hero/main-day.jpg",
    moodBg: "#150f0b",
    accent: "#dfbe8d",
    accentInk: "#140e0a",
    glow: "rgba(223, 185, 134, 0.22)",
    eyebrow: {
      en: "01 · NILE CITY BOAT, ZAMALEK",
      ar: "01 · مركب نايل سيتي، الزمالك",
    },
    headline: {
      en: "Main Restaurant",
      ar: "المطعم الرئيسي",
    },
    poeticLine: {
      en: "Sunlit timber pergolas by morning, warm backlit architecture and live acoustic evenings until 4:00 AM.",
      ar: "صباح هادئ بإطلالة النيل وأمسيات دافئة بالموسيقى الحية حتى الرابعة فجراً.",
    },
  },
  {
    slug: "boat",
    watermark: "BOAT",
    bgPhoto: "/media/hero/boat-nile-sunset.jpg",
    thumbPhoto: "/media/hero/boat-nile-sunset.jpg",
    moodBg: "#20140d",
    accent: "#f3cfa0",
    accentInk: "#1c1008",
    glow: "rgba(240, 165, 92, 0.24)",
    eyebrow: {
      en: "02 · OPEN-AIR WATERFRONT DECK",
      ar: "02 · جلسات مفتوحة على النيل",
    },
    headline: {
      en: "The Nile Boat",
      ar: "مركب كافو",
    },
    poeticLine: {
      en: "Golden-hour sunsets facing Cairo Tower, open-air river breeze, mocktails, and unhurried night gatherings.",
      ar: "لحظات الغروب أمام برج القاهرة، هواء النيل المفتوح، وسهرات هادئة فوق المياه.",
    },
  },
  {
    slug: "private-yacht",
    watermark: "YACHT",
    bgPhoto: "/media/venues/private-yacht/yacht-exterior.jpg",
    thumbPhoto: "/media/venues/private-yacht/yacht-exterior.jpg",
    moodBg: "#0d1721",
    accent: "#dce9f5",
    accentInk: "#0c1620",
    glow: "rgba(130, 185, 232, 0.22)",
    eyebrow: {
      en: "03 · YACHTS BY CAVO",
      ar: "03 · يخوت كافو الخاصة",
    },
    headline: {
      en: "Private Yacht",
      ar: "اليخت الخاص",
    },
    poeticLine: {
      en: "Your own private cruiser gliding past Zamalek — curated dining, proposals, birthdays, and sunset charters.",
      ar: "يخت خاص بك وبضيوفك يبحر في قلب النيل للخطوبة وأعياد الميلاد والعزومات الخاصة.",
    },
  },
  {
    slug: "elite",
    watermark: "ELITE",
    bgPhoto: "/media/venues/elite/cavo-sign-glow.jpg",
    thumbPhoto: "/media/venues/elite/elite-night-dinner.jpg",
    moodBg: "#170d0f",
    accent: "#ebd0bc",
    accentInk: "#1a0c0e",
    glow: "rgba(214, 138, 122, 0.22)",
    eyebrow: {
      en: "04 · FINE DINING & NIGHT LOUNGE",
      ar: "04 · عشاء راقٍ ولاونج مسائي",
    },
    headline: {
      en: "CAVO Elite",
      ar: "كافو إيليت",
    },
    poeticLine: {
      en: "Intimate table lamps, plush Nile window booths, signature cuts, and serene late-night hospitality.",
      ar: "بوثات مطلة على النيل بإضاءة خافتة وأطباق عشاء مختارة في أجواء أهدأ وأكثر خصوصية.",
    },
  },
];

const TIME_SLOTS = [
  { value: "10:00", en: "10:00 AM", ar: "10:00 ص" },
  { value: "14:00", en: "2:00 PM", ar: "2:00 م" },
  { value: "18:30", en: "6:30 PM", ar: "6:30 م" },
  { value: "21:30", en: "9:30 PM", ar: "9:30 م" },
  { value: "00:00", en: "12:00 AM", ar: "12:00 ص" },
];

export function EditorialHero({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [activeIdx, setActiveIdx] = useState(0);
  const [tick, setTick] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Quick Reserve panel state
  const [date, setDate] = useState(() => getTodayCairoDateString());
  const [time, setTime] = useState("21:30");
  const [guests, setGuests] = useState(4);
  const [guestName, setGuestName] = useState("");
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  // Smooth rAF mouse parallax on background photography
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);

  const stage = VENUE_STAGES[activeIdx];
  const activeVenue =
    venues.find((v) => v.slug === stage.slug) ?? venues[0];

  const selectStage = useCallback(
    (next: number, userInitiated = true) => {
      const wrapped = ((next % VENUE_STAGES.length) + VENUE_STAGES.length) % VENUE_STAGES.length;
      if (wrapped === activeIdx) return;
      if (userInitiated) setAutoPlay(false);
      setActiveIdx(wrapped);
      setTick((t) => t + 1);
    },
    [activeIdx]
  );

  // Gentle auto-cycle until the guest interacts
  useEffect(() => {
    if (!autoPlay) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      selectStage(activeIdx + 1, false);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [autoPlay, activeIdx, selectStage]);

  // Keyboard arrows support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        selectStage(activeIdx + (isAr ? -1 : 1), true);
      } else if (e.key === "ArrowLeft") {
        selectStage(activeIdx + (isAr ? 1 : -1), true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, isAr, selectStage]);

  // Smooth 60fps mouse parallax on background photo
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    let raf = 0;
    const loop = () => {
      pointerCurrent.current.x += (pointerTarget.current.x - pointerCurrent.current.x) * 0.06;
      pointerCurrent.current.y += (pointerTarget.current.y - pointerCurrent.current.y) * 0.06;
      if (bgParallaxRef.current) {
        const tx = -pointerCurrent.current.x * 16;
        const ty = -pointerCurrent.current.y * 10;
        bgParallaxRef.current.style.transform = `scale(1.06) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const handleQuickReserveWhatsApp = () => {
    setAutoPlay(false);
    trackCavoEvent("booking_start", {
      source: "hero_quick_reserve",
      venue: activeVenue.slug,
    });
    const timeLabel =
      TIME_SLOTS.find((t) => t.value === time)?.[locale] ?? time;
    const msg = isAr
      ? [
          `مرحباً فريق كافو آيلاند (${activeVenue.name.ar})`,
          guestName.trim() ? `الاسم: ${guestName.trim()}` : "",
          `الوجهة: ${activeVenue.name.ar}`,
          `التاريخ: ${date}`,
          `الوقت: ${timeLabel}`,
          `عدد الضيوف: ${guests}`,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello CAVO Island Team (${activeVenue.name.en})`,
          guestName.trim() ? `Name: ${guestName.trim()}` : "",
          `Experience: ${activeVenue.name.en}`,
          `Date: ${date}`,
          `Time: ${timeLabel}`,
          `Guests: ${guests}`,
        ]
          .filter(Boolean)
          .join("\n");

    const url = buildWhatsAppUrl(activeVenue.whatsappDigits, msg);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const renderQuickReserveBody = () => (
    <div className="space-y-4">
      {/* Venue quick pills */}
      <div>
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
          {isAr ? "الوجهة" : "Venue"}
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {VENUE_STAGES.map((v, idx) => {
            const active = idx === activeIdx;
            const label =
              venues.find((vn) => vn.slug === v.slug)?.name[locale] ?? v.watermark;
            return (
              <button
                key={v.slug}
                type="button"
                onClick={() => selectStage(idx, true)}
                className="truncate rounded-xl border px-3 py-2 text-xs font-semibold transition"
                style={{
                  backgroundColor: active ? stage.accent : "rgba(255,255,255,0.05)",
                  color: active ? stage.accentInk : "rgba(255,255,255,0.82)",
                  borderColor: active ? "transparent" : "rgba(255,255,255,0.12)",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Date & Guests */}
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor="hero-date"
            className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/55"
          >
            <Calendar className="h-3 w-3" style={{ color: stage.accent }} />
            <span>{isAr ? "التاريخ" : "Date"}</span>
          </label>
          <input
            id="hero-date"
            type="date"
            min={getTodayCairoDateString()}
            value={date}
            onChange={(e) => {
              setAutoPlay(false);
              setDate(e.target.value);
            }}
            className="h-10 w-full rounded-xl border border-white/14 bg-black/35 px-3 text-xs font-medium text-white outline-none transition focus:border-[#dfbe8d]"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
            {isAr ? "الضيوف" : "Guests"}
          </span>
          <div className="flex h-10 items-center justify-between rounded-xl border border-white/14 bg-black/35 px-2.5">
            <button
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setGuests((g) => Math.max(1, g - 1));
              }}
              aria-label="Decrease guests"
              className="p-1 text-white/70 transition hover:text-white"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="text-xs font-bold text-white">
              {guests} {isAr ? "ضيوف" : guests === 1 ? "Guest" : "Guests"}
            </span>
            <button
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setGuests((g) => Math.min(30, g + 1));
              }}
              aria-label="Increase guests"
              className="p-1 text-white/70 transition hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Preferred Time */}
      <div>
        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
          {isAr ? "الوقت المفضل" : "Preferred Hour"}
        </span>
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 lg:grid-cols-3">
          {TIME_SLOTS.map((slot) => {
            const active = time === slot.value;
            return (
              <button
                key={slot.value}
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setTime(slot.value);
                }}
                className="rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition"
                style={{
                  backgroundColor: active ? stage.accent : "rgba(255,255,255,0.05)",
                  color: active ? stage.accentInk : "rgba(255,255,255,0.8)",
                  borderColor: active ? "transparent" : "rgba(255,255,255,0.12)",
                }}
              >
                {slot[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Guest Name */}
      <div>
        <input
          type="text"
          value={guestName}
          onChange={(e) => {
            setAutoPlay(false);
            setGuestName(e.target.value);
          }}
          placeholder={isAr ? "اسمك (اختياري)" : "Your name (optional)"}
          className="h-10 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-xs text-white placeholder:text-white/40 outline-none transition focus:border-[#dfbe8d]"
        />
      </div>

      {/* Primary WhatsApp Desk CTA */}
      <button
        type="button"
        onClick={handleQuickReserveWhatsApp}
        className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-extrabold uppercase tracking-[0.18em] shadow-xl transition hover:brightness-108 active:scale-[0.98]"
        style={{ backgroundColor: stage.accent, color: stage.accentInk }}
      >
        <MessageCircle className="h-4 w-4" />
        <span>{isAr ? "احجز عبر واتساب" : "Reserve via WhatsApp"}</span>
      </button>

      <div className="flex items-center justify-between pt-0.5 text-[11px] text-white/55">
        <span dir="ltr" className="font-mono">
          {activeVenue.phoneDisplay}
        </span>
        <Link
          href={localePath(locale, `book?venue=${activeVenue.slug}`)}
          className="underline decoration-white/30 underline-offset-4 transition hover:text-white"
        >
          {isAr ? "تفاصيل أكثر" : "Full booking form"}
        </Link>
      </div>
    </div>
  );

  return (
    <section
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) < 48) return;
        const dir = dx < 0 ? 1 : -1;
        selectStage(activeIdx + (isAr ? -dir : dir), true);
      }}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pt-24 pb-7 transition-colors duration-700 md:px-10 md:pt-28 md:pb-9"
      style={{ backgroundColor: stage.moodBg }}
    >
      {/* FULL-BLEED CROSSFADING VENUE PHOTOGRAPHY WITH 60FPS MOUSE PARALLAX */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{ transform: "scale(1.06)" }}
      >
        {VENUE_STAGES.map((item, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={item.slug}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCurrent ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                key={isCurrent ? `drift-${item.slug}-${tick}` : item.slug}
                className={`relative h-full w-full ${
                  isCurrent ? "cavo-slow-drift" : ""
                }`}
              >
                <Image
                  src={item.bgPhoto}
                  alt={item.headline[locale]}
                  fill
                  priority={idx === 0}
                  quality={86}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* CINEMATIC DEPTH VEIL & AMBIENT MOOD GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] transition-colors duration-700"
        style={{
          background: `linear-gradient(105deg, ${stage.moodBg}f5 0%, ${stage.moodBg}cc 46%, ${stage.moodBg}7a 74%, ${stage.moodBg}de 100%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-52 bg-gradient-to-t from-[#0e0b09] via-[#0e0b09]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 z-[2] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: stage.glow }}
      />

      {/* OVERSIZED ARCHITECTURAL WATERMARK WORD (LETTER-BY-LETTER ROLL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center overflow-hidden select-none"
      >
        <div
          key={`wm-${stage.slug}-${tick}`}
          className={`font-watermark flex whitespace-nowrap text-[28vw] leading-none tracking-[-0.02em] sm:text-[22vw] ${
            stage.slug === "elite" ? "text-white/[0.025]" : "text-white/[0.06]"
          }`}
          style={{ perspective: "900px" }}
        >
          {stage.watermark.split("").map((ch, idx) => (
            <span
              key={`${ch}-${idx}`}
              className="cavo-letter-roll"
              style={{ animationDelay: `${idx * 55}ms` }}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>

      {/* MAIN HERO CONTENT GRID */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* LEFT EDITORIAL STORY & ACTIONS */}
        <div className="lg:col-span-7">
          <div key={`copy-${stage.slug}-${tick}`} className="cavo-content-in max-w-xl">
            <p
              className="text-[11px] font-bold uppercase tracking-[0.28em]"
              style={{ color: stage.accent }}
            >
              {stage.eyebrow[locale]}
            </p>

            <h1 className="font-display mt-4 text-5xl font-semibold italic leading-[1.02] tracking-tight text-white sm:text-7xl xl:text-[5.25rem]">
              {stage.headline[locale]}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
              {stage.poeticLine[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={localePath(locale, `experiences/${stage.slug}`)}
                className="inline-flex h-12 items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.2em] shadow-xl transition hover:brightness-108 active:scale-[0.98]"
                style={{ backgroundColor: stage.accent, color: stage.accentInk }}
              >
                <span>{isAr ? "استكشف التجربة" : "Explore Venue"}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  triggerCavoIntroReplay();
                }}
                className="cavo-btn-ghost inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-xs font-bold uppercase tracking-[0.18em]"
              >
                <Play className="h-3.5 w-3.5 fill-current" style={{ color: stage.accent }} />
                <span>{isAr ? "فيلم كافو" : "Watch Film"}</span>
              </button>

              {/* Mobile-only Quick Reserve Sheet Trigger */}
              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  setMobileSheetOpen(true);
                }}
                className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-[0.16em] lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" style={{ color: stage.accent }} />
                <span>{isAr ? "حجز سريع" : "Quick Reserve"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT GLASS "QUICK RESERVE" CONCIERGE PANEL (DESKTOP) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="cavo-glass ml-auto max-w-[365px] rounded-3xl p-6 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.75)]">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3.5">
              <div>
                <p
                  className="text-[10px] font-extrabold uppercase tracking-[0.26em]"
                  style={{ color: stage.accent }}
                >
                  {isAr ? "حجز سريع" : "Quick Reserve"}
                </p>
                <p className="mt-0.5 text-xs text-white/60">
                  {isAr
                    ? "يومياً 8:00 ص – 4:00 فجراً"
                    : "Daily · 8:00 AM – 4:00 AM"}
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            </div>
            {renderQuickReserveBody()}
          </div>
        </div>
      </div>

      {/* BOTTOM VENUE SWITCHER DOCK (SERENE CREMA-STYLE CONTROLS) */}
      <div className="relative z-20 mx-auto mt-8 flex w-full max-w-7xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setAutoPlay((a) => !a)}
          className="hidden items-center gap-2 rounded-full border border-white/14 bg-black/28 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl transition hover:border-white/30 hover:text-white md:inline-flex"
        >
          {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>
            {autoPlay
              ? isAr
                ? "عرض تلقائي"
                : "Auto-Cycle"
              : isAr
                ? "متوقف"
                : "Paused"}
          </span>
        </button>

        {/* Center 4-Venue Photo Switcher Dock */}
        <div className="mx-auto flex items-center gap-2 rounded-full border border-white/15 bg-black/38 px-2.5 py-2 shadow-2xl backdrop-blur-2xl md:mx-0">
          <button
            type="button"
            onClick={() => selectStage(activeIdx - 1, true)}
            aria-label="Previous venue"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {VENUE_STAGES.map((item, idx) => {
              const isActive = idx === activeIdx;
              const venueLabel =
                venues.find((v) => v.slug === item.slug)?.name[locale] ?? item.watermark;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => selectStage(idx, true)}
                  aria-label={venueLabel}
                  className={`flex items-center gap-2 rounded-full border p-1 transition-all duration-300 ${
                    isActive
                      ? "border-[#dfbe8d]/70 bg-white/15 pe-3.5"
                      : "border-white/10 bg-white/5 opacity-70 hover:opacity-100 sm:pe-3"
                  }`}
                >
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={item.thumbPhoto}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                  <span
                    className={`text-[11px] font-bold tracking-wider ${
                      isActive ? "inline text-white" : "hidden text-white/75 sm:inline"
                    }`}
                  >
                    {item.watermark}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectStage(activeIdx + 1, true)}
            aria-label="Next venue"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>

        <a
          href="#nile-rhythm"
          className="hidden items-center gap-2 rounded-full border border-white/14 bg-black/28 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl transition hover:border-white/30 hover:text-white md:inline-flex"
        >
          <span>{isAr ? "اكتشف المزيد" : "Discover"}</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* MOBILE SLIDE-UP QUICK RESERVE SHEET (mounted only when open for clean accessibility tree) */}
      {mobileSheetOpen && (
        <>
          <div
            onClick={() => setMobileSheetOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? "حجز سريع" : "Quick Reserve"}
            className="cavo-content-in fixed inset-x-0 bottom-0 z-[55] max-h-[88vh] overflow-y-auto rounded-t-3xl border-t border-white/15 bg-[#150f0b]/98 p-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#dfbe8d]">
                  {isAr ? "حجز سريع" : "Quick Reserve"}
                </p>
                <h2 className="font-display text-2xl italic text-white">
                  {activeVenue.name[locale]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderQuickReserveBody()}
          </div>
        </>
      )}
    </section>
  );
}
