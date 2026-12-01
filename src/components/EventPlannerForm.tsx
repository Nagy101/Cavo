"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { venues } from "@/data/venues";
import { trackCavoEvent } from "@/lib/analytics";
import {
  buildEventInquiryWhatsAppUrl,
  submitEventInquiry,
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
  const [preferredVenue, setPreferredVenue] = useState("private-yacht");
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
    trackCavoEvent("private_event_inquiry", { venue: preferredVenue, guests: guestsCount });

    try {
      const res = await submitEventInquiry(parsed.data, locale);
      setResult(res);
    } catch {
      const ref = `CAVO-EVT-${Date.now().toString().slice(-5)}`;
      setResult({
        ok: true,
        referenceId: ref,
        status: "request_prepared",
        confirmationRequired: true,
        whatsappUrl: buildEventInquiryWhatsAppUrl(parsed.data, ref, locale),
        conciergePhone: "+20 128 666 6482",
      });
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
        <p className="font-mono text-xs tracking-[0.26em] text-[#dfbe8d]">
          {result.referenceId}
        </p>
        <h2 className="font-display mt-2 text-4xl italic text-white">
          {isAr ? "تفاصيل مناسبتك جاهزة." : "Your Charter Brief Is Ready."}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/65">
          {isAr
            ? "أرسل الملخص مباشرة لفريق يخوت كافو والمناسبات على واتساب لتأكيد التوافر والتكلفة."
            : "Send your structured brief straight to the Yachts by Cavo events desk on WhatsApp."}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cavo-btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-xs font-extrabold uppercase tracking-[0.18em]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{isAr ? "إرسال عبر واتساب" : "Send Brief on WhatsApp"}</span>
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="cavo-btn-ghost inline-flex h-12 items-center justify-center rounded-full px-6 text-xs font-bold"
          >
            {isAr ? "تعديل البيانات" : "Edit Brief"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-white/10 bg-[#15100c] p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#dfbe8d]">
            {isAr ? "نوع المناسبة" : "Occasion Type"}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {EVENT_TYPES.map((ev) => {
              const active = eventType === ev.value;
              return (
                <button
                  key={ev.value}
                  type="button"
                  onClick={() => setEventType(ev.value)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                      : "border-white/12 bg-white/[0.03] text-white/75 hover:border-white/25"
                  }`}
                >
                  {ev[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#dfbe8d]">
            {isAr ? "المكان المفضل" : "Preferred Setting"}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {venues.map((v) => {
              const active = preferredVenue === v.slug;
              return (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => setPreferredVenue(v.slug)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                      : "border-white/12 bg-white/[0.03] text-white/75 hover:border-white/25"
                  }`}
                >
                  {v.name[locale]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ev-date" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
            {isAr ? "التاريخ" : "Date"}
          </label>
          <input
            id="ev-date"
            type="date"
            min={getTodayCairoDateString()}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
          />
          {errors.preferredDate && <p className="mt-1 text-xs text-rose-400">{errors.preferredDate}</p>}
        </div>

        <div>
          <label htmlFor="ev-time" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
            {isAr ? "الوقت المفضل" : "Preferred Time"}
          </label>
          <input
            id="ev-time"
            type="time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
          />
        </div>

        <div>
          <label htmlFor="ev-guests" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
            {isAr ? "عدد الضيوف التقريبي" : "Estimated Guests"}
          </label>
          <input
            id="ev-guests"
            type="number"
            min={2}
            max={250}
            value={guestsCount}
            onChange={(e) => setGuestsCount(Number(e.target.value) || 2)}
            className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
          />
          {errors.guestsCount && <p className="mt-1 text-xs text-rose-400">{errors.guestsCount}</p>}
        </div>
      </div>

      <div>
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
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
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                    : "border-white/14 bg-white/[0.03] text-white/75 hover:border-white/30"
                }`}
              >
                {s[locale]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
        <div>
          <label htmlFor="ev-name" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
            {isAr ? "الاسم *" : "Full Name *"}
          </label>
          <input
            id="ev-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
          />
          {errors.fullName && <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="ev-phone" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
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
            className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="ev-email" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
            {isAr ? "البريد الإلكتروني *" : "Email *"}
          </label>
          <input
            id="ev-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white outline-none focus:border-[#dfbe8d]"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="ev-notes" className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">
          {isAr ? "تفاصيل إضافية (اختياري)" : "Additional Vision or Notes (Optional)"}
        </label>
        <textarea
          id="ev-notes"
          rows={3}
          value={additionalRequirements}
          onChange={(e) => setAdditionalRequirements(e.target.value)}
          placeholder={isAr ? "احكيلنا عن فكرتك..." : "Sunset sailing duration, favorite dishes, decor mood..."}
          className="w-full rounded-xl border border-white/14 bg-black/35 p-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
        />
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
              ? "جاري التجهيز..."
              : "Preparing Brief..."
            : isAr
              ? "إرسال طلب المناسبة عبر واتساب"
              : "Send Event Inquiry via WhatsApp"}
        </span>
      </button>
    </form>
  );
}
