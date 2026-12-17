"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

interface CairoMood {
  isOpen: boolean;
  clock: string;
  period: string;
  mood: Record<Locale, string>;
}

function getCairoNileStatus(locale: Locale): CairoMood {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";

  // CAVO Island operates daily 08:00 AM -> 04:00 AM Cairo time (closed 04:00 -> 07:59)
  const isOpen = hour >= 8 || hour < 4;

  let mood: Record<Locale, string>;
  if (!isOpen) {
    mood = { en: "Opens at 8:00 AM", ar: "بنفتح الساعة 8 الصبح" };
  } else if (hour >= 8 && hour < 13) {
    mood = { en: "Open Now · Morning on the Nile", ar: "فاتحين دلوقتي · فطار الصبح" };
  } else if (hour >= 13 && hour < 17) {
    mood = { en: "Open Now · Lunch by the Water", ar: "فاتحين دلوقتي · وقت الغداء" };
  } else if (hour >= 17 && hour < 20) {
    mood = { en: "Open Now · Sunset in Zamalek", ar: "فاتحين دلوقتي · وقت الغروب" };
  } else {
    mood = { en: "Open Now · Until 4:00 AM", ar: "فاتحين دلوقتي · لحد 4 الفجر" };
  }

  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const suffix =
    locale === "ar" ? (hour >= 12 ? "م" : "ص") : hour >= 12 ? "PM" : "AM";

  return {
    isOpen,
    clock: `${String(displayHour).padStart(2, "0")}:${minute}`,
    period: suffix,
    mood,
  };
}

export function CairoLiveStatus({
  locale,
  tone = "dark",
}: {
  locale: Locale;
  tone?: "dark" | "light";
}) {
  const [status, setStatus] = useState<CairoMood | null>(null);

  useEffect(() => {
    const sync = () => setStatus(getCairoNileStatus(locale));
    sync();
    const id = window.setInterval(sync, 60_000);
    return () => window.clearInterval(id);
  }, [locale]);

  if (!status) {
    return (
      <span
        className={`inline-flex items-center gap-2 text-[11px] font-medium ${
          tone === "dark" ? "text-[#F5F1E8]/75" : "text-[#5A616D]"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#C7A480]" />
        <span>{locale === "ar" ? "الزمالك · يومياً 08:00 – 04:00" : "Zamalek · Daily 08:00 – 04:00"}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-medium ${
        tone === "dark" ? "text-[#F5F1E8]/85" : "text-[#151920]/80"
      }`}
    >
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.isOpen ? "bg-emerald-400" : "bg-[#C7A480]"
          }`}
        />
      </span>
      <span>{status.mood[locale]}</span>
      <span aria-hidden="true" className="opacity-45">
        ·
      </span>
      <span
        className={`inline-flex items-center gap-1 font-mono text-[10.5px] tabular-nums tracking-normal ${
          tone === "dark" ? "text-[#C7A480]" : "text-[#6B4E34]"
        }`}
      >
        <span dir="ltr" style={{ letterSpacing: "0.02em" }}>
          {status.clock}
        </span>
        <span>{status.period}</span>
      </span>
    </span>
  );
}
