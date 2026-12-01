"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { LocaleSwitchButton } from "@/components/LocaleSwitchButton";
import { openCavoReserve } from "@/components/ReservationOverlay";
import { navCopy } from "@/data/copy";
import { siteConfig } from "@/data/site";
import { venues } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
}

/**
 * Amazónico Minimal Chrome × White Desert Smart Scroll Morphing:
 * - Zero cluttered horizontal nav bar on hero.
 * - Delicate two-line menu button opens a full-screen Warm Alabaster wave-textured overlay.
 * - Pinned vertical right-edge "Reserve +" tab (White Desert signature wayfinding).
 */
export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const isAr = locale === "ar";
  const copy = navCopy[locale];

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Over the dark cinema hero we use light alabaster ink; once scrolled onto the Alabaster page we switch to Deep Nile Ink!
  const useLightHeader = isHome && !scrolledPastHero;

  const drawerLinks = [
    { href: localePath(locale), label: copy.home },
    { href: localePath(locale, "experiences"), label: copy.experiences },
    { href: localePath(locale, "menu"), label: copy.menu },
    { href: localePath(locale, "private-events"), label: copy.privateEvents },
    { href: localePath(locale, "gallery"), label: copy.gallery },
    { href: localePath(locale, "contact"), label: copy.contact },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useLightHeader
            ? "bg-gradient-to-b from-[#151920]/65 to-transparent py-5 text-[#F5F1E8]"
            : "border-b border-[#151920]/10 bg-[#F5F1E8]/94 py-3.5 text-[#151920] backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Left: Sculpted CAVO Emblem */}
          <Link href={localePath(locale)} aria-label="CAVO Island Home">
            <BrandMark
              locale={locale}
              tone={useLightHeader ? "light" : "dark"}
              compact
            />
          </Link>

          {/* Right: Quiet Language Switch + Single Reserve Pill + Amazónico Two-Line Trigger */}
          <div className="flex items-center gap-4 sm:gap-6">
            <LocaleSwitchButton
              locale={locale}
              ariaLabel={isAr ? "Switch to English" : "التبديل إلى العربية"}
              className={`text-xs font-semibold tracking-[0.14em] transition ${
                useLightHeader
                  ? "text-[#F5F1E8]/80 hover:text-white"
                  : "text-[#151920]/70 hover:text-[#6B4E34]"
              }`}
            >
              {isAr ? "EN" : "العربية"}
            </LocaleSwitchButton>

            <button
              type="button"
              onClick={() => openCavoReserve()}
              className={`hidden rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition sm:inline-flex ${
                useLightHeader
                  ? "bg-[#F5F1E8] text-[#151920] hover:bg-white"
                  : "bg-[#6B4E34] text-[#F5F1E8] hover:bg-[#543c26]"
              }`}
            >
              {copy.reserve}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={isAr ? "فتح القائمة" : "Toggle navigation"}
              className="group flex h-10 w-10 flex-col items-end justify-center gap-1.5"
            >
              <span className="block h-[1.5px] w-7 bg-current transition-transform duration-300 group-hover:scale-x-90" />
              <span className="block h-[1.5px] w-5 bg-current transition-all duration-300 group-hover:w-7" />
            </button>
          </div>
        </div>
      </header>

      {/* White Desert Signature Pinned Outer-Edge Vertical Tab (Desktop Only, opposite reading margin) */}
      {!menuOpen && (
        <button
          type="button"
          onClick={() => openCavoReserve()}
          aria-label={isAr ? "احجز الآن" : "Reserve a table"}
          className={`fixed top-1/2 z-40 hidden -translate-y-1/2 items-center justify-center bg-[#6B4E34] text-[#F5F1E8] shadow-lg transition hover:bg-[#553d27] lg:flex ${
            isAr ? "left-0 h-28 w-9" : "right-0 px-2.5 py-5"
          }`}
        >
          {isAr ? (
            <span className="-rotate-90 whitespace-nowrap text-[11px] font-bold tracking-[0.04em]">
              احجز +
            </span>
          ) : (
            <span
              className="text-[10px] font-bold uppercase tracking-[0.24em]"
              style={{ writingMode: "vertical-rl" }}
            >
              Reserve +
            </span>
          )}
        </button>
      )}

      {/* Amazónico Full-Screen Textured Alabaster Navigation Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "قائمة التنقل" : "Navigation Menu"}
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

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={isAr ? "إغلاق القائمة" : "Close navigation"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#151920]/20 text-[#151920] transition hover:border-[#6B4E34] hover:text-[#6B4E34]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Editorial Directory */}
          <div className="mx-auto my-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 py-10 md:grid-cols-12">
            {/* Primary Serif Links */}
            <nav className="space-y-1 md:col-span-7">
              {drawerLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-display block border-b border-[#151920]/10 py-3 text-4xl font-normal italic transition sm:text-5xl ${
                      active
                        ? "text-[#6B4E34]"
                        : "text-[#151920] hover:translate-x-2 hover:text-[#6B4E34] rtl:hover:-translate-x-2"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Four Venues + Direct Concierge */}
            <div className="space-y-8 md:col-span-5 md:border-s md:border-[#151920]/12 md:ps-10">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                  {isAr ? "العوالم الأربع على النيل" : "THE FOUR WORLDS"}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {venues.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={localePath(locale, `experiences/${v.slug}`)}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline gap-3 text-[#151920] transition hover:text-[#6B4E34]"
                      >
                        <span className="font-mono text-[11px] text-[#6B4E34]">
                          {v.number}
                        </span>
                        <span className="font-display text-2xl italic">
                          {v.name[locale]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 border-t border-[#151920]/12 pt-6 text-xs text-[#5A616D]">
                <p className="font-semibold text-[#151920]">
                  {siteConfig.address[locale]}
                </p>
                <p>{siteConfig.hours[locale]}</p>
                <p dir="ltr" className="font-mono text-[#6B4E34]">
                  +20 128 666 6483
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Centered Reservations CTA */}
          <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-4 border-t border-[#151920]/10 pt-6">
            <LocaleSwitchButton
              locale={locale}
              onBeforeSwitch={() => setMenuOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B4E34] hover:underline"
            >
              {isAr ? "Switch to English" : "التصفح بالعربية"}
            </LocaleSwitchButton>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openCavoReserve();
              }}
              className="cavo-btn-bronze rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[0.22em]"
            >
              {copy.reserve}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
