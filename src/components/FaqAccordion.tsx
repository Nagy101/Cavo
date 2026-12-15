"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { faqItems } from "@/data/copy";
import type { Locale } from "@/lib/i18n";

export function FaqAccordion({ locale }: { locale: Locale }) {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#151920]/12 border border-[#151920]/12 bg-[#EFE9DE]/80 px-5 sm:px-7">
      {faqItems.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full items-center justify-between gap-4 text-start"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-semibold tabular-nums text-[#6B4E34]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-display text-xl font-normal italic leading-snug transition-colors sm:text-2xl ${
                    isOpen
                      ? "text-[#6B4E34]"
                      : "text-[#151920] group-hover:text-[#6B4E34]"
                  }`}
                >
                  {item.question[locale]}
                </span>
              </div>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                    : "border-[#151920]/18 text-[#151920] group-hover:border-[#6B4E34] group-hover:text-[#6B4E34]"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ease-out ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 ps-7 text-sm leading-relaxed text-[#5A616D]">
                    {item.answer[locale]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
