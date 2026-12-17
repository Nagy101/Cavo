"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Check,
  CheckCircle2,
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
  getEventDeskWhatsAppTarget,
  prepareEventInquirySubmission,
  type SubmissionResult,
} from "@/lib/integrations/concierge";
import type { Locale } from "@/lib/i18n";
import { getTodayCairoDateString } from "@/lib/validations/booking";
import { getEventInquirySchema } from "@/lib/validations/events";

const EVENT_TYPES = [
  { value: "Birthday Celebration", en: "Birthday Celebration", ar: "عيد ميلاد" },
  { value: "Proposal / Anniversary", en: "Proposal / Anniversary", ar: "خطوبة أو عيد زواج" },
  { value: "Corporate / VIP Hosting", en: "Corporate / VIP Hosting", ar: "عشاء شركات وكبار الشخصيات" },
  { value: "Private Family Feast", en: "Private Family Feast", ar: "عزومة عائلية خاصة" },
];

const SETUPS = [
  { value: "Floral & Table Styling", en: "Floral & Table Styling", ar: "ديكور وزهور" },
  { value: "Curated Dining Spread", en: "Curated Dining Spread", ar: "سفرة طعام مخصصة" },
  { value: "Music / Acoustic Setup", en: "Music / Acoustic Setup", ar: "موسيقى وصوتيات" },
  { value: "Celebration Cake", en: "Celebration Cake", ar: "تورتة احتفال" },
];

