"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Minus, Phone, Plus, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import { getVenueBySlug, venues, type VenueSlug } from "@/data/venues";
import { trackCavoEvent } from "@/lib/analytics";
import { localePath, type Locale } from "@/lib/i18n";
import { getTodayCairoDateString } from "@/lib/validations/booking";

export function openCavoReserve(venue?: VenueSlug, note?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("cavo:open-reserve", { detail: { venue, note } })
    );
  }
}

const HOUR_SLOTS = [
  { value: "10:00", en: "10:00 AM", ar: "10:00 ص" },
  { value: "14:00", en: "2:00 PM", ar: "2:00 م" },
  { value: "18:30", en: "6:30 PM", ar: "6:30 م" },
  { value: "21:30", en: "9:30 PM", ar: "9:30 م" },
  { value: "00:00", en: "12:00 AM", ar: "12:00 ص" },
];

/**
 * Amazónico-inspired Full-Screen Textured Deep Nile Ink Reservation Overlay.
 * Keeps the Hero 100% pure cinema while making booking effortless from anywhere on the site.
 */
export function ReservationOverlay({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [venueSlug, setVenueSlug] = useState<VenueSlug>("main-restaurant");
  const [date, setDate] = useState(() => getTodayCairoDateString());
  const [time, setTime] = useState("21:30");
  const [guests, setGuests] = useState(4);
  const [guestName, setGuestName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (
        e as CustomEvent<{ venue?: VenueSlug; note?: string }>
      ).detail;
      if (detail?.venue) setVenueSlug(detail.venue);
      if (typeof detail?.note === "string") setNotes(detail.note);
      setOpen(true);
    };
    window.addEventListener("cavo:open-reserve", handler);
    return () => window.removeEventListener("cavo:open-reserve", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const activeVenue = getVenueBySlug(venueSlug) ?? venues[0];

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    trackCavoEvent("booking_start", {
      source: "reservation_overlay",
      venue: activeVenue.slug,
    });
    const hourLabel =
      HOUR_SLOTS.find((h) => h.value === time)?.[locale] ?? time;
    const msg = isAr
      ? [
          `مرحباً فريق كافو آيلاند (${activeVenue.name.ar})`,
          guestName.trim() ? `الاسم: ${guestName.trim()}` : "",
          `الوجهة: ${activeVenue.name.ar}`,
          `التاريخ: ${date}`,
          `الوقت: ${hourLabel}`,
          `عدد الضيوف: ${guests}`,
          notes.trim() ? `ملاحظات: ${notes.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello CAVO Island Team (${activeVenue.name.en})`,
          guestName.trim() ? `Name: ${guestName.trim()}` : "",
          `Experience: ${activeVenue.name.en}`,
          `Date: ${date}`,
          `Preferred Hour: ${hourLabel}`,
          `Guests: ${guests}`,
          notes.trim() ? `Notes: ${notes.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n");

    window.open(
      buildWhatsAppUrl(activeVenue.whatsappDigits, msg),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? "حجز طاولة في كافو" : "Reserve at CAVO Island"}
      className="cavo-wave-dark fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto px-6 py-7 text-[#F5F1E8] md:px-14 md:py-10"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
        <span className="font-display text-2xl tracking-[0.26em] text-[#C7A480]">
          CAVO
        </span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={isAr ? "إغلاق" : "Close reservations"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8]/80 transition hover:border-[#C7A480] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Centered Editorial Booking Form */}
      <div className="mx-auto my-auto w-full max-w-2xl py-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C7A480]">
            {isAr ? "مركب نايل سيتي · الزمالك" : "NILE CITY BOAT · ZAMALEK"}
          </p>
          <h2 className="font-display mt-3 text-4xl font-normal italic text-[#F5F1E8] sm:text-6xl">
            {isAr ? "احجز طاولتك" : "Book a Table"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#F5F1E8]/68 sm:text-sm">
            {isAr
              ? "اختر الوجهة والوقت وسيتأكد حجزك مباشرة مع فريق الاستقبال المختص. نستقبلكم يومياً من 8:00 صباحاً حتى 4:00 فجراً."
              : "Select your preferred CAVO venue and hour — your request routes directly to that venue's concierge desk. Open daily 8:00\u00A0AM – 4:00\u00A0AM."}
          </p>
        </div>

        <form onSubmit={handleReserve} className="mt-10 space-y-7">
          {/* 4 Venues Hairline Selector */}
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C7A480]">
              {isAr ? "الوجهة" : "Select Venue"}
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {venues.map((v) => {
                const active = v.slug === venueSlug;
                return (
                  <button
                    key={v.slug}
                    type="button"
                    onClick={() => setVenueSlug(v.slug)}
                    className={`border px-3 py-3 text-center transition ${
                      active
                        ? "border-[#C7A480] bg-[#C7A480] text-[#151920]"
                        : "border-[#F5F1E8]/18 bg-transparent text-[#F5F1E8]/80 hover:border-[#C7A480]/70 hover:text-white"
                    }`}
                  >
                    <span className="block font-mono text-[10px] opacity-75">
                      {v.number}
                    </span>
                    <span className="mt-1 block font-display text-base italic">
                      {v.name[locale]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date, Guests & Name (Hairline Underlined Inputs) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label
                htmlFor="ov-date"
                className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C7A480]"
              >
                {isAr ? "التاريخ" : "Date"}
              </label>
              <input
                id="ov-date"
                type="date"
                min={getTodayCairoDateString()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-2 h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] outline-none transition focus:border-[#C7A480]"
              />
            </div>

            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C7A480]">
                {isAr ? "الضيوف" : "Guests"}
              </span>
              <div className="mt-2 flex h-10 items-center justify-between border-b border-[#F5F1E8]/25">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="p-1 text-[#F5F1E8]/70 hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm font-medium">
                  {guests} {isAr ? "أفراد" : guests === 1 ? "Guest" : "Guests"}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(30, g + 1))}
                  aria-label="Increase guests"
                  className="p-1 text-[#F5F1E8]/70 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="ov-name"
                className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C7A480]"
              >
                {isAr ? "الاسم" : "Your Name"}
              </label>
              <input
                id="ov-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={isAr ? "الاسم (اختياري)" : "Optional"}
                className="mt-2 h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] placeholder:text-[#F5F1E8]/35 outline-none transition focus:border-[#C7A480]"
              />
            </div>
          </div>

          {/* Hour Selection */}
          <div>
            <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C7A480]">
              {isAr ? "الوقت المفضل" : "Preferred Hour"}
            </span>
            <div className="flex flex-wrap gap-2">
              {HOUR_SLOTS.map((slot) => {
                const active = time === slot.value;
                return (
                  <button
                    key={slot.value}
                    type="button"
                    onClick={() => setTime(slot.value)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                      active
                        ? "border-[#C7A480] bg-[#C7A480] text-[#151920]"
                        : "border-[#F5F1E8]/20 text-[#F5F1E8]/75 hover:border-[#C7A480]"
                    }`}
                  >
                    {slot[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isAr
                  ? "ملاحظات إضافية (طاولة على النيل، مناسبة، يخت...)"
                  : "Special requests (waterline table, celebration, private yacht...)"
              }
              className="h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] placeholder:text-[#F5F1E8]/35 outline-none transition focus:border-[#C7A480]"
            />
          </div>

          {/* Primary Cream Pill CTA (Amazónico style!) */}
          <button
            type="submit"
            className="cavo-btn-alabaster flex h-13 w-full items-center justify-center gap-2.5 rounded-full text-xs font-bold uppercase tracking-[0.22em]"
          >
            <MessageCircle className="h-4 w-4 text-[#6B4E34]" />
            <span>
              {isAr
                ? `تأكيد عبر واتساب ${activeVenue.name.ar}`
                : `Reserve ${activeVenue.name.en} via WhatsApp`}
            </span>
          </button>
        </form>
      </div>

      {/* Bottom Direct Desk Row */}
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 border-t border-[#F5F1E8]/12 pt-5 text-xs text-[#F5F1E8]/60">
        <a
          href={`tel:${activeVenue.phoneDisplay.replace(/\s+/g, "")}`}
          dir="ltr"
          className="inline-flex items-center gap-2 font-mono text-[#C7A480] hover:text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>{activeVenue.phoneDisplay}</span>
        </a>
        <Link
          href={localePath(locale, `book?venue=${activeVenue.slug}`)}
          onClick={() => setOpen(false)}
          className="underline decoration-[#F5F1E8]/30 underline-offset-4 transition hover:text-white"
        >
          {isAr ? "فتح صفحة الحجز المفصّلة" : "Open Full Reservation Page"}
        </Link>
      </div>
    </div>
  );
}
