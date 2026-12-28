import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CairoLiveStatus } from "@/components/CairoLiveStatus";
import { FooterLocaleSwitch } from "@/components/FooterLocaleSwitch";
import { EditorialReveal } from "@/components/motion/RevealStage";
import { navCopy } from "@/data/copy";
import { siteConfig } from "@/data/site";
import { venues } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Clean Single-Tier Editorial Alabaster Footer (zero repeated venue strips or duplicate links).
 */
export function Footer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const nav = navCopy[locale];

  return (
    <footer className="relative overflow-hidden border-t border-[#151920]/12 text-[#151920]">
      <div className="cavo-wave-light px-6 pt-11 pb-6 md:px-10 md:pt-14 lg:px-14">
        <div className="mx-auto max-w-[1680px]">
          <EditorialReveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <p className="font-display max-w-2xl text-4xl font-normal italic leading-[1.15] text-[#151920] sm:text-5xl">
                {isAr
                  ? "مستنيينك على النيل في الزمالك."
                  : "See you on the Nile in Zamalek."}
              </p>
              <CairoLiveStatus locale={locale} tone="light" />
            </div>
          </EditorialReveal>

          {/* Asymmetric 2-Zone Editorial Grid */}
          <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[#151920]/12 pt-12 lg:grid-cols-12">
            {/* Left 4 Cols: Direct Concierge Lines */}
            <div className="space-y-6 lg:col-span-4">
              <p
                className={`text-[10px] font-bold text-[#6B4E34] ${
                  isAr ? "" : "uppercase tracking-[0.28em]"
                }`}
              >
                {isAr ? "أرقام الحجز المباشرة" : "Direct Lines"}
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
                      className="font-mono font-semibold tabular-nums text-[#6B4E34] transition hover:text-[#151920]"
                    >
                      {line.phoneDisplay}
                    </a>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-[#4A515C]">
                {siteConfig.address[locale]}
                <br />
                {siteConfig.hours[locale]}
              </p>
            </div>

            {/* Right 8 Cols: 3 Clean Non-Redundant Columns */}
            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:ps-12">
              <div>
                <p
                  className={`mb-4 text-[10px] font-bold text-[#6B4E34] ${
                    isAr ? "" : "uppercase tracking-[0.28em]"
                  }`}
                >
                  {isAr ? "أماكن كافو" : "Our Venues"}
                </p>
                <ul className="space-y-2.5 font-display text-xl italic text-[#151920]">
                  {venues.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={localePath(locale, `experiences?venue=${v.slug}`)}
                        className="cavo-link-underline inline-block transition hover:text-[#6B4E34]"
                      >
                        {v.name[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p
                  className={`mb-4 text-[10px] font-bold text-[#6B4E34] ${
                    isAr ? "" : "uppercase tracking-[0.28em]"
                  }`}
                >
                  {isAr ? "الصفحات" : "Pages"}
                </p>
                <ul className="space-y-2.5 font-display text-xl italic text-[#151920]">
                  <li>
                    <Link
                      href={localePath(locale, "experiences")}
                      className="cavo-link-underline inline-block transition hover:text-[#6B4E34]"
                    >
                      {isAr ? "أماكن كافو والمناسبات" : "Venues & Events"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={localePath(locale, "menu")}
                      className="cavo-link-underline inline-block transition hover:text-[#6B4E34]"
                    >
                      {nav.menu}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={localePath(locale, "gallery")}
                      className="cavo-link-underline inline-block transition hover:text-[#6B4E34]"
                    >
                      {nav.gallery}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={localePath(locale, "contact")}
                      className="cavo-link-underline inline-block transition hover:text-[#6B4E34]"
                    >
                      {nav.contact}
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p
                  className={`mb-4 text-[10px] font-bold text-[#6B4E34] ${
                    isAr ? "" : "uppercase tracking-[0.28em]"
                  }`}
                >
                  {isAr ? "الموقع والصفحات" : "Follow & Find Us"}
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
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.socials.instagramMain}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block transition hover:text-[#6B4E34]"
                    >
                      @cavoisland
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.socials.instagramYachts}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block transition hover:text-[#6B4E34]"
                    >
                      @yachtsbycavo
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.socials.instagramElite}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block transition hover:text-[#6B4E34]"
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

          {/* Restrained Architectural Serif Wordmark */}
          <EditorialReveal y={18}>
            <div
              aria-hidden="true"
              className="mt-8 select-none overflow-hidden text-center leading-none md:mt-10"
            >
              <span
                dir="ltr"
                className="font-display block text-[11vw] font-normal leading-none tracking-[0.22em] text-[#151920]/[0.075] sm:text-[9vw] lg:text-[7.25vw]"
              >
                CAVO ISLAND
              </span>
            </div>
          </EditorialReveal>

          {/* Quiet Legal Sub-Bar */}
          <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#151920]/12 pt-5 text-[11px] text-[#4A515C] sm:flex-row sm:items-center">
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
