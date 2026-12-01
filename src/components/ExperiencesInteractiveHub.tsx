"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { venues, type VenueSlug } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";

const MOODS: Array<{ id: "all" | VenueSlug; label: Record<Locale, string> }> = [
  { id: "all", label: { en: "All Four Venues", ar: "كل التجارب" } },
  { id: "main-restaurant", label: { en: "Morning & All-Day", ar: "الفطار والمطعم الرئيسي" } },
  { id: "boat", label: { en: "Open-Air Sunset", ar: "المركب المفتوح" } },
  { id: "private-yacht", label: { en: "Private Yacht", ar: "اليخت الخاص" } },
  { id: "elite", label: { en: "Fine Night Lounge", ar: "كافو إيليت" } },
];

export function ExperiencesInteractiveHub({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [selected, setSelected] = useState<"all" | VenueSlug>("all");

  const visibleVenues =
    selected === "all" ? venues : venues.filter((v) => v.slug === selected);

  return (
    <div className="min-h-screen bg-[#0e0b09] pt-28 pb-28 text-[#f5efe6]">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Serene Header */}
        <header className="max-w-3xl border-b border-white/10 pb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {isAr ? "أربع تجارب في مكان واحد" : "NILE CITY BOAT · ZAMALEK"}
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold italic text-white sm:text-6xl">
            {isAr ? "وجهات كافو الأربع." : "Four Nile Experiences."}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/65">
            {isAr
              ? "لكل وجهة في كافو إيقاعها الخاص — من فطار الصباح الهادئ وحتى رحلات اليخت الخاص وسهرات الرابعة فجراً."
              : "Four distinct atmospheres moored together in Zamalek — from sunlit timber breakfasts to private cruises and candlelit evenings."}
          </p>

          {/* Quiet Filter Bar */}
          <div className="mt-8 flex flex-wrap gap-2">
            {MOODS.map((m) => {
              const active = selected === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelected(m.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                      : "border-white/12 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {m.label[locale]}
                </button>
              );
            })}
          </div>
        </header>

        {/* Alternating Full-Width Editorial Venue Spreads */}
        <div className="mt-14 space-y-14">
          {visibleVenues.map((venue, idx) => {
            const reverse = idx % 2 === 1;
            const waHref = buildWhatsAppUrl(
              venue.whatsappDigits,
              isAr
                ? `مرحباً فريق ${venue.name.ar}، أرغب في الاستفسار عن الحجز.`
                : `Hello ${venue.name.en} team, I would like to inquire about a reservation.`
            );

            return (
              <article
                key={venue.slug}
                className="overflow-hidden rounded-[32px] border border-white/10 bg-[#15100c]"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Large Editorial Photo */}
                  <div
                    className={`relative min-h-[320px] overflow-hidden lg:col-span-6 lg:min-h-[460px] ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Image
                      src={venue.cardImage}
                      alt={venue.name[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <span className="absolute top-6 start-6 rounded-full border border-white/20 bg-black/45 px-3.5 py-1 font-mono text-xs font-bold text-[#dfbe8d] backdrop-blur-md">
                      {venue.number}
                    </span>
                  </div>

                  {/* Calm Editorial Details */}
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-6 lg:p-12 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#dfbe8d]">
                        {venue.role[locale]}
                      </p>
                      <h2 className="font-display mt-2 text-4xl font-semibold italic text-white sm:text-5xl">
                        {venue.name[locale]}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                        {venue.fullStory[locale]}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-white/75 sm:text-sm">
                        {venue.highlights[locale].slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#dfbe8d]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/55">
                        <span>{venue.hours[locale]}</span>
                        <a
                          href={`tel:${venue.phoneDisplay.replace(/\s+/g, "")}`}
                          dir="ltr"
                          className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#dfbe8d] hover:text-white"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {venue.phoneDisplay}
                        </a>
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <Link
                          href={localePath(locale, `book?venue=${venue.slug}`)}
                          className="cavo-btn-primary inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-extrabold uppercase tracking-[0.16em]"
                        >
                          <span>{isAr ? "احجز الآن" : "Reserve"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                        </Link>
                        <Link
                          href={localePath(locale, `experiences/${venue.slug}`)}
                          className="cavo-btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-[0.14em]"
                        >
                          <span>{isAr ? "التفاصيل والصور" : "Explore Venue"}</span>
                        </Link>
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cavo-btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#dfbe8d]" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
