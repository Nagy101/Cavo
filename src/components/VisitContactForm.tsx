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

    window.open(buildWhatsAppUrl(desk.whatsappDigits, text), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-white/10 bg-[#15100c] p-6 sm:p-8"
    >
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#dfbe8d]">
          {isAr ? "رسالة سريعة" : "DIRECT MESSAGE"}
        </p>
        <h2 className="font-display mt-1 text-3xl italic text-white">
          {isAr ? "تواصل مع الاستقبال." : "Write to Our Hosts."}
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {siteConfig.contactLines.map((line) => {
          const active = deskId === line.id;
          return (
            <button
              key={line.id}
              type="button"
              onClick={() => setDeskId(line.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                  : "border-white/14 bg-white/[0.03] text-white/75 hover:border-white/30"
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
        className="h-11 w-full rounded-xl border border-white/14 bg-black/35 px-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
      />

      <textarea
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={isAr ? "كيف يمكننا مساعدتك؟" : "How can our hosts help you?"}
        className="w-full rounded-xl border border-white/14 bg-black/35 p-3.5 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#dfbe8d]"
      />

      <button
        type="submit"
        className="cavo-btn-primary flex h-12 w-full items-center justify-center gap-2 rounded-full text-xs font-extrabold uppercase tracking-[0.18em]"
      >
        <MessageCircle className="h-4 w-4" />
        <span>{isAr ? "فتح واتساب الاستقبال" : "Send on WhatsApp"}</span>
      </button>
    </form>
  );
}
