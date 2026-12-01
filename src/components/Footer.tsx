import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FooterLocaleSwitch } from "@/components/FooterLocaleSwitch";
import { navCopy } from "@/data/copy";
import { siteConfig } from "@/data/site";
import { venues } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Amazónico Two-Tier Hospitality Group Footer:
 * 1. Upper Warm Limestone Band (#DDD5C7) showcasing CAVO's 4 sub-brands like a global hospitality group.
 * 2. Lower Textured Alabaster Body (#F5F1E8) with editorial serif directory and subtle wave watermark.
 */
export function Footer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const nav = navCopy[locale];

  const groupMarks = [
    { title: "CAVO ISLAND", sub: "MAIN RESTAURANT", href: "experiences/main-restaurant" },
    { title: "CAVO BOAT", sub: "RIVERSIDE DECK", href: "experiences/boat" },
    { title: "YACHTS BY CAVO", sub: "PRIVATE CHARTERS", href: "experiences/private-yacht" },
    { title: "CAVO ELITE", sub: "EVENING LOUNGE", href: "experiences/elite" },
  ];

  return (
    <footer className="relative overflow-hidden text-[#151920]">
      {/* TIER 1 — UPPER WARM LIMESTONE HOSPITALITY GROUP STRIP */}
      <div className="border-y border-[#151920]/12 bg-[#DDD5C7] px-6 py-7 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1680px] grid-cols-2 items-center gap-6 md:grid-cols-4">
          {groupMarks.map((mark) => (
            <Link
              key={mark.title}
              href={localePath(locale, mark.href)}
              className="group text-center transition opacity-80 hover:opacity-100"
            >
              <span className="font-display block text-lg tracking-[0.22em] text-[#151920] transition group-hover:text-[#6B4E34] sm:text-xl">
                {mark.title}
              </span>
              <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.28em] text-[#151920]/60">
                {mark.sub}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* TIER 2 — LOWER TEXTURED ALABASTER EDITORIAL FOOTER */}
      <div className="cavo-wave-light px-6 pt-14 pb-8 md:px-10 lg:px-14 md:pt-16">
        <div className="mx-auto max-w-[1680px]">
          {/* Editorial Invitation Statement */}
          <p className="font-display max-w-2xl text-4xl font-normal italic leading-[1.15] text-[#151920] sm:text-5xl">
            {isAr
              ? "كافو آيلاند يدعوك لتجربة القاهرة من فوق النيل."
              : "CAVO Island invites you to savour Cairo from the water."}
          </p>

          {/* Asymmetric 2-Zone Editorial Grid */}
          <div className="mt-14 grid grid-cols-1 gap-12 border-t border-[#151920]/12 pt-12 lg:grid-cols-12">
            {/* Left 4 Cols: Direct Concierge Lines */}
            <div className="space-y-6 lg:col-span-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                {isAr ? "مكاتب الاستقبال المباشرة" : "Direct Concierge"}
              </p>
              <div className="divide-y divide-[#151920]/12 border-y border-[#151920]/12">
                {siteConfig.contactLines.map((line) => (
                  <div
                    key={line.id}
                    className="flex items-center justify-between py-3.5 text-xs"
                  >
                    <span className="font-medium text-[#151920]/75">
                      {line.label[locale]}
                    </span>
                    <a
                      href={line.telHref}
                      dir="ltr"
                      className="font-mono font-semibold text-[#6B4E34] transition hover:text-[#151920]"
                    >
                      {line.phoneDisplay}
                    </a>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[#5A616D]">
                {siteConfig.address[locale]}
                <br />
                {siteConfig.hours[locale]}
              </p>
            </div>

            {/* Right 8 Cols: 3 Serif Columns */}
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:ps-12">
              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                  {isAr ? "العوالم الأربع" : "The Four Venues"}
                </p>
                <ul className="space-y-2.5 font-display text-xl italic text-[#151920]">
                  {venues.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={localePath(locale, `experiences/${v.slug}`)}
                        className="transition hover:text-[#6B4E34]"
                      >
                        {v.name[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                  {isAr ? "اكتشف" : "Discover"}
                </p>
                <ul className="space-y-2.5 font-display text-xl italic text-[#151920]">
                  <li>
                    <Link href={localePath(locale, "menu")} className="transition hover:text-[#6B4E34]">
                      {nav.menu}
                    </Link>
                  </li>
                  <li>
                    <Link href={localePath(locale, "private-events")} className="transition hover:text-[#6B4E34]">
                      {nav.privateEvents}
                    </Link>
                  </li>
                  <li>
                    <Link href={localePath(locale, "gallery")} className="transition hover:text-[#6B4E34]">
                      {nav.gallery}
                    </Link>
                  </li>
                  <li>
                    <Link href={localePath(locale, "book")} className="transition hover:text-[#6B4E34]">
                      {nav.reserve}
                    </Link>
                  </li>
                  <li>
                    <Link href={localePath(locale, "contact")} className="transition hover:text-[#6B4E34]">
                      {nav.contact}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#6B4E34]">
                  {isAr ? "تواصل وتابع" : "Find & Follow"}
                </p>
                <ul className="space-y-2.5 text-sm text-[#151920]/80">
                  <li>
                    <a
                      href={siteConfig.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition hover:text-[#6B4E34]"
                    >
                      <span>{isAr ? "خرائط جوجل" : "Google Maps"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.socials.instagramMain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[#6B4E34]"
                    >
                      @cavoisland
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.socials.instagramYachts}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[#6B4E34]"
                    >
                      @yachtsbycavo
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.socials.instagramElite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-[#6B4E34]"
                    >
                      @cavoelite
                    </a>
                  </li>
                  <li className="pt-2">
                    <FooterLocaleSwitch locale={locale} label={nav.switchLabel} />
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Monumental Architectural Wordmark (White Desert Signature Anchor) */}
          <div
            aria-hidden="true"
            className="mt-12 select-none overflow-hidden text-center leading-none"
          >
            <span className="font-watermark block text-[22vw] leading-[0.82] tracking-[-0.02em] text-[#151920]/[0.08]">
              CAVO ISLAND
            </span>
          </div>

          {/* Quiet Legal Sub-Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#151920]/12 pt-6 text-[11px] text-[#5A616D] sm:flex-row sm:items-center">
            <span suppressHydrationWarning>
              © {new Date().getFullYear()} {siteConfig.brandName[locale]} ·{" "}
              {isAr ? "جميع الحقوق محفوظة" : "All rights reserved"}
            </span>
            <span>{siteConfig.taxNotice[locale]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
