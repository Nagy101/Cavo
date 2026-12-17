"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BrandMark } from "@/components/BrandMark";
import { CairoLiveStatus } from "@/components/CairoLiveStatus";
import { LocaleSwitchButton } from "@/components/LocaleSwitchButton";
import { Magnetic } from "@/components/motion/Magnetic";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { navCopy } from "@/data/copy";
import { siteConfig } from "@/data/site";
import { venues, type VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
}

const DRAWER_VENUE_PREVIEW: Record<VenueSlug, string> = {
  "main-restaurant": "/media/real/nile-panorama-hd.jpg",
  boat: "/media/real/boat-arch-hd.jpg",
  "private-yacht": "/media/real/yacht-day-hd.jpg",
  elite: "/media/real/elite-service-hd.jpg",
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Amazónico Minimal Chrome × White Desert Smart Scroll Morphing:
 * - Zero cluttered horizontal nav bar on hero.
 * - Delicate two-line menu button opens a Motion-choreographed Warm Alabaster overlay with real HD venue previews.
 * - Pinned vertical outer-edge "Reserve +" tab with magnetic reserve pill in header.
 */
export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const isAr = locale === "ar";
  const copy = navCopy[locale];

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredVenue, setHoveredVenue] = useState<VenueSlug>("main-restaurant");

  useEffect(() => {
    const onScroll = () => {
      const threshold = isHome ? Math.min(window.innerHeight * 0.52, 460) : 28;
      setScrolledPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const useLightHeader = isHome && !scrolledPastHero;

  const drawerLinks = [
    { href: localePath(locale), label: copy.home },
    {
      href: localePath(locale, "experiences"),
      label: isAr ? "أماكن كافو والمناسبات" : "Venues & Private Events",
    },
    { href: localePath(locale, "menu"), label: copy.menu },
    { href: localePath(locale, "gallery"), label: copy.gallery },
    { href: localePath(locale, "contact"), label: copy.contact },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding,color,backdrop-filter] duration-300 ease-out ${
          useLightHeader
            ? "bg-gradient-to-b from-[#151920]/70 to-transparent py-5 text-[#F5F1E8]"
            : "border-b border-[#151920]/10 bg-[#F5F1E8]/94 py-3.5 text-[#151920] shadow-[0_8px_30px_-24px_rgba(21,25,32,0.28)] backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-2 px-4 sm:px-6 md:px-10 lg:px-14">
          {/* Left: Sculpted CAVO Emblem + Quiet Live Cairo Nile Status on Desktop */}
          <div className="flex min-w-0 items-center gap-6">
            <Link href={localePath(locale)} aria-label="CAVO Island Home">
              <BrandMark
                locale={locale}
                tone={useLightHeader ? "light" : "dark"}
                compact
              />
            </Link>

            <div className="hidden border-s border-current/15 ps-5 xl:block">
              <CairoLiveStatus
                locale={locale}
                tone={useLightHeader ? "dark" : "light"}
              />
            </div>
          </div>

          {/* Right: Quiet Language Switch + Magnetic Reserve Pill (visible on mobile & desktop) + Two-Line Trigger */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-6">
            <LocaleSwitchButton
              locale={locale}
              ariaLabel={isAr ? "Switch to English" : "التبديل إلى العربية"}
              className={`whitespace-nowrap text-xs font-semibold transition ${
                isAr ? "" : "tracking-[0.14em]"
              } ${
                useLightHeader
                  ? "text-[#F5F1E8]/85 hover:text-white"
                  : "text-[#151920]/75 hover:text-[#6B4E34]"
              }`}
            >
              {isAr ? "EN" : "العربية"}
            </LocaleSwitchButton>

            <Magnetic className="inline-block">
              <button
                type="button"
                onClick={() => openCavoReserve()}
                data-cursor="reserve"
                className={`inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-3.5 text-[11px] font-bold transition active:scale-[0.97] sm:h-auto sm:px-5 sm:py-2 ${
                  isAr ? "" : "uppercase tracking-[0.16em] sm:tracking-[0.2em]"
                } ${
                  useLightHeader
                    ? "bg-[#F5F1E8] text-[#151920] hover:bg-white"
                    : "bg-[#6B4E34] text-[#F5F1E8] hover:bg-[#543c26]"
                }`}
              >
                <span className="sm:hidden">{copy.reserveShort}</span>
                <span className="hidden sm:inline">{copy.reserve}</span>
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={isAr ? "فتح القائمة" : "Toggle navigation"}
              className="group flex h-10 w-9 flex-col items-end justify-center gap-1.5 sm:w-10"
            >
              <span className="block h-[1.5px] w-6 bg-current transition-transform duration-300 ease-out group-hover:scale-x-90 sm:w-7" />
              <span className="block h-[1.5px] w-4 bg-current transition-all duration-300 ease-out group-hover:w-6 sm:w-5 sm:group-hover:w-7" />
            </button>
          </div>
        </div>
      </header>

      {/* Motion-Choreographed Full-Screen Textured Alabaster Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? "قائمة التنقل" : "Navigation Menu"}
            data-lenis-prevent
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.44, ease: EASE_OUT_EXPO }}
            className="cavo-wave-light fixed inset-0 z-[95] flex flex-col justify-between overflow-y-auto px-6 py-7 text-[#151920] md:px-12 md:py-10"
          >
            {/* Top Row */}
            <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between">
              <Link
                href={localePath(locale)}
                onClick={() => setMenuOpen(false)}
                aria-label="CAVO Island Home"
              >
                <BrandMark locale={locale} tone="dark" compact />
              </Link>

              <div className="flex items-center gap-4">
                <div className="hidden md:block">
                  <CairoLiveStatus locale={locale} tone="light" />
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={isAr ? "إغلاق القائمة" : "Close navigation"}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#151920]/20 text-[#151920] transition hover:border-[#6B4E34] hover:text-[#6B4E34] active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Center Editorial Directory */}
            <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 py-8 md:grid-cols-12 md:gap-12">
              {/* Primary Serif Links (Organic shrinking-gap overlap stagger) */}
              <nav className="space-y-0.5 md:col-span-6">
                {drawerLinks.map((link, idx) => {
                  const active = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.08 + idx * 0.04,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`font-display group flex items-center justify-between border-b border-[#151920]/10 py-2.5 text-3xl font-normal italic transition-colors sm:text-5xl ${
                          active
                            ? "text-[#6B4E34]"
                            : "text-[#151920] hover:text-[#6B4E34]"
                        }`}
                      >
                        <span className="transition-transform duration-300 ease-out group-hover:translate-x-2 rtl:group-hover:-translate-x-2">
                          {link.label}
                        </span>
                        <ArrowUpRight className="h-5 w-5 opacity-0 transition-all duration-300 group-hover:opacity-100 rtl:-scale-x-100" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Right: Four Venues + Live Real HD Venue Preview Frame + Direct Concierge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="space-y-6 md:col-span-6 md:border-s md:border-[#151920]/12 md:ps-10"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-7">
                    <p
                      className={`text-[10px] font-bold text-[#6B4E34] ${
                        isAr ? "" : "uppercase tracking-[0.28em]"
                      }`}
                    >
                      {isAr ? "أماكن كافو على النيل" : "FOUR SPOTS AT CAVO"}
                    </p>
                    <ul className="mt-3.5 space-y-2">
                      {venues.map((v) => {
                        const focused = hoveredVenue === v.slug;
                        return (
                          <li key={v.slug}>
                            <Link
                              href={localePath(locale, `experiences?venue=${v.slug}`)}
                              onClick={() => setMenuOpen(false)}
                              onMouseEnter={() => setHoveredVenue(v.slug)}
                              onFocus={() => setHoveredVenue(v.slug)}
                              className={`group flex items-baseline gap-3 transition-colors ${
                                focused
                                  ? "text-[#6B4E34]"
                                  : "text-[#151920]/80 hover:text-[#6B4E34]"
                              }`}
                            >
                              <span className="font-mono text-[11px] tabular-nums text-[#6B4E34]">
                                {v.number}
                              </span>
                              <span className="font-display text-2xl italic">
                                {v.name[locale]}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Live Real HD Preview Thumbnail of the Hovered Venue */}
                  <div className="hidden sm:col-span-5 sm:block">
                    <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#151920]/12 bg-[#DDD5C7] p-1.5 shadow-lg">
                      <div className="relative h-full w-full overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredVenue}
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={DRAWER_VENUE_PREVIEW[hoveredVenue]}
                              alt={
                                venues.find((v) => v.slug === hoveredVenue)?.name[
                                  locale
                                ] ?? "CAVO Island"
                              }
                              fill
                              sizes="220px"
                              className="object-cover object-center"
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-[#151920]/12 pt-5 text-xs text-[#5A616D]">
                  <p className="font-semibold text-[#151920]">
                    {siteConfig.address[locale]}
                  </p>
                  <p>{siteConfig.hours[locale]}</p>
                  <a
                    href="tel:+201286666483"
                    dir="ltr"
                    className="inline-block font-mono font-semibold tabular-nums text-[#6B4E34] transition hover:text-[#151920]"
                  >
                    +20 128 666 6483
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Bottom Row */}
            <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-4 border-t border-[#151920]/10 pt-5">
              <LocaleSwitchButton
                locale={locale}
                onBeforeSwitch={() => setMenuOpen(false)}
                className={`text-xs font-semibold text-[#6B4E34] hover:underline ${
                  isAr ? "" : "uppercase tracking-[0.18em]"
                }`}
              >
                {isAr ? "Switch to English" : "التصفح بالعربية"}
              </LocaleSwitchButton>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openCavoReserve();
                }}
                className={`cavo-btn-bronze rounded-full px-8 py-3.5 text-xs font-bold ${
                  isAr ? "" : "uppercase tracking-[0.22em]"
                }`}
              >
                {copy.reserve}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
