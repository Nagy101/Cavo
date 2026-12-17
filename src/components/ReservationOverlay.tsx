"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Minus, Phone, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buildWhatsAppUrl } from "@/data/site";
import { getVenueBySlug, venues, type VenueSlug } from "@/data/venues";
import { trackCavoEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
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

const OCCASIONS = [
  { value: "", en: "Regular Visit", ar: "زيارة عادية" },
  { value: "birthday", en: "Birthday / Celebration", ar: "عيد ميلاد أو احتفال" },
  { value: "proposal", en: "Proposal / Anniversary", ar: "خطوبة أو عيد زواج" },
  { value: "business", en: "Business Dinner", ar: "عشاء عمل" },
  { value: "family", en: "Family Gathering", ar: "عزومة عائلية" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * THE SINGLE UNIFIED RESERVATION EXPERIENCE FOR CAVO ISLAND.
 * Opens cleanly from any Reserve trigger across the site (or via ?reserve=1 redirect from legacy /book links).
 * Includes venue, date, guests, hour, name, optional phone & occasion, and special requests — zero duplicate /book page.
 */
export function ReservationOverlay({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [venueSlug, setVenueSlug] = useState<VenueSlug>("main-restaurant");
  const [date, setDate] = useState(() => getTodayCairoDateString());
  const [time, setTime] = useState("21:30");
  const [guests, setGuests] = useState(4);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState("");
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

    // Support legacy /book redirects -> /experiences?reserve=1&venue=...
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("reserve") === "1") {
        const v = params.get("venue") as VenueSlug | null;
        if (v && venues.some((item) => item.slug === v)) {
          setVenueSlug(v);
        }
        setOpen(true);
      }
    }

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

  const activeVenue = getVenueBySlug(venueSlug) ?? venues[0];

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    trackCavoEvent("booking_start", {
      source: "reservation_overlay",
      venue: activeVenue.slug,
    });
    const hourLabel =
      HOUR_SLOTS.find((h) => h.value === time)?.[locale] ?? time;
    const occasionLabel =
      OCCASIONS.find((o) => o.value === occasion && o.value !== "")?.[locale] ??
      "";

    const msg = isAr
      ? [
          `مرحباً فريق كافو آيلاند (${activeVenue.name.ar})`,
          guestName.trim() ? `الاسم: ${guestName.trim()}` : "",
          phone.trim() ? `رقم الهاتف: ${phone.trim()}` : "",
          `الوجهة: ${activeVenue.name.ar}`,
          `التاريخ: ${date}`,
          `الوقت: ${hourLabel}`,
          `عدد الضيوف: ${guests}`,
          occasionLabel ? `المناسبة: ${occasionLabel}` : "",
          notes.trim() ? `تفضيل الجلسة / ملاحظات: ${notes.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello CAVO Island Team (${activeVenue.name.en})`,
          guestName.trim() ? `Name: ${guestName.trim()}` : "",
          phone.trim() ? `Phone: ${phone.trim()}` : "",
          `Experience: ${activeVenue.name.en}`,
          `Date: ${date}`,
          `Preferred Hour: ${hourLabel}`,
          `Guests: ${guests}`,
          occasionLabel ? `Occasion: ${occasionLabel}` : "",
          notes.trim() ? `Seating / Notes: ${notes.trim()}` : "",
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
    <AnimatePresence>
      {open && (
        <motion.div
          key="reservation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "احجز طاولتك في كافو" : "Reserve Your Table at CAVO"}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="cavo-wave-dark fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto px-6 py-7 text-[#F5F1E8] md:px-14 md:py-10"
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-4xl items-center justify-between">
            <span
              dir="ltr"
              className="font-display cavo-latin-track text-2xl text-[#C7A480]"
            >
              CAVO
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isAr ? "إغلاق" : "Close reservations"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8]/80 transition hover:border-[#C7A480] hover:text-white active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Centered Unified Editorial Reservation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
            className="mx-auto my-auto w-full max-w-2xl py-6"
          >
            <div className="text-center">
              <p
                className={`text-[11px] font-semibold text-[#C7A480] ${
                  isAr ? "" : "uppercase tracking-[0.28em]"
                }`}
              >
                {isAr ? "مركب نايل سيتي · الزمالك" : "NILE CITY BOAT · ZAMALEK"}
              </p>
              <h2 className="font-display mt-2.5 text-4xl font-normal italic text-[#F5F1E8] sm:text-5xl">
                {isAr ? "احجز طاولتك" : "Reserve Your Table"}
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-xs leading-relaxed text-[#F5F1E8]/72 sm:text-sm">
                {isAr
                  ? "اختر الوجهة والوقت وسيصل طلبك مباشرة لفريق الاستقبال المختص. يومياً من 8:00 صباحاً حتى 4:00 فجراً."
                  : "Choose your venue and preferred hour — your request routes straight to that venue's concierge desk. Daily 8:00\u00A0AM – 4:00\u00A0AM."}
              </p>
            </div>

            <form onSubmit={handleReserve} className="mt-8 space-y-6">
              {/* 4 Venues Selector */}
              <div>
                <p
                  className={`mb-2.5 text-[10px] font-semibold text-[#C7A480] ${
                    isAr ? "" : "uppercase tracking-[0.26em]"
                  }`}
                >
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
                        className={`relative overflow-hidden border px-3 py-2.5 text-center transition-colors ${
                          active
                            ? "border-[#C7A480] text-[#151920]"
                            : "border-[#F5F1E8]/18 bg-transparent text-[#F5F1E8]/82 hover:border-[#C7A480]/70 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="overlay-venue-pill"
                            transition={{ type: "spring", duration: 0.36, bounce: 0.14 }}
                            className="absolute inset-0 bg-[#C7A480]"
                          />
                        )}
                        <span
                          dir="ltr"
                          className="relative z-10 block font-mono text-[10px] tabular-nums opacity-75"
                        >
                          {v.number}
                        </span>
                        <span className="relative z-10 mt-0.5 block font-display text-base italic">
                          {v.name[locale]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date, Guests & Occasion */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="ov-date"
                    className={`block text-[10px] font-semibold text-[#C7A480] ${
                      isAr ? "" : "uppercase tracking-[0.24em]"
                    }`}
                  >
                    {isAr ? "التاريخ" : "Date"}
                  </label>
                  <input
                    id="ov-date"
                    type="date"
                    min={getTodayCairoDateString()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{ colorScheme: "dark" }}
                    className="mt-1.5 h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] outline-none transition focus:border-[#C7A480]"
                  />
                </div>

                <div>
                  <span
                    className={`block text-[10px] font-semibold text-[#C7A480] ${
                      isAr ? "" : "uppercase tracking-[0.24em]"
                    }`}
                  >
                    {isAr ? "الضيوف" : "Guests"}
                  </span>
                  <div className="mt-1.5 flex h-10 items-center justify-between border-b border-[#F5F1E8]/25">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label={isAr ? "تقليل الضيوف" : "Decrease guests"}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#F5F1E8]/75 transition hover:bg-white/10 hover:text-white active:scale-90"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-medium tabular-nums">
                      {guests}{" "}
                      {isAr ? "أفراد" : guests === 1 ? "Guest" : "Guests"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(30, g + 1))}
                      aria-label={isAr ? "زيادة الضيوف" : "Increase guests"}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#F5F1E8]/75 transition hover:bg-white/10 hover:text-white active:scale-90"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ov-occasion"
                    className={`block text-[10px] font-semibold text-[#C7A480] ${
                      isAr ? "" : "uppercase tracking-[0.24em]"
                    }`}
                  >
                    {isAr ? "المناسبة" : "Occasion"}
                  </label>
                  <select
                    id="ov-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    style={{ colorScheme: "dark" }}
                    className="mt-1.5 h-10 w-full border-b border-[#F5F1E8]/25 bg-[#151920] text-sm text-[#F5F1E8] outline-none transition focus:border-[#C7A480]"
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o.value || "regular"} value={o.value}>
                        {o[locale]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferred Hour */}
              <div>
                <span
                  className={`mb-2.5 block text-[10px] font-semibold text-[#C7A480] ${
                    isAr ? "" : "uppercase tracking-[0.24em]"
                  }`}
                >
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
                        className={`relative overflow-hidden rounded-full border px-4 py-2 text-xs font-medium tabular-nums transition-colors ${
                          active
                            ? "border-[#C7A480] text-[#151920]"
                            : "border-[#F5F1E8]/20 text-[#F5F1E8]/75 hover:border-[#C7A480]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="overlay-hour-pill"
                            transition={{ type: "spring", duration: 0.34, bounce: 0.14 }}
                            className="absolute inset-0 rounded-full bg-[#C7A480]"
                          />
                        )}
                        <span className="relative z-10">{slot[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Name + Phone */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ov-name"
                    className={`block text-[10px] font-semibold text-[#C7A480] ${
                      isAr ? "" : "uppercase tracking-[0.24em]"
                    }`}
                  >
                    {isAr ? "الاسم" : "Your Name"}
                  </label>
                  <input
                    id="ov-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={isAr ? "الاسم (اختياري)" : "Optional"}
                    className="mt-1.5 h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] placeholder:text-[#F5F1E8]/35 outline-none transition focus:border-[#C7A480]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ov-phone"
                    className={`block text-[10px] font-semibold text-[#C7A480] ${
                      isAr ? "" : "uppercase tracking-[0.24em]"
                    }`}
                  >
                    {isAr ? "رقم الموبايل" : "Phone Number"}
                  </label>
                  <input
                    id="ov-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+20 10..."
                    className="mt-1.5 h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] placeholder:text-[#F5F1E8]/35 outline-none transition focus:border-[#C7A480]"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    isAr
                      ? "ملاحظات إضافية أو تفضيل الجلسة (طاولة على النيل، يخت، تورتة...)"
                      : "Seating preference or special requests (waterline table, cake...)"
                  }
                  className="h-10 w-full border-b border-[#F5F1E8]/25 bg-transparent text-sm text-[#F5F1E8] placeholder:text-[#F5F1E8]/35 outline-none transition focus:border-[#C7A480]"
                />
              </div>

              <button
                type="submit"
                className={`cavo-btn-alabaster flex h-13 w-full items-center justify-center gap-2.5 rounded-full text-xs font-bold ${
                  isAr ? "" : "uppercase tracking-[0.22em]"
                }`}
              >
                <MessageCircle className="h-4 w-4 text-[#6B4E34]" />
                <span>
                  {isAr
                    ? `تأكيد عبر واتساب ${activeVenue.name.ar}`
                    : `Confirm ${activeVenue.name.en} via WhatsApp`}
                </span>
              </button>
            </form>
          </motion.div>

          {/* Bottom Direct Phone Desk Only (zero duplicate booking page link!) */}
          <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 border-t border-[#F5F1E8]/12 pt-5 text-xs text-[#F5F1E8]/65">
            <span>
              {isAr
                ? `للتواصل المباشر مع استقبال ${activeVenue.name.ar}:`
                : `Direct host desk for ${activeVenue.name.en}:`}
            </span>
            <a
              href={`tel:${activeVenue.phoneDisplay.replace(/\s+/g, "")}`}
              dir="ltr"
              className="inline-flex items-center gap-2 font-mono font-semibold tabular-nums text-[#C7A480] hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{activeVenue.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
