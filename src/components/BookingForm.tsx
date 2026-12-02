"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Users,
} from "lucide-react";
import { getVenueBySlug, venues, type VenueSlug } from "@/data/venues";
import { trackCavoEvent } from "@/lib/analytics";
import {
  buildVenueBookingWhatsAppUrl,
  submitBookingRequest,
  type SubmissionResult,
} from "@/lib/integrations/concierge";
import { localePath, type Locale } from "@/lib/i18n";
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

  const labelTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.2em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";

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

  const activeSeatingLabel =
    activeVenue.seatingOptions.find((o) => o.id === seatingPreference)?.label[
      locale
    ] ?? "";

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
        whatsappUrl: buildVenueBookingWhatsAppUrl(
          parsed.data,
          fallbackRef,
          locale
        ),
        conciergePhone: activeVenue.phoneDisplay,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="cavo-wave-light mx-auto max-w-2xl border border-[#6B4E34]/30 bg-[#EFE9DE] p-8 text-center shadow-[0_28px_70px_-38px_rgba(21,25,32,0.24)] sm:p-12">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#6B4E34] text-[#F5F1E8]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p
          dir="ltr"
          className="font-mono text-xs font-bold tracking-[0.24em] text-[#6B4E34]"
        >
          {result.referenceId}
        </p>
        <h2 className="font-display mt-2 text-4xl font-normal italic text-[#151920]">
          {isAr ? "طلبك جاهز للإرسال." : "Your Request Is Ready."}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5A616D]">
          {isAr
            ? `اضغط الزر بالأسفل لفتح واتساب مكتب استقبال ${activeVenue.name.ar} وتأكيد طاولتك مباشرة.`
            : `Tap below to send your brief directly to the ${activeVenue.name.en} WhatsApp desk for confirmation.`}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`cavo-btn-bronze inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-[11px] font-bold ${btnTrack}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>{isAr ? "إرسال عبر واتساب" : "Send on WhatsApp"}</span>
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className={`cavo-btn-ink-outline inline-flex h-12 items-center justify-center rounded-full px-6 text-[11px] font-bold ${btnTrack}`}
          >
            {isAr ? "تعديل الطلب" : "Edit Details"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {/* LEFT 7 COLS: ARCHITECTURAL SUNLIT RESERVATION FORM */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 border border-[#151920]/12 bg-[#EFE9DE] p-6 sm:p-8 lg:col-span-7"
      >
        {/* 01 · Venue Selection */}
        <div>
          <label
            className={`mb-2.5 block text-[11px] font-bold text-[#6B4E34] ${labelTrack}`}
          >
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
                  className={`border p-3 text-start transition-all ${
                    active
                      ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8] shadow-[0_12px_28px_-18px_rgba(107,78,52,0.65)]"
                      : "border-[#151920]/14 bg-[#F5F1E8] text-[#151920]/85 hover:border-[#6B4E34]/50"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-semibold ${
                      active ? "text-[#F5F1E8]/80" : "text-[#6B4E34]"
                    }`}
                  >
                    {v.number}
                  </span>
                  <span className="mt-1 block text-xs font-bold leading-snug">
                    {v.name[locale]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 02 · Date & Guests */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#151920]/10 pt-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-date"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "التاريخ" : "Date"}
            </label>
            <input
              id="book-date"
              type="date"
              min={getTodayCairoDateString()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] outline-none transition focus:border-[#6B4E34]"
            />
            {errors.date && (
              <p className="mt-1 text-xs text-rose-700">{errors.date}</p>
            )}
          </div>

          <div>
            <span
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "عدد الضيوف" : "Guests"}
            </span>
            <div className="flex h-11 items-center justify-between border border-[#151920]/16 bg-[#F5F1E8] px-3">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label={isAr ? "تقليل الضيوف" : "Decrease guests"}
                className="flex h-8 w-8 items-center justify-center text-[#5A616D] transition hover:text-[#6B4E34]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="font-mono text-sm font-bold tabular-nums text-[#151920]">
                {guests} {isAr ? "أفراد" : guests === 1 ? "Guest" : "Guests"}
              </span>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(40, g + 1))}
                aria-label={isAr ? "زيادة الضيوف" : "Increase guests"}
                className="flex h-8 w-8 items-center justify-center text-[#5A616D] transition hover:text-[#6B4E34]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            {errors.guests && (
              <p className="mt-1 text-xs text-rose-700">{errors.guests}</p>
            )}
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span
              className={`text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "الوقت المفضل" : "Preferred Hour"}
            </span>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              aria-label={isAr ? "وقت مخصص" : "Custom time"}
              className="h-8 rounded-full border border-[#151920]/16 bg-[#F5F1E8] px-3 font-mono text-xs font-semibold text-[#6B4E34] outline-none focus:border-[#6B4E34]"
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
                  dir="ltr"
                  className={`rounded-full border py-2 font-mono text-xs font-semibold tabular-nums transition ${
                    active
                      ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                      : "border-[#151920]/16 bg-[#F5F1E8] text-[#151920]/80 hover:border-[#6B4E34]/50"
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
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "تفضيل الجلسة" : "Seating Preference"}
            </label>
            <div className="relative">
              <select
                id="book-seating"
                value={seatingPreference}
                onChange={(e) => setSeatingPreference(e.target.value)}
                style={{
                  appearance: "none",
                  WebkitAppearance: "none",
                  MozAppearance: "none",
                  paddingInlineEnd: "2.5rem",
                }}
                className="cavo-select h-11 w-full appearance-none truncate border border-[#151920]/16 bg-[#F5F1E8] ps-3.5 pe-10 text-sm text-[#151920] outline-none transition focus:border-[#6B4E34]"
              >
                {activeVenue.seatingOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label[locale]}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-[#6B4E34]" />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="book-occasion"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "المناسبة (اختياري)" : "Occasion (Optional)"}
            </label>
            <div className="relative">
              <select
                id="book-occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                style={{
                  appearance: "none",
                  WebkitAppearance: "none",
                  MozAppearance: "none",
                  paddingInlineEnd: "2.5rem",
                }}
                className="cavo-select h-11 w-full appearance-none truncate border border-[#151920]/16 bg-[#F5F1E8] ps-3.5 pe-10 text-sm text-[#151920] outline-none transition focus:border-[#6B4E34]"
              >
                {OCCASIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o[locale]}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-[#6B4E34]" />
            </div>
          </div>
        </div>

        {/* Guest Contact Details */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#151920]/10 pt-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-name"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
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
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="book-phone"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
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
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-email"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "البريد الإلكتروني (اختياري)" : "Email (Optional)"}
            </label>
            <input
              id="book-email"
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
          </div>

          <div>
            <label
              htmlFor="book-notes"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "ملاحظات خاصة (اختياري)" : "Special Notes (Optional)"}
            </label>
            <input
              id="book-notes"
              type="text"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder={isAr ? "طاولة على النيل، تورتة..." : "Window table, cake, etc."}
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`cavo-btn-bronze flex h-12 w-full items-center justify-center gap-2 rounded-full text-[11px] font-bold disabled:opacity-60 ${btnTrack}`}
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

      {/* RIGHT 5 COLS: STICKY MUSEUM-FRAMED VENUE & LIVE RESERVATION PASS */}
      <aside className="lg:sticky lg:top-24 lg:col-span-5">
        <div className="border border-[#151920]/12 bg-[#EFE9DE] p-4 shadow-[0_28px_70px_-36px_rgba(21,25,32,0.22)] sm:p-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DDD5C7]">
            <Image
              key={activeVenue.slug}
              src={activeVenue.cardImage}
              alt={activeVenue.name[locale]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="cavo-dish-reveal object-cover object-center"
            />
            <span
              className={`absolute top-3 start-3 bg-[#F5F1E8]/94 px-2.5 py-1 text-[10px] font-bold text-[#6B4E34] ${labelTrack}`}
            >
              {activeVenue.number} · {activeVenue.role[locale]}
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-3xl font-normal italic text-[#151920]">
                  {activeVenue.name[locale]}
                </h2>
                <Link
                  href={localePath(locale, `experiences/${activeVenue.slug}`)}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#6B4E34] transition hover:text-[#151920]"
                >
                  <span>{isAr ? "استكشف" : "Explore"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                </Link>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A616D]">
                {activeVenue.shortDesc[locale]}
              </p>
            </div>

            {/* Live Booking Pass Summary */}
            <div className="grid grid-cols-3 gap-2 border-y border-[#151920]/10 py-3.5 text-xs">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#5A616D]">
                  <Calendar className="h-3 w-3 text-[#6B4E34]" />
                  {isAr ? "التاريخ" : "Date"}
                </span>
                <p dir="ltr" className="mt-1 font-mono text-[11px] font-bold text-[#151920]">
                  {date}
                </p>
              </div>
              <div className="border-s border-[#151920]/10 ps-3">
                <span className="inline-flex items-center gap-1 text-[10px] text-[#5A616D]">
                  <Clock className="h-3 w-3 text-[#6B4E34]" />
                  {isAr ? "الساعة" : "Hour"}
                </span>
                <p dir="ltr" className="mt-1 font-mono text-[11px] font-bold text-[#151920]">
                  {time}
                </p>
              </div>
              <div className="border-s border-[#151920]/10 ps-3">
                <span className="inline-flex items-center gap-1 text-[10px] text-[#5A616D]">
                  <Users className="h-3 w-3 text-[#6B4E34]" />
                  {isAr ? "الضيوف" : "Party"}
                </span>
                <p className="mt-1 font-mono text-[11px] font-bold tabular-nums text-[#151920]">
                  {guests} {isAr ? "أفراد" : "guests"}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              {activeSeatingLabel && (
                <div className="flex justify-between gap-3 text-[#5A616D]">
                  <span>{isAr ? "الجلسة المختارة" : "Selected Zone"}</span>
                  <span className="text-end font-semibold text-[#151920]">
                    {activeSeatingLabel}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-3 text-[#5A616D]">
                <span>{isAr ? "المواعيد" : "Hours"}</span>
                <span className="text-end font-medium text-[#151920]">
                  {activeVenue.hours[locale]}
                </span>
              </div>
              <div className="flex justify-between gap-3 border-t border-[#151920]/10 pt-2.5 text-[#5A616D]">
                <span>{isAr ? "الاستقبال المباشر" : "Direct Desk"}</span>
                <a
                  href={`tel:${activeVenue.phoneDisplay.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1 font-mono font-semibold text-[#6B4E34] transition hover:text-[#151920]"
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
