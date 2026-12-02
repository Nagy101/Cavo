"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import type { Locale } from "@/lib/i18n";

export function VisitContactForm({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [deskId, setDeskId] = useState<"main" | "yacht" | "elite">("main");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const labelTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.22em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";

  const desk =
    siteConfig.contactLines.find((l) => l.id === deskId) ??
    siteConfig.contactLines[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = isAr
      ? [
          `مرحباً فريق كافو (${desk.label.ar})`,
          name.trim() ? `الاسم: ${name.trim()}` : "",
          message.trim() || "أرغب في الاستفسار عن زيارة كافو آيلاند.",
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello CAVO (${desk.label.en})`,
          name.trim() ? `Name: ${name.trim()}` : "",
          message.trim() || "I would like to inquire about visiting CAVO Island.",
        ]
          .filter(Boolean)
          .join("\n");

    window.open(
      buildWhatsAppUrl(desk.whatsappDigits, text),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 border border-[#151920]/12 bg-[#EFE9DE] p-6 sm:p-8"
    >
      <div>
        <p className={`text-[10.5px] font-bold text-[#6B4E34] ${labelTrack}`}>
          {isAr ? "رسالة سريعة" : "DIRECT MESSAGE"}
        </p>
        <h2 className="font-display mt-1 text-3xl font-normal italic text-[#151920]">
          {isAr ? "تواصل مع الاستقبال." : "Write to Our Hosts."}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5A616D]">
          {isAr
            ? "اختر مكتب الاستقبال المناسب وسنفتح لك محادثة واتساب مباشرة برسالتك."
            : "Choose the right host desk and launch a direct WhatsApp message in one click."}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {siteConfig.contactLines.map((line) => {
          const active = deskId === line.id;
          return (
            <button
              key={line.id}
              type="button"
              onClick={() => setDeskId(line.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                  : "border-[#151920]/16 bg-[#F5F1E8] text-[#151920]/80 hover:border-[#6B4E34]/50"
              }`}
            >
              {line.label[locale]}
            </button>
          );
        })}
      </div>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={isAr ? "اسمك" : "Your name"}
        className="h-11 w-full border border-[#151920]/16 bg-[#F5F1E8] px-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
      />

      <textarea
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={
          isAr ? "كيف يمكننا مساعدتك؟" : "How can our hosts help you?"
        }
        className="w-full border border-[#151920]/16 bg-[#F5F1E8] p-3.5 text-sm text-[#151920] placeholder:text-[#5A616D]/60 outline-none transition focus:border-[#6B4E34]"
      />

      <button
        type="submit"
        className={`cavo-btn-bronze flex h-12 w-full items-center justify-center gap-2 rounded-full text-[11px] font-bold ${btnTrack}`}
      >
        <MessageCircle className="h-4 w-4" />
        <span>{isAr ? "فتح واتساب الاستقبال" : "Send on WhatsApp"}</span>
      </button>
    </form>
  );
}
