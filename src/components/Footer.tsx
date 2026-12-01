import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { FooterLocaleSwitch } from "@/components/FooterLocaleSwitch";
import { navCopy } from "@/data/copy";
import { siteConfig } from "@/data/site";
import { venues } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const nav = navCopy[locale];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0b0806] text-[#f5efe6]">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-8 md:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          {/* Column 1: Flagship Location */}
          <div className="space-y-4 md:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "الموقع والمواعيد" : "Flagship Destination"}
            </p>
            <p className="font-display text-2xl italic leading-snug text-white sm:text-3xl">
              {siteConfig.address[locale]}
            </p>
            <p className="text-sm text-white/55">{siteConfig.hours[locale]}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#dfbe8d] transition hover:text-white"
              >
                <span>{isAr ? "خرائط جوجل" : "Google Maps"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="text-white/20">·</span>
              <a
                href={siteConfig.socials.instagramMain}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/60 transition hover:text-[#dfbe8d]"
              >
                @cavoisland
              </a>
              <a
                href={siteConfig.socials.instagramYachts}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/60 transition hover:text-[#dfbe8d]"
              >
                @yachtsbycavo
              </a>
              <a
                href={siteConfig.socials.instagramElite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/60 transition hover:text-[#dfbe8d]"
              >
                @cavoelite
              </a>
            </div>
          </div>

          {/* Column 2: Explore & Venues */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
                {isAr ? "استكشف" : "Explore"}
              </p>
              <ul className="space-y-2.5 text-sm text-white/65">
                <li>
                  <Link href={localePath(locale, "experiences")} className="transition hover:text-white">
                    {nav.experiences}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "menu")} className="transition hover:text-white">
                    {nav.menu}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "private-events")} className="transition hover:text-white">
                    {nav.privateEvents}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "gallery")} className="transition hover:text-white">
                    {nav.gallery}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "contact")} className="transition hover:text-white">
                    {nav.contact}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "book")} className="font-semibold text-[#dfbe8d] hover:underline">
                    {nav.reserve}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
                {isAr ? "الوجهات" : "Four Venues"}
              </p>
              <ul className="space-y-2.5 text-sm text-white/65">
                {venues.map((v) => (
                  <li key={v.slug}>
                    <Link
                      href={localePath(locale, `experiences/${v.slug}`)}
                      className="transition hover:text-white"
                    >
                      {v.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <FooterLocaleSwitch locale={locale} label={nav.switchLabel} />
              </div>
            </div>
          </div>

          {/* Column 3: Direct Concierge Lines */}
          <div className="space-y-3 md:col-span-4">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "الاستقبال المباشر" : "Direct Concierge"}
            </p>
            <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-1">
              {siteConfig.contactLines.map((line) => (
                <div
                  key={line.id}
                  className="flex items-center justify-between gap-3 py-3 text-xs"
                >
                  <span className="text-white/65">{line.label[locale]}</span>
                  <a
                    href={line.telHref}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#dfbe8d] transition hover:text-white"
                  >
                    <Phone className="h-3 w-3" />
                    {line.phoneDisplay}
                  </a>
                </div>
              ))}
            </div>
            <p className="pt-1 text-[11px] text-white/40">
              {siteConfig.taxNotice[locale]}
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Giant Architectural Wordmark */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/40">
          <span>
            © {new Date().getFullYear()} {siteConfig.brandName[locale]}.{" "}
            {isAr ? "جميع الحقوق محفوظة." : "All rights reserved."}
          </span>
          <a href={`mailto:${siteConfig.email}`} className="transition hover:text-white/80">
            {siteConfig.email}
          </a>
        </div>

        <div
          aria-hidden="true"
          className="mt-6 select-none overflow-hidden text-center leading-none"
        >
          <span className="font-watermark block text-[26vw] leading-[0.8] tracking-[-0.02em] text-[#dfbe8d]/[0.08]">
            CAVO
          </span>
        </div>
      </div>
    </footer>
  );
}
