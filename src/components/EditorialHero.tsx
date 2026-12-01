"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { triggerCavoIntroReplay } from "@/components/CavoWelcomeIntro";
import { openCavoReserve } from "@/components/ReservationOverlay";
import type { VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

interface HeroVenueLink {
  slug: VenueSlug;
  label: Record<Locale, string>;
  whisper: Record<Locale, string>;
  hoverImage: string;
}

const HERO_VENUES: HeroVenueLink[] = [
  {
    slug: "main-restaurant",
    label: { en: "Main Restaurant", ar: "المطعم الرئيسي" },
    whisper: {
      en: "Sunlit timber pergolas & all-day Nile dining",
      ar: "قاعة الأخشاب الدافئة وتجربة الطعام طوال اليوم",
    },
    hoverImage: "/media/hero/main-evening.jpg",
  },
  {
    slug: "boat",
    label: { en: "The Boat", ar: "المركب" },
    whisper: {
      en: "Open-air waterside deck above the Zamalek Nile",
      ar: "جلسات مفتوحة فوق مياه النيل في قلب الزمالك",
    },
    hoverImage: "/media/real/boat-arch-hd.jpg",
  },
  {
    slug: "private-yacht",
    label: { en: "Private Yacht", ar: "اليخت الخاص" },
    whisper: {
      en: "Private Nile cruisers for celebrations & charters",
      ar: "يخوت كافو الخاصة للمناسبات والرحلات النيلية",
    },
    hoverImage: "/media/real/nile-panorama-hd.jpg",
  },
  {
    slug: "elite",
    label: { en: "CAVO Elite", ar: "كافو إيليت" },
    whisper: {
      en: "Candlelit Nile booths & intimate dining until 4:00\u00A0AM",
      ar: "بوثات النيل المضيئة وعشاء راقٍ حتى الرابعة فجراً",
    },
    hoverImage: "/media/hero/main-evening.jpg",
  },
];

/**
 * CHAPTER 1 — PURE FULL-BLEED SINGLE-VIDEO AMAZÓNICO HERO
 * - ONLY the real CAVO video fills the hero background — zero side panels, zero blur, zero split line.
 * - Mobile (<768px): full-bleed vertical official reel (cavo-official-intro-mobile.mp4).
 * - Desktop (>=768px): full-bleed single left HD scene of cavo-official-intro.mp4 framed smoothly
 *   to showcase the Zamalek skyline, Nile water, and CAVO table with zero split seam.
 * - Pure unblurred centered typography + single-row 4-venue links + Alabaster Reservations pill.
 */
export function EditorialHero({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredSlug, setHoveredSlug] = useState<VenueSlug | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const mql = window.matchMedia("(max-width: 767px)");

    const applySource = (mobile: boolean) => {
      setIsMobileViewport(mobile);
      const nextSrc = mobile
        ? "/media/video/cavo-official-intro-mobile.mp4"
        : "/media/video/cavo-official-intro.mp4";
      const nextPoster = mobile
        ? "/media/video/cavo-official-poster-mobile.jpg"
        : "/media/hero/main-evening.jpg";

      if (video.getAttribute("src") !== nextSrc) {
        setVideoReady(false);
        video.setAttribute("src", nextSrc);
        video.poster = nextPoster;
        video.load();
      }

      if (prefersReducedMotion) {
        setIsPlaying(false);
        return;
      }

      const playPromise = video.play();
      if (playPromise) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    applySource(mql.matches);
    const onChange = (e: MediaQueryListEvent) => applySource(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const activePreview =
    HERO_VENUES.find((v) => v.slug === hoveredSlug) ?? null;

  return (
    <section
      aria-label={isAr ? "كافو آيلاند الزمالك" : "CAVO Island Zamalek"}
      className="relative flex h-[100svh] min-h-[620px] w-full flex-col justify-between overflow-hidden bg-[#151920] text-[#F5F1E8]"
    >
      {/* LAYER 0: Instant Real HD Still Backdrop (zero black flash before video plays) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/media/hero/main-evening.jpg"
          alt="CAVO Island aboard Nile City Boat, Zamalek"
          fill
          priority
          quality={88}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* LAYER 1: ONLY THE REAL FULL-BLEED CAVO VIDEO (Zero Side Panels, Zero Blur, Zero Split Seam!) */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          style={
            isMobileViewport
              ? undefined
              : { width: "max(204%, 178vh)" }
          }
          className={`transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          } ${
            isMobileViewport
              ? "h-full w-full object-cover object-center"
              : "absolute left-0 top-[44%] aspect-video max-w-none -translate-y-1/2 object-cover object-left"
          }`}
        />
      </div>

      {/* LAYER 2: Interactive Hover Venue Sharp Real HD Crossfade */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        {HERO_VENUES.map((venue) => {
          const visible = hoveredSlug === venue.slug;
          return (
            <div
              key={venue.slug}
              aria-hidden={!visible}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                visible ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={venue.hoverImage}
                alt=""
                fill
                quality={88}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* LAYER 3: Clean Darkened Cinema Scrim (ZERO blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(21,25,32,0.36) 0%, rgba(21,25,32,0.58) 62%, rgba(21,25,32,0.82) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-32 bg-gradient-to-b from-[#151920]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-36 bg-gradient-to-t from-[#151920]/84 via-[#151920]/30 to-transparent"
      />

      {/* TOP SPACER */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* CENTER MONUMENTAL AMAZÓNICO EDITORIAL STAGE (ZERO BLUR) */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
        <p className="cavo-content-in text-[10px] font-semibold uppercase tracking-[0.34em] text-[#C7A480] sm:text-[11px]">
          {isAr
            ? "مركب نايل سيتي · الزمالك · القاهرة"
            : "NILE CITY BOAT · ZAMALEK · CAIRO"}
        </p>

        <h1 className="cavo-content-in mt-4 flex flex-col items-center">
          <span
            className={`font-display text-2xl font-normal text-[#F5F1E8]/90 sm:text-4xl ${
              isAr ? "leading-[1.4]" : "italic tracking-[0.04em]"
            }`}
          >
            {isAr ? "أهلاً بك في" : "Welcome to"}
          </span>
          <span
            className={`font-display font-normal text-[#F5F1E8] ${
              isAr
                ? "mt-3 text-6xl leading-[1.22] sm:text-7xl lg:text-[6rem]"
                : "mt-1 text-6xl leading-[0.94] tracking-[0.04em] sm:text-8xl lg:text-[6.75rem]"
            }`}
          >
            {isAr ? "كافو آيلاند" : "CAVO Island"}
          </span>
        </h1>

        {/* Pure Unblurred Single-Row Serif Venue Links */}
        <nav
          aria-label={isAr ? "وجهات كافو الأربع" : "CAVO Venues"}
          onMouseLeave={() => setHoveredSlug(null)}
          className="cavo-content-in mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-y border-[#F5F1E8]/22 px-4 py-2.5 sm:mt-8 sm:gap-x-5 sm:px-6"
        >
          {HERO_VENUES.map((venue, idx) => {
            const isActive = hoveredSlug === venue.slug;
            const isDimmed = hoveredSlug !== null && !isActive;
            return (
              <span
                key={venue.slug}
                className="inline-flex items-center gap-x-3 sm:gap-x-5"
              >
                <Link
                  href={localePath(locale, `experiences/${venue.slug}`)}
                  onMouseEnter={() => setHoveredSlug(venue.slug)}
                  onFocus={() => setHoveredSlug(venue.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className={`font-display relative py-0.5 text-lg transition-all duration-300 sm:text-xl md:text-2xl ${
                    isAr ? "" : "italic"
                  } ${
                    isActive
                      ? "text-white"
                      : isDimmed
                        ? "text-[#F5F1E8]/45"
                        : "text-[#F5F1E8]/95 hover:text-white"
                  }`}
                >
                  <span>{venue.label[locale]}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1px] bg-[#C7A480] transition-transform duration-300 origin-center ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
                {idx < HERO_VENUES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[#C7A480]/75"
                  />
                )}
              </span>
            );
          })}
        </nav>

        <p className="mt-4 min-h-[1.5rem] max-w-2xl text-xs tracking-[0.06em] text-[#F5F1E8]/85 transition-opacity duration-300 sm:text-sm">
          {activePreview
            ? activePreview.whisper[locale]
            : isAr
              ? "أربعة عوالم على النيل · يومياً من 8:00 صباحاً حتى 4:00 فجراً"
              : "Four Nile destinations · Open daily from 8:00\u00A0AM until 4:00\u00A0AM"}
        </p>

        <div className="cavo-content-in mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <button
            type="button"
            onClick={() => openCavoReserve(hoveredSlug ?? undefined)}
            className="cavo-btn-alabaster inline-flex h-12 items-center justify-center rounded-full px-10 text-[11px] font-bold uppercase tracking-[0.24em] shadow-2xl"
          >
            {isAr ? "الحجوزات" : "Reservations"}
          </button>

          <button
            type="button"
            onClick={triggerCavoIntroReplay}
            className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F1E8]/90 transition hover:text-[#C7A480]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1E8]/40 transition group-hover:border-[#C7A480]">
              <Play className="ms-0.5 h-3 w-3 fill-current" />
            </span>
            <span>{isAr ? "شاهد الفيلم" : "Watch Film"}</span>
          </button>
        </div>
      </div>

      {/* BOTTOM ARCHITECTURAL CHROME BAR */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] items-end justify-between px-6 pb-6 md:px-10 lg:px-14 md:pb-8">
        <div className="hidden sm:block">
          <p
            dir="ltr"
            className="font-mono text-[10px] tracking-[0.22em] text-[#F5F1E8]/65"
          >
            30°04&apos;08&quot;N · 31°13&apos;29&quot;E
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#C7A480]/90">
            {isAr ? "يومياً 08:00 – 04:00" : "DAILY · 08:00 – 04:00"}
          </p>
        </div>

        <a
          href="#cavo-manifesto"
          aria-label={isAr ? "اكتشف كافو" : "Scroll to discover CAVO"}
          className="group mx-auto flex flex-col items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-[#F5F1E8]/75 transition hover:text-[#F5F1E8] sm:mx-0"
        >
          <span>{isAr ? "اكتشف" : "Discover"}</span>
          <span
            aria-hidden="true"
            className="block h-7 w-[1px] bg-gradient-to-b from-[#C7A480] to-transparent transition-all duration-500 group-hover:h-9"
          />
        </a>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={
            isPlaying
              ? isAr
                ? "إيقاف فيديو الخلفية"
                : "Pause background film"
              : isAr
                ? "تشغيل فيديو الخلفية"
                : "Play background film"
          }
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A480]/45 bg-[#6B4E34] text-[#F5F1E8] shadow-xl transition hover:bg-[#553d27]"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
          )}
        </button>
      </div>
    </section>
  );
}
