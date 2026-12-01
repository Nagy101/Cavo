"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { venues } from "@/data/venues";
import { localePath, type Locale } from "@/lib/i18n";
import type { VenueData } from "@/types/cavo";

export function VenueDetailClient({
  venue,
  locale,
}: {
  venue: VenueData;
  locale: Locale;
}) {
  const isAr = locale === "ar";
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const otherVenues = venues.filter((v) => v.slug !== venue.slug);

  const waHref = buildWhatsAppUrl(
    venue.whatsappDigits,
    isAr
      ? `مرحباً فريق ${venue.name.ar}، أرغب في حجز طاولة.`
      : `Hello ${venue.name.en} team, I would like to reserve an experience.`
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % venue.gallery.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + venue.gallery.length) % venue.gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, venue.gallery.length]);

  return (
    <div className="min-h-screen bg-[#0e0b09] text-[#f5efe6]">
      {/* Full-Bleed Venue Hero */}
      <section className="relative flex min-h-[76svh] items-end overflow-hidden px-5 pt-28 pb-14 md:px-10 md:pb-20">
        <Image
          src={venue.heroImage}
          alt={venue.name[locale]}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b09] via-[#0e0b09]/55 to-[#0e0b09]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <Link
            href={localePath(locale, "experiences")}
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:text-[#dfbe8d]"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isAr ? "كل التجارب" : "All Experiences"}</span>
          </Link>

          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {venue.number} · {venue.role[locale]}
          </p>
          <h1 className="font-display mt-3 text-5xl font-semibold italic text-white sm:text-7xl">
            {venue.name[locale]}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {venue.tagline[locale]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={localePath(locale, `book?venue=${venue.slug}`)}
              className="cavo-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
            >
              <span>{isAr ? "احجز الآن" : "Reserve This Venue"}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <MessageCircle className="h-4 w-4 text-[#dfbe8d]" />
              <span>{isAr ? "واتساب الاستقبال" : "WhatsApp Desk"}</span>
            </a>
            <a
              href={`tel:${venue.phoneDisplay.replace(/\s+/g, "")}`}
              dir="ltr"
              className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-5 font-mono text-xs font-semibold text-[#dfbe8d]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{venue.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Story, Seating & Highlights */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "الأجواء والتفاصيل" : "THE ATMOSPHERE"}
            </p>
            <p className="font-display text-3xl italic leading-snug text-white sm:text-4xl">
              {venue.fullStory[locale]}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {venue.bestFor[locale].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#15100c] p-7 lg:col-span-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#dfbe8d]">
                {isAr ? "أبرز المزايا" : "Highlights"}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                {venue.highlights[locale].map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#dfbe8d]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#dfbe8d]">
                {isAr ? "خيارات الجلوس" : "Seating Preferences"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {venue.seatingOptions.map((s) => (
                  <span
                    key={s.id}
                    className="rounded-full border border-white/12 bg-black/30 px-3 py-1.5 text-xs text-white/75"
                  >
                    {s.label[locale]}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-white/50">{venue.hours[locale]}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Venue Photo Gallery */}
      <section className="border-y border-white/10 bg-[#120e0b] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
            {isAr ? "صور المكان" : "GALLERY"}
          </p>
          <h2 className="font-display mt-2 text-4xl italic text-white">
            {isAr ? `داخل ${venue.name.ar}.` : `Inside ${venue.name.en}.`}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {venue.gallery.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#1b140f] text-start"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-106"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Other CAVO Experiences */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
          {isAr ? "اكتشف أيضاً" : "CONTINUE EXPLORING"}
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {otherVenues.map((other) => (
            <Link
              key={other.slug}
              href={localePath(locale, `experiences/${other.slug}`)}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#15100c] transition hover:border-[#dfbe8d]/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={other.cardImage}
                  alt={other.name[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-106"
                />
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <span className="font-mono text-[11px] text-[#dfbe8d]">
                    {other.number}
                  </span>
                  <h3 className="font-display text-2xl italic text-white">
                    {other.name[locale]}
                  </h3>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/50 transition group-hover:text-[#dfbe8d] rtl:-scale-x-100" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Fullscreen Photo Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close"
            className="absolute top-6 end-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + venue.gallery.length) % venue.gallery.length
              );
            }}
            aria-label="Previous"
            className="absolute start-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white sm:start-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[78vh] w-full max-w-5xl"
          >
            <Image
              src={venue.gallery[lightboxIdx].src}
              alt={venue.gallery[lightboxIdx].alt[locale]}
              fill
              sizes="95vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % venue.gallery.length);
            }}
            aria-label="Next"
            className="absolute end-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white sm:end-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
