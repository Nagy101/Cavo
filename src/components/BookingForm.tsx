"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import { getVenueBySlug, venues, type VenueSlug } from "@/data/venues";
import { trackCavoEvent } from "@/lib/analytics";
import {
  buildVenueBookingWhatsAppUrl,
  submitBookingRequest,
  type SubmissionResult,
} from "@/lib/integrations/concierge";
import type { Locale } from "@/lib/i18n";
import {
  getBookingSchema,
  getTodayCairoDateString,
  VENUE_SLUGS,
} from "@/lib/validations/booking";

const OCCASIONS = [
  { value: "", en: "None / Regular Visit", ar: "زيارة عادية" },
  { value: "Casual Dining / Coffee", en: "Dining & Coffee", ar: "غداء أو عشاء أو قهوة" },
  { value: "Morning Nile Breakfast", en: "Morning Breakfast", ar: "فطار على النيل" },
  { value: "Sunset / Romantic Evening", en: "Sunset / Date Night", ar: "غروب أو سهرة خاصة" },
  { value: "Birthday / Celebration", en: "Birthday / Celebration", ar: "عيد ميلاد أو احتفال" },
  { value: "Business Hosting", en: "Business Hosting", ar: "لقاء عمل" },
];

const QUICK_TIMES = ["09:30", "13:00", "17:30", "20:00", "22:30", "00:30"];

