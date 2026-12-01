import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { venues } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

export function EditorialVenuesShowcase({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      {venues.map((venue) => (
        <article
          key={venue.slug}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#15100c] transition-colors duration-500 hover:border-[#dfbe8d]/40"
        >
          {/* Large-Format Editorial Photography */}
          <Link
            href={localePath(locale, `experiences/${venue.slug}`)}
            className="relative block aspect-[16/10] w-full overflow-hidden bg-[#1a130e]"
          >
            <Image
              src={venue.cardImage}
              alt={venue.name[locale]}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15100c] via-[#15100c]/20 to-transparent" />
            <span className="absolute top-4 start-4 rounded-full border border-white/15 bg-[#0e0b09]/70 px-3 py-1 font-mono text-xs font-semibold tracking-widest text-[#dfbe8d] backdrop-blur-md">
              {venue.number}
            </span>
          </Link>

          {/* Clean Calm Details */}
          <div className="flex flex-col justify-between p-6 pt-4 sm:p-8 sm:pt-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#dfbe8d]/85">
                {venue.role[locale]}
              </p>
              <h3 className="font-display mt-1.5 text-3xl font-semibold italic text-white sm:text-4xl">
                {venue.name[locale]}
              </h3>
              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-white/65">
                {venue.tagline[locale]}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-xs text-white/45">{venue.hours[locale]}</span>
              <div className="flex items-center gap-4">
                <Link
                  href={localePath(locale, `experiences/${venue.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white/80 transition hover:text-white"
                >
                  <span>{isAr ? "التفاصيل" : "Explore"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
                <Link
                  href={localePath(locale, `book?venue=${venue.slug}`)}
                  className="rounded-full bg-[#dfbe8d] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#140e0a] transition hover:brightness-110"
                >
                  {isAr ? "احجز" : "Reserve"}
                </Link>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
