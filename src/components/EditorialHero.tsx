"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { triggerCavoIntroReplay } from "@/components/CavoWelcomeIntro";
import { Magnetic } from "@/components/motion/Magnetic";
import { openCavoReserve } from "@/components/ReservationOverlay";
import type { VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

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
      en: "Indoor Nile dining from 8 AM breakfast to live-music nights",
      ar: "قعدة داخلية على النيل من فطار 8 الصبح لحد حفلات الليل",
    },
    hoverImage: "/media/real/nile-panorama-hd.jpg",
  },
  {
    slug: "boat",
    label: { en: "The Boat", ar: "المركب" },
    whisper: {
      en: "Open-air tables right above the water in Zamalek",
      ar: "تراس مفتوح في الهوا فوق النيل مباشرة في الزمالك",
    },
    hoverImage: "/media/real/boat-arch-hd.jpg",
  },
  {
    slug: "private-yacht",
    label: { en: "Private Yacht", ar: "اليخت الخاص" },
    whisper: {
      en: "Private Nile yacht trips for birthdays, dinners & groups",
      ar: "رحلات يخت خاصة لأعياد الميلاد والعزومات على النيل",
    },
    hoverImage: "/media/real/yacht-night-hd.jpg",
  },
  {
    slug: "elite",
    label: { en: "CAVO Elite", ar: "كافو إيليت" },
    whisper: {
      en: "Quieter booths, soft lighting & late dinners until 4:00\u00A0AM",
      ar: "بوثات أهدى وعشاء وسهر على النيل لحد 4 الفجر",
    },
    hoverImage: "/media/venues/elite/cavo-sign-glow.jpg",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * CHAPTER 1 — PURE FULL-BLEED CINEMA HERO WITH GSAP SCROLL PARALLAX & CHOREOGRAPHED ENTRANCE
 * - 100% real CAVO film + distinct real HD venue crossfades on hover.
 * - Scroll-linked subtle depth parallax on background media + centered editorial stage.
 * - Magnetic Reservations CTA, crisp Arabic/RTL typography, and full reduced-motion support.
 */
export function EditorialHero({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [hoverMediaArmed, setHoverMediaArmed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredSlug, setHoveredSlug] = useState<VenueSlug | null>(null);

  useEffect(() => {
    const hoverMql = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncHover = () => setCanHover(hoverMql.matches);
    syncHover();
    hoverMql.addEventListener("change", syncHover);
    return () => hoverMql.removeEventListener("change", syncHover);
  }, []);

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

  // GSAP ScrollTrigger subtle depth parallax as user scrolls out of the Hero
  useEffect(() => {
    const section = sectionRef.current;
    const mediaLayer = mediaLayerRef.current;
    const stage = stageRef.current;
    if (!section || !mediaLayer || !stage) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaLayer, {
        yPercent: 14,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(stage, {
        y: -48,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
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
      ref={sectionRef}
      aria-label={isAr ? "كافو آيلاند الزمالك" : "CAVO Island Zamalek"}
      className="relative flex h-[100svh] min-h-[620px] w-full flex-col justify-between overflow-hidden bg-[#151920] text-[#F5F1E8]"
    >
      {/* PARALLAX MEDIA WRAPPER */}
      <div
        ref={mediaLayerRef}
        className="pointer-events-none absolute inset-0 z-0"
        style={{ willChange: "transform" }}
      >
        {/* LAYER 0: Instant Real HD Still Backdrop */}
        <div className="absolute inset-0 z-0">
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

        {/* LAYER 1: Real Full-Bleed CAVO Film */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="absolute inset-0 z-[1] overflow-hidden"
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
              isMobileViewport ? undefined : { width: "max(204%, 178vh)" }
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

        {/* LAYER 2: Distinct Real HD Venue Crossfades on Hover (desktop fine-pointer only, armed on first nav interaction) */}
        {canHover && hoverMediaArmed && (
          <div className="absolute inset-0 z-[2]">
            {HERO_VENUES.map((venue) => {
              const visible = hoveredSlug === venue.slug;
              return (
                <div
                  key={venue.slug}
                  aria-hidden={!visible}
                  className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out ${
                    visible ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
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
        )}
      </div>

      {/* LAYER 3: Clean Darkened Cinema Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(21,25,32,0.34) 0%, rgba(21,25,32,0.58) 62%, rgba(21,25,32,0.84) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-32 bg-gradient-to-b from-[#151920]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-40 bg-gradient-to-t from-[#151920]/88 via-[#151920]/32 to-transparent"
      />

      {/* TOP SPACER */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* CENTER MONUMENTAL EDITORIAL STAGE (Choreographed Shrinking-Gap Entrance) */}
      <div
        ref={stageRef}
        className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-6 text-center"
        style={{ willChange: "transform, opacity" }}
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className={`text-[11px] font-semibold text-[#C7A480] ${
            isAr ? "" : "uppercase tracking-[0.34em]"
          }`}
        >
          {isAr
            ? "مركب نايل سيتي · الزمالك · القاهرة"
            : "NILE CITY BOAT · ZAMALEK · CAIRO"}
        </motion.p>

        {/* LEAD ELEMENT: Title enters first with the longest vertical travel */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="mt-4 flex flex-col items-center"
        >
          <span
            className={`font-display text-2xl font-normal text-[#F5F1E8]/90 sm:text-4xl ${
              isAr ? "leading-[1.4]" : "italic tracking-[0.04em]"
            }`}
          >
            {isAr ? "أهلاً بيك في" : "Welcome to"}
          </span>
          <span
            className={`font-display font-normal text-[#F5F1E8] ${
              isAr
                ? "mt-2 text-6xl leading-[1.22] sm:text-7xl lg:text-[5.75rem]"
                : "mt-1 text-6xl leading-[0.94] tracking-[0.04em] sm:text-8xl lg:text-[6.75rem]"
            }`}
          >
            {isAr ? "كافو آيلاند" : "CAVO Island"}
          </span>
        </motion.h1>

        {/* SUPPORT: Single-Row Serif Venue Links */}
        <motion.nav
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.16, ease: EASE_OUT_EXPO }}
          aria-label={isAr ? "وجهات كافو الأربع" : "CAVO Venues"}
          onMouseEnter={() => {
            if (canHover) setHoverMediaArmed(true);
          }}
          onMouseLeave={() => setHoveredSlug(null)}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-y border-[#F5F1E8]/22 px-4 py-2.5 sm:mt-8 sm:gap-x-5 sm:px-6"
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
                  href={localePath(locale, `experiences?venue=${venue.slug}`)}
                  data-cursor="explore"
                  onMouseEnter={() => {
                    if (canHover) {
                      setHoverMediaArmed(true);
                      setHoveredSlug(venue.slug);
                    }
                  }}
                  onFocus={() => {
                    if (canHover) {
                      setHoverMediaArmed(true);
                      setHoveredSlug(venue.slug);
                    }
                  }}
                  onBlur={() => setHoveredSlug(null)}
                  className={`font-display relative py-0.5 text-lg transition-colors duration-300 sm:text-xl md:text-2xl ${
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
                    className={`absolute inset-x-0 -bottom-0.5 h-[1px] origin-center bg-[#C7A480] transition-transform duration-300 ease-out ${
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
        </motion.nav>

        {/* Live Animated Venue Whisper */}
        <div className="mt-4 min-h-[1.6rem] max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={activePreview?.slug ?? "default"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className={`text-xs text-[#F5F1E8]/85 sm:text-sm ${
                isAr ? "" : "tracking-[0.06em]"
              }`}
            >
              {activePreview
                ? activePreview.whisper[locale]
                : isAr
                  ? "أربع قعدات على النيل · فاتحين يومياً من 8 الصبح لحد 4 الفجر"
                  : "Four spots on the Nile · Open daily from 8:00\u00A0AM to 4:00\u00A0AM"}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* SUPPORT: Magnetic Reservations CTA + Watch Film */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="reserve"
              onClick={() => openCavoReserve(hoveredSlug ?? undefined)}
              className={`cavo-btn-alabaster inline-flex h-12 items-center justify-center rounded-full px-10 text-[11px] font-bold shadow-2xl ${
                isAr ? "" : "uppercase tracking-[0.24em]"
              }`}
            >
              {isAr ? "احجز طاولتك" : "Book a Table"}
            </button>
          </Magnetic>

          <button
            type="button"
            data-cursor="play"
            onClick={triggerCavoIntroReplay}
            className={`group inline-flex items-center gap-2.5 text-[11px] font-semibold text-[#F5F1E8]/90 transition hover:text-[#C7A480] ${
              isAr ? "" : "uppercase tracking-[0.22em]"
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F1E8]/40 transition duration-300 group-hover:scale-105 group-hover:border-[#C7A480]">
              <Play className="ms-0.5 h-3 w-3 fill-current" />
            </span>
            <span>{isAr ? "شوف الفيديو" : "Watch Video"}</span>
          </button>
        </motion.div>
      </div>

      {/* BOTTOM ARCHITECTURAL CHROME BAR */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] items-end justify-between px-6 pb-6 md:px-10 md:pb-8 lg:px-14">
        <div className="hidden sm:block">
          <p
            dir="ltr"
            className="font-mono text-[10px] tabular-nums tracking-[0.22em] text-[#F5F1E8]/65"
          >
            30°04&apos;08&quot;N · 31°13&apos;29&quot;E
          </p>
          <p
            className={`mt-1 text-[10px] font-medium text-[#C7A480]/90 ${
              isAr ? "" : "uppercase tracking-[0.24em]"
            }`}
          >
            {isAr ? "يومياً 08:00 – 04:00" : "DAILY · 08:00 – 04:00"}
          </p>
        </div>

        <a
          href="#cavo-manifesto"
          aria-label={isAr ? "اكتشف كافو" : "Scroll to discover CAVO"}
          className={`group mx-auto flex flex-col items-center gap-2 text-[10px] font-semibold text-[#F5F1E8]/75 transition hover:text-[#F5F1E8] sm:mx-0 ${
            isAr ? "" : "uppercase tracking-[0.3em]"
          }`}
        >
          <span>{isAr ? "المزيد" : "Scroll"}</span>
          <span
            aria-hidden="true"
            className="cavo-scroll-pulse block h-8 w-[1px] bg-gradient-to-b from-[#C7A480] to-transparent"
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
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A480]/45 bg-[#6B4E34] text-[#F5F1E8] shadow-xl transition hover:bg-[#543c26] active:scale-95"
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