export function BookingForm({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const searchParams = useSearchParams();

  const [venueSlug, setVenueSlug] = useState<VenueSlug>("main-restaurant");
  const [seatingPreference, setSeatingPreference] = useState("");
  const [date, setDate] = useState(() => getTodayCairoDateString());
  const [time, setTime] = useState("20:00");
  const [guests, setGuests] = useState(4);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    const param = searchParams?.get("venue");
    if (param && (VENUE_SLUGS as readonly string[]).includes(param)) {
      setVenueSlug(param as VenueSlug);
    }
  }, [searchParams]);

  const activeVenue = getVenueBySlug(venueSlug) ?? venues[0];

  useEffect(() => {
    setSeatingPreference(activeVenue.seatingOptions[0]?.id ?? "");
  }, [activeVenue]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const payload = {
      venue: venueSlug,
      seatingPreference,
      date,
      time,
      guests,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      occasion,
      specialRequests: specialRequests.trim(),
    };

    const parsed = getBookingSchema(locale).safeParse(payload);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const nextErr: Record<string, string> = {};
      for (const [k, msgs] of Object.entries(flat)) {
        if (msgs?.[0]) nextErr[k] = msgs[0];
      }
      setErrors(nextErr);
      return;
    }

    setSubmitting(true);
    trackCavoEvent("booking_submit", { venue: venueSlug, guests });

    try {
      const res = await submitBookingRequest(parsed.data, locale);
      setResult(res);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      const fallbackRef = `CAVO-${Date.now().toString().slice(-5)}`;
      setResult({
        ok: true,
        referenceId: fallbackRef,
        status: "request_prepared",
        confirmationRequired: true,
        whatsappUrl: buildVenueBookingWhatsAppUrl(parsed.data, fallbackRef, locale),
        conciergePhone: activeVenue.phoneDisplay,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#dfbe8d]/30 bg-[#15100c] p-8 text-center sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#dfbe8d] text-[#140e0a]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#dfbe8d]">
          {result.referenceId}
        </p>
        <h2 className="font-display mt-2 text-4xl italic text-white">
          {isAr ? "طلبك جاهز للإرسال." : "Your Request Is Ready."}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/65">
          {isAr
            ? `اضغط الزر بالأسفل لفتح واتساب مكتب استقبال ${activeVenue.name.ar} وتأكيد طاولتك مباشرة.`
            : `Tap below to send your brief directly to the ${activeVenue.name.en} WhatsApp desk for confirmation.`}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cavo-btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-xs font-extrabold uppercase tracking-[0.18em]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{isAr ? "إرسال عبر واتساب" : "Send on WhatsApp"}</span>
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="cavo-btn-ghost inline-flex h-12 items-center justify-center rounded-full px-6 text-xs font-bold"
          >
            {isAr ? "تعديل الطلب" : "Edit Details"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left 7 Cols: Clean Reservation Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-3xl border border-white/10 bg-[#15100c] p-6 sm:p-8 lg:col-span-7"
      >
        {/* 1. Venue Selection */}
        <div>
          <label className="mb-2.5 block text-[11px] font-bold uppercase tracking-[0.24em] text-[#dfbe8d]">
            {isAr ? "01 · اختر الوجهة" : "01 · Select Experience"}
          </label>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {venues.map((v) => {
              const active = v.slug === venueSlug;
              return (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => setVenueSlug(v.slug)}
                  className={`rounded-2xl border p-3 text-start transition ${
                    active
                      ? "border-[#dfbe8d] bg-[#dfbe8d]/15 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#dfbe8d]">
                    {v.number}
                  </span>
                  <span className="mt-1 block text-xs font-bold">
                    {v.name[locale]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Date, Guests & Time */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-date"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "التاريخ" : "Date"}
            </label>
            <input
              id="book-date"
              type="date"
              min={getTodayCairoDateString()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
            />
            {errors.date && <p className="mt-1 text-xs text-rose-400">{errors.date}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
              {isAr ? "عدد الضيوف" : "Guests"}
            </span>
            <div className="flex h-11 items-center justify-between rounded-xl border border-white/14 bg-black/35 px-3.5">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label="Decrease guests"
                className="p-1 text-white/70 hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-white">
                {guests} {isAr ? "أفراد" : guests === 1 ? "Guest" : "Guests"}
              </span>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(40, g + 1))}
                aria-label="Increase guests"
                className="p-1 text-white/70 hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {errors.guests && <p className="mt-1 text-xs text-rose-400">{errors.guests}</p>}
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
              {isAr ? "الوقت المفضل" : "Preferred Time"}
            </span>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              aria-label="Custom time"
              className="h-8 rounded-full border border-white/14 bg-black/35 px-3 font-mono text-xs text-[#dfbe8d] outline-none focus:border-[#dfbe8d]"
            />
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {QUICK_TIMES.map((t) => {
              const active = time === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTime(t)}
                  className={`rounded-full border py-2 font-mono text-xs font-semibold transition ${
                    active
                      ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                      : "border-white/14 bg-white/[0.03] text-white/75 hover:border-white/30"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seating & Occasion */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="book-seating"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "تفضيل الجلسة" : "Seating Preference"}
            </label>
            <select
              id="book-seating"
              value={seatingPreference}
              onChange={(e) => setSeatingPreference(e.target.value)}
              className="h-11 w-full truncate rounded-xl border border-white/14 bg-[#110c09] px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
            >
              {activeVenue.seatingOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="book-occasion"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "المناسبة (اختياري)" : "Occasion (Optional)"}
            </label>
            <select
              id="book-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/14 bg-[#110c09] px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
            >
              {OCCASIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o[locale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Guest Contact Details */}
        <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-name"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "الاسم الكامل *" : "Full Name *"}
            </label>
            <input
              id="book-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={isAr ? "مثال: كريم حسن" : "e.g. Karim Hassan"}
              className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="book-phone"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "رقم الموبايل / واتساب *" : "Phone / WhatsApp *"}
            </label>
            <input
              id="book-phone"
              type="tel"
              dir="ltr"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+20 100 000 0000"
              className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-email"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "البريد الإلكتروني (اختياري)" : "Email (Optional)"}
            </label>
            <input
              id="book-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
            />
          </div>

          <div>
            <label
              htmlFor="book-notes"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55"
            >
              {isAr ? "ملاحظات خاصة (اختياري)" : "Special Notes (Optional)"}
            </label>
            <input
              id="book-notes"
              type="text"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder={isAr ? "أي طلب إضافي..." : "Window table, cake, etc."}
              className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="cavo-btn-primary flex h-13 w-full items-center justify-center gap-2 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] disabled:opacity-60"
        >
          <MessageCircle className="h-4 w-4" />
          <span>
            {submitting
              ? isAr
                ? "جاري تجهيز الطلب..."
                : "Preparing Request..."
              : isAr
                ? "تجهيز طلب الحجز عبر واتساب"
                : "Continue to WhatsApp Concierge"}
          </span>
        </button>
      </form>

      {/* Right 5 Cols: Selected Venue Preview Card */}
      <aside className="lg:col-span-5">
        <div className="sticky top-28 overflow-hidden rounded-3xl border border-white/10 bg-[#15100c]">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={activeVenue.cardImage}
              alt={activeVenue.name[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15100c] via-transparent to-transparent" />
          </div>

          <div className="space-y-4 p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#dfbe8d]">
                {activeVenue.number} · {activeVenue.role[locale]}
              </p>
              <h2 className="font-display mt-1 text-3xl italic text-white">
                {activeVenue.name[locale]}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                {activeVenue.shortDesc[locale]}
              </p>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-xs">
              <div className="flex justify-between text-white/65">
                <span>{isAr ? "المواعيد" : "Hours"}</span>
                <span className="text-white">{activeVenue.hours[locale]}</span>
              </div>
              <div className="flex justify-between text-white/65">
                <span>{isAr ? "الاستقبال المباشر" : "Direct Desk"}</span>
                <a
                  href={`tel:${activeVenue.phoneDisplay.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1 font-mono font-semibold text-[#dfbe8d]"
                >
                  <Phone className="h-3 w-3" />
                  {activeVenue.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
