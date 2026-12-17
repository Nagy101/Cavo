"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { menuItems } from "@/data/menu";
import { siteConfig } from "@/data/site";
import { localePath, type Locale } from "@/lib/i18n";

const TABS = [
  { id: "featured", label: { en: "Most Ordered", ar: "الأكثر طلباً" } },
  { id: "morning", label: { en: "Breakfast", ar: "الفطار" } },
  { id: "grills-mains", label: { en: "Grills & Tajins", ar: "المشويات والطواجن" } },
  { id: "drinks-sweets", label: { en: "Drinks & Sweets", ar: "المشروبات والحلويات" } },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function HomeMenuShowcase({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [tab, setTab] = useState<TabId>("featured");

  const dishes = (() => {
    switch (tab) {
      case "featured":
        return menuItems.filter((i) => i.featured).slice(0, 4);
      case "morning":
        return menuItems.filter((i) => i.category === "breakfast").slice(0, 4);
      case "grills-mains":
        return menuItems
          .filter((i) => i.category === "grills" || i.category === "tajins-mains")
          .slice(0, 4);
      case "drinks-sweets":
        return menuItems
          .filter((i) => i.category === "desserts" || i.category === "drinks")
          .slice(0, 4);
    }
  })();

  return (
    <div>
      {/* Minimal Filter Row */}
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                    : "border-white/12 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {t.label[locale]}
              </button>
            );
          })}
        </div>

        <Link
          href={localePath(locale, "menu")}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#dfbe8d] transition hover:text-white"
        >
          <span>{isAr ? "تصفح المنيو الكامل (378+ صنف)" : "Full Menu & Bill Tray (378+ Items)"}</span>
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
        </Link>
      </div>

      {/* Spacious 4-Column Dark Culinary Cards */}
      <div
        key={tab}
        className="cavo-content-in grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {dishes.map((dish) => (
          <Link
            key={dish.id}
            href={localePath(locale, "menu")}
            className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#15100c] transition-all duration-400 hover:-translate-y-1 hover:border-[#dfbe8d]/40"
          >
            <div className="relative aspect-[4/3.2] w-full overflow-hidden bg-[#1d1611]">
              <Image
                src={dish.image}
                alt={dish.name[locale]}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15100c]/75 via-transparent to-transparent" />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold italic leading-snug text-white transition-colors group-hover:text-[#dfbe8d]">
                    {dish.name[locale]}
                  </h3>
                  <span className="shrink-0 font-mono text-xs font-bold text-[#dfbe8d]">
                    {dish.priceEgp} {isAr ? "ج.م" : "EGP"}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/58">
                  {dish.description[locale]}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-6 text-xs text-white/40">{siteConfig.taxNotice[locale]}</p>
    </div>
  );
}
