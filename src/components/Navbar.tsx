"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { LocaleSwitchButton } from "@/components/LocaleSwitchButton";
import { navCopy } from "@/data/copy";
import { trackCavoEvent } from "@/lib/analytics";
import { localePath, type Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname() || `/${locale}`;
  const isAr = locale === "ar";
  const copy = navCopy[locale];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: localePath(locale, "experiences"), label: copy.experiences },
    { href: localePath(locale, "menu"), label: copy.menu },
    { href: localePath(locale, "private-events"), label: copy.privateEvents },
    { href: localePath(locale, "gallery"), label: copy.gallery },
    { href: localePath(locale, "contact"), label: copy.contact },
  ];

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? "border-b border-white/10 bg-[#0e0b09]/92 py-3 backdrop-blur-2xl"
            : "bg-gradient-to-b from-[#0e0b09]/72 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
          <Link href={localePath(locale)} aria-label="CAVO Island Home">
            <BrandMark locale={locale} tone="light" compact />
          </Link>

          <nav
            aria-label={isAr ? "التنقل الرئيسي" : "Primary navigation"}
            className="hidden items-center gap-7 rounded-full border border-white/12 bg-black/25 px-7 py-2.5 backdrop-blur-xl lg:flex"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] font-semibold transition-colors ${
                    isAr ? "text-xs" : "uppercase tracking-[0.2em]"
                  } ${
                    active ? "text-[#dfbe8d]" : "text-white/72 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <LocaleSwitchButton
              locale={locale}
              ariaLabel={isAr ? "Switch to English" : "التبديل إلى العربية"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3.5 text-[11px] font-semibold text-white/85 backdrop-blur-xl transition hover:border-[#dfbe8d]/50 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5 text-[#dfbe8d]" />
              <span>{isAr ? "EN" : "عربي"}</span>
            </LocaleSwitchButton>

            <Link
              href={localePath(locale, "book")}
              onClick={() => trackCavoEvent("booking_start", { source: "navbar" })}
              className={`cavo-btn-primary hidden h-9 items-center gap-1.5 rounded-full px-5 text-[11px] font-bold sm:inline-flex ${
                isAr ? "" : "uppercase tracking-[0.18em]"
              }`}
            >
              <span>{copy.reserve}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={isAr ? "القائمة" : "Toggle menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur-xl lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Mobile Navigation Overlay (outside header to avoid backdrop-filter containing block clipping) */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "قائمة التنقل" : "Mobile Navigation"}
          className="fixed inset-0 z-[45] flex flex-col justify-between overflow-y-auto bg-[#0e0b09]/98 px-6 pt-24 pb-10 backdrop-blur-2xl lg:hidden"
        >
          <div className="space-y-1">
            <Link
              href={localePath(locale)}
              onClick={() => setMobileOpen(false)}
              className="font-display block border-b border-white/10 py-4 text-3xl italic text-white/90 transition hover:text-[#dfbe8d]"
            >
              {copy.home}
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-display block border-b border-white/10 py-4 text-3xl italic transition ${
                  isActive(link.href)
                    ? "text-[#dfbe8d]"
                    : "text-white/90 hover:text-[#dfbe8d]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-10 space-y-3">
            <Link
              href={localePath(locale, "book")}
              onClick={() => {
                setMobileOpen(false);
                trackCavoEvent("booking_start", { source: "mobile_menu" });
              }}
              className="cavo-btn-primary flex w-full items-center justify-center gap-2 rounded-full py-4 text-xs font-extrabold uppercase tracking-[0.2em]"
            >
              <span>{copy.reserve}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <p className="text-center text-xs text-white/45">
              Nile City Boat · Zamalek · 8:00 AM – 4:00 AM
            </p>
          </div>
        </div>
      )}
    </>
  );
}