export function EventPlannerForm({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [eventType, setEventType] = useState("Birthday Celebration");
  const [preferredVenue, setPreferredVenue] = useState<VenueSlug>("private-yacht");
  const [preferredDate, setPreferredDate] = useState(() => getTodayCairoDateString());
  const [preferredTime, setPreferredTime] = useState("18:00");
  const [guestsCount, setGuestsCount] = useState(16);
  const [setupPreferences, setSetupPreferences] = useState<string[]>([
    "Curated Dining Spread",
  ]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const labelTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.2em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";

  const selectedVenue = getVenueBySlug(preferredVenue) ?? venues[2];
  const selectedDesk = getEventDeskWhatsAppTarget(preferredVenue);
  const selectedEventLabel =
    EVENT_TYPES.find((e) => e.value === eventType)?.[locale] ?? eventType;

  const toggleSetup = (val: string) => {
    setSetupPreferences((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      eventType,
      preferredVenue,
      preferredDate,
      preferredTime,
      guestsCount,
      budgetRange: "",
      setupPreferences,
      additionalRequirements: additionalRequirements.trim(),
    };

    const parsed = getEventInquirySchema(locale).safeParse(payload);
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
    trackCavoEvent("private_event_inquiry", {
      venue: preferredVenue,
      guests: guestsCount,
    });

    const prepared = prepareEventInquirySubmission(parsed.data, locale);
    setResult(prepared);
    setSubmitting(false);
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
        <h3 className="font-display mt-2 text-4xl font-normal italic text-[#151920]">
          {isAr ? "تفاصيل مناسبتك جاهزة." : "Your Event Brief Is Ready."}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5A616D]">
          {isAr
            ? `أرسل الملخص مباشرة لفريق استقبال ${selectedVenue.name.ar} على واتساب لتأكيد التوافر والتكلفة والتفاصيل.`
            : `Send your structured brief straight to the ${selectedVenue.name.en} concierge desk on WhatsApp to confirm availability and details.`}
        </p>
        <p className="mt-2 text-xs text-[#5A616D]">
          <a
            href={`tel:${result.conciergePhone.replace(/\s+/g, "")}`}
            dir="ltr"
            className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#6B4E34] transition hover:text-[#151920]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{result.conciergePhone}</span>
          </a>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`cavo-btn-bronze inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-[11px] font-bold ${btnTrack}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>{isAr ? "إرسال عبر واتساب" : "Send Brief on WhatsApp"}</span>
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className={`cavo-btn-ink-outline inline-flex h-12 items-center justify-center rounded-full px-6 text-[11px] font-bold ${btnTrack}`}
          >
            {isAr ? "تعديل البيانات" : "Edit Brief"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* LEFT 8 COLS: STRUCTURED ARCHITECTURAL PLANNER FORM */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-7 border border-[#151920]/12 bg-[#EFE9DE] p-6 sm:p-8 lg:col-span-8"
      >
        {/* 01 · Occasion & Setting */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label
              className={`mb-2.5 block text-[11px] font-bold text-[#6B4E34] ${labelTrack}`}
            >
              {isAr ? "01 · نوع المناسبة" : "01 · Occasion Type"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {EVENT_TYPES.map((ev) => {
                const active = eventType === ev.value;
                return (
                  <button
                    key={ev.value}
                    type="button"
                    onClick={() => setEventType(ev.value)}
                    className={`border px-3 py-2.5 text-start text-xs font-semibold transition-all ${
                      active
                        ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                        : "border-[#151920]/14 bg-[#F5F1E8] text-[#151920]/85 hover:border-[#6B4E34]/50"
                    }`}
                  >
                    {ev[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              className={`mb-2.5 block text-[11px] font-bold text-[#6B4E34] ${labelTrack}`}
            >
              {isAr ? "02 · المكان المفضل" : "02 · Preferred Setting"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {venues.map((v) => {
                const active = preferredVenue === v.slug;
                return (
                  <button
                    key={v.slug}
                    type="button"
                    onClick={() => setPreferredVenue(v.slug)}
                    className={`border px-3 py-2.5 text-start text-xs font-semibold transition-all ${
                      active
                        ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                        : "border-[#151920]/14 bg-[#F5F1E8] text-[#151920]/85 hover:border-[#6B4E34]/50"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[9.5px] ${
                        active ? "text-[#F5F1E8]/80" : "text-[#6B4E34]"
                      }`}
                    >
                      {v.number}
                    </span>
                    <span className="mt-0.5 block truncate">{v.name[locale]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 03 · Date, Time, Guests */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#151920]/10 pt-6 sm:grid-cols-3">
          <div>
            <label
              htmlFor="ev-date"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "التاريخ" : "Date"}
            </label>
            <input
              id="ev-date"
              type="date"
              min={getTodayCairoDateString()}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] outline-none transition focus:border-[#6B4E34]"
            />
            {errors.preferredDate && (
              <p className="mt-1 text-xs text-rose-700">{errors.preferredDate}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="ev-time"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "الوقت المفضل" : "Preferred Hour"}
            </label>
            <input
              id="ev-time"
              type="time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] outline-none transition focus:border-[#6B4E34]"
            />
          </div>

          <div>
            <label
              htmlFor="ev-guests"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "عدد الضيوف التقريبي" : "Estimated Guests"}
            </label>
            <div className="flex h-11 items-center justify-between border border-[#151920]/16 bg-[#F5F1E8] px-2">
              <button
                type="button"
                onClick={() => setGuestsCount((n) => Math.max(2, n - 2))}
                aria-label={isAr ? "تقليل الضيوف" : "Fewer guests"}
                className="flex h-8 w-8 items-center justify-center text-[#5A616D] transition hover:text-[#6B4E34]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <input
                id="ev-guests"
                type="number"
                min={2}
                max={250}
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value) || 2)}
                className="w-16 bg-transparent text-center font-mono text-sm font-bold tabular-nums text-[#151920] outline-none"
              />
              <button
                type="button"
                onClick={() => setGuestsCount((n) => Math.min(250, n + 2))}
                aria-label={isAr ? "زيادة الضيوف" : "More guests"}
                className="flex h-8 w-8 items-center justify-center text-[#5A616D] transition hover:text-[#6B4E34]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            {errors.guestsCount && (
              <p className="mt-1 text-xs text-rose-700">{errors.guestsCount}</p>
            )}
          </div>
        </div>

        {/* Curated Additions */}
        <div>
          <span
            className={`mb-2.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
          >
            {isAr ? "التجهيزات المطلوبة" : "Curated Additions"}
          </span>
          <div className="flex flex-wrap gap-2">
            {SETUPS.map((s) => {
              const active = setupPreferences.includes(s.value);
              return (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => toggleSetup(s.value)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                      : "border-[#151920]/16 bg-[#F5F1E8] text-[#151920]/80 hover:border-[#6B4E34]/50"
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                  <span>{s[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#151920]/10 pt-6 sm:grid-cols-3">
          <div>
            <label
              htmlFor="ev-name"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "الاسم *" : "Full Name *"}
            </label>
            <input
              id="ev-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={isAr ? "الاسم الكامل" : "Your full name"}
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="ev-phone"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "الموبايل *" : "Phone / WhatsApp *"}
            </label>
            <input
              id="ev-phone"
              type="tel"
              dir="ltr"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+20 128 000 0000"
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="ev-email"
              className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
            >
              {isAr ? "البريد الإلكتروني *" : "Email *"}
            </label>
            <input
              id="ev-email"
              type="email"
              dir="ltr"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="ev-notes"
            className={`mb-1.5 block text-[11px] font-bold text-[#5A616D] ${labelTrack}`}
          >
            {isAr ? "تفاصيل إضافية (اختياري)" : "Additional Vision or Notes (Optional)"}
          </label>
          <textarea
            id="ev-notes"
            rows={3}
            value={additionalRequirements}
            onChange={(e) => setAdditionalRequirements(e.target.value)}
            placeholder={
              isAr
                ? "احكيلنا عن فكرتك، مدة الإبحار أو الديكور المفضل..."
                : "Sunset sailing duration, favorite dishes, floral color palette..."
            }
            className="w-full border border-[#151920]/16 bg-[#F5F1E8] p-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
          />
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
                : "Preparing Brief..."
              : isAr
                ? "إرسال طلب المناسبة عبر واتساب"
                : "Send Event Inquiry via WhatsApp"}
          </span>
        </button>
      </form>

      {/* RIGHT 4 COLS: STICKY LIVE CHARTER DOSSIER PREVIEW */}
      <aside className="lg:sticky lg:top-24 lg:col-span-4">
        <div className="border border-[#151920]/12 bg-[#EFE9DE] p-4 shadow-[0_24px_60px_-34px_rgba(21,25,32,0.2)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DDD5C7]">
            <Image
              key={selectedVenue.slug}
              src={selectedVenue.cardImage}
              alt={selectedVenue.name[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="cavo-dish-reveal object-cover object-center"
            />
            <span
              className={`absolute top-2.5 start-2.5 bg-[#F5F1E8]/94 px-2.5 py-0.5 text-[10px] font-bold text-[#6B4E34] ${labelTrack}`}
            >
              {selectedVenue.number} · {selectedVenue.name[locale]}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <p className={`text-[10px] font-bold text-[#6B4E34] ${labelTrack}`}>
                {isAr ? "ملخص المناسبة المباشر" : "LIVE EVENT SUMMARY"}
              </p>
              <h3 className="font-display mt-1 text-2xl font-normal italic text-[#151920]">
                {selectedEventLabel}
              </h3>
            </div>

            <div className="space-y-2.5 border-y border-[#151920]/10 py-3.5 text-xs">
              <div className="flex items-center justify-between text-[#5A616D]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#6B4E34]" />
                  {isAr ? "التاريخ" : "Date"}
                </span>
                <span dir="ltr" className="font-mono font-semibold text-[#151920]">
                  {preferredDate}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#5A616D]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#6B4E34]" />
                  {isAr ? "الوقت" : "Hour"}
                </span>
                <span dir="ltr" className="font-mono font-semibold text-[#151920]">
                  {preferredTime}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#5A616D]">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#6B4E34]" />
                  {isAr ? "عدد الضيوف" : "Guests"}
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#151920]">
                  {guestsCount} {isAr ? "ضيف" : "guests"}
                </span>
              </div>
            </div>

            {setupPreferences.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {setupPreferences.map((val) => {
                  const found = SETUPS.find((s) => s.value === val);
                  return (
                    <span
                      key={val}
                      className="border border-[#151920]/12 bg-[#F5F1E8] px-2.5 py-0.5 text-[10.5px] font-medium text-[#151920]/85"
                    >
                      {found ? found[locale] : val}
                    </span>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#151920]/10 pt-3 text-xs">
              <span className="text-[#5A616D]">
                {isAr
                  ? `استقبال ${selectedVenue.name.ar}`
                  : `${selectedVenue.name.en} Desk`}
              </span>
              <a
                href={`tel:${selectedDesk.phoneDisplay.replace(/\s+/g, "")}`}
                dir="ltr"
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#6B4E34] hover:text-[#151920]"
              >
                <Phone className="h-3 w-3" />
                {selectedDesk.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
