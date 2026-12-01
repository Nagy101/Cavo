"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/copy";
import type { Locale } from "@/lib/i18n";

export function FaqAccordion({ locale }: { locale: Locale }) {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#15100c] px-6">
      {faqItems.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 text-start"
            >
              <span className="font-display text-xl italic text-white sm:text-2xl">
                {item.question[locale]}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#dfbe8d] transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {item.answer[locale]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
