"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  LayoutList,
  MessageCircle,
  Minus,
  Plus,
  Receipt,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { openCavoReserve } from "@/components/ReservationOverlay";
import {
  dietaryLabels,
  menuCategories,
  menuItems,
  type DietaryTag,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { calculateMenuBillEstimate } from "@/lib/integrations/concierge";
import type { Locale } from "@/lib/i18n";

type ActiveTab = "signature" | "all" | MenuCategoryId;
type NileMomentId = "morning" | "afternoon" | "night";
type ViewMode = "editorial" | "gallery";

interface NileMoment {
  id: NileMomentId;
  num: string;
  hours: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  image: string;
  categories: MenuCategoryId[];
  preferredDishIds?: string[];
}

const NILE_MOMENTS: NileMoment[] = [
  {
    id: "morning",
    num: "01",
    hours: { en: "8 AM – 1 PM", ar: "8 ص – 1 م" },
    title: { en: "Morning by the Nile", ar: "فطار النيل الصباحي" },
    subtitle: {
      en: "Feteer, croissants & Nile coffee",
      ar: "فطير، كرواسون وقهوة النيل",
    },
    image: "/media/real/nile-breakfast-hd.jpg",
    categories: ["breakfast", "drinks"],
    preferredDishIds: [
      "english-breakfast",
      "smoked-salmon-croissant",
      "cold-cut-croissant",
      "feteer-meshaltet",
      "foul-oil-lemon",
      "falafel-sesame",
      "iced-orange-americano",
      "matcha-tea",
      "fresh-mango",
    ],
  },
  {
    id: "afternoon",
    num: "02",
    hours: { en: "1 PM – 7 PM", ar: "1 م – 7 م" },
    title: { en: "Sunlit Lunch & Grills", ar: "غداء النيل والمشويات" },
    subtitle: {
      en: "Tajins, salads & charcoal grills",
      ar: "طواجن، سلطات ومشويات الفحم",
    },
    image: "/media/real/nile-steak-hd.jpg",
    categories: [
      "soups-salads",
      "appetizers",
      "tajins-mains",
      "grills",
      "pizza-pasta",
    ],
  },
  {
    id: "night",
    num: "03",
    hours: { en: "7 PM – 4 AM", ar: "7 م – 4 فجراً" },
    title: { en: "Candlelit Nile Nights", ar: "سهرات المساء واللاونج" },
    subtitle: {
      en: "Grills, desserts, mocktails & shisha",
      ar: "مشويات، حلويات، موكتيلات وشيشة",
    },
    image: "/media/real/elite-lobster-hd.jpg",
    categories: ["grills", "desserts", "drinks", "shisha"],
  },
];

const DIETARY_ORDER: DietaryTag[] = [
  "signature",
  "meat",
  "chicken",
  "seafood",
  "vegetarian",
];

/**
 * PAGE 3 — STUDIO-GRADE EDITORIAL & VISUAL TASTING MENU (/[locale]/menu)
 * Sunlit Alabaster (#F5F1E8) × Warm Linen (#EFE9DE) × Espresso Bronze (#6B4E34) × Deep Nile Ink (#151920)
 * - 3 authentic real-HD "By the Nile Hour" dining moments (Morning / Afternoon / Night)
 * - Dual browsing modes: Serene Editorial Split-Stage (with above-the-fold showcase) ⇄ Visual Photo Gallery
 * - Smart contextual dietary filters + instant search + calm Arabic/RTL typographic precision
 * - Mobile-first 2-row cards + crisp bottom-sheet dish preview + live Table Tray bill & guest split drawer
 */
export function MenuExplorer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [activeTab, setActiveTab] = useState<ActiveTab>("signature");
  const [activeMoment, setActiveMoment] = useState<NileMomentId | null>(null);
  const [activeDietary, setActiveDietary] = useState<DietaryTag | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("editorial");
  const [search, setSearch] = useState("");
  const [hoveredDishId, setHoveredDishId] = useState<string | null>(null);
  const [tray, setTray] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [splitBy, setSplitBy] = useState(2);
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);

  // Typography helpers — zero positive letter-spacing on cursive Arabic script
  const eyebrowTrack = isAr
    ? "tracking-normal"
    : "uppercase tracking-[0.26em]";
  const btnTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.18em]";
  const microTrack = isAr ? "tracking-normal" : "uppercase tracking-[0.2em]";

  // Step 1: Base list before dietary filter (used to compute available dietary pills)
  const scopedItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q) {
      return menuItems.filter(
        (item) =>
          item.name.en.toLowerCase().includes(q) ||
          item.name.ar.toLowerCase().includes(q) ||
          item.description.en.toLowerCase().includes(q) ||
          item.description.ar.toLowerCase().includes(q)
      );
    }

    if (activeMoment) {
      const moment = NILE_MOMENTS.find((m) => m.id === activeMoment);
      if (moment?.preferredDishIds) {
        const idSet = new Set(moment.preferredDishIds);
        return menuItems.filter((item) => idSet.has(item.id));
      }
      if (moment) {
        const catSet = new Set(moment.categories);
        return menuItems.filter((item) => catSet.has(item.category));
      }
    }

    if (activeTab === "signature") {
      return menuItems.filter(
        (item) => item.featured || item.tags.includes("signature")
      );
    }
    if (activeTab === "all") {
      return menuItems;
    }
    return menuItems.filter((item) => item.category === activeTab);
  }, [activeTab, activeMoment, search]);

  const availableDietaryTags = useMemo(() => {
    const counts = new Map<DietaryTag, number>();
    for (const item of scopedItems) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return DIETARY_ORDER.filter((tag) => {
      const count = counts.get(tag) ?? 0;
      if (count <= 0) return false;
      // Avoid showing a redundant "Signature" chip when already viewing Chef's Highlights where every dish matches
      if (tag === "signature" && count === scopedItems.length && !activeMoment && !search.trim() && activeTab === "signature") {
        return false;
      }
      return true;
    }).map((tag) => ({
      tag,
      count: counts.get(tag) ?? 0,
    }));
  }, [scopedItems, activeMoment, activeTab, search]);

  const visibleItems = useMemo(() => {
    if (!activeDietary) return scopedItems;
    return scopedItems.filter((item) => item.tags.includes(activeDietary));
  }, [scopedItems, activeDietary]);

  // Synchronize sticky right showcase card with active list
  const previewIndex = useMemo(() => {
    const idx = visibleItems.findIndex((item) => item.id === hoveredDishId);
    return idx >= 0 ? idx : 0;
  }, [visibleItems, hoveredDishId]);

  const previewDish = visibleItems[previewIndex] ?? menuItems[0];

  const trayEntries = useMemo(() => {
    return Object.entries(tray)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = menuItems.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((x): x is { item: MenuItem; qty: number } => Boolean(x));
  }, [tray]);

  const totalCount = trayEntries.reduce((s, e) => s + e.qty, 0);
  const rawSubtotal = trayEntries.reduce(
    (s, e) => s + e.item.priceEgp * e.qty,
    0
  );
  const bill = calculateMenuBillEstimate(rawSubtotal);
  const perPerson =
    splitBy > 0 ? Math.round(bill.estimatedTotal / splitBy) : bill.estimatedTotal;

  useEffect(() => {
    if (!drawerOpen && !detailItem) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setDetailItem(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen, detailItem]);

  const updateQty = (id: string, delta: number) => {
    setTray((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: Math.min(20, next) };
    });
  };

  const selectCategory = (tabId: ActiveTab) => {
    setSearch("");
    setActiveMoment(null);
    setActiveDietary(null);
    setActiveTab(tabId);
    setHoveredDishId(null);
  };

  const toggleMoment = (momentId: NileMomentId) => {
    setSearch("");
    setActiveDietary(null);
    setHoveredDishId(null);
    setActiveMoment((prev) => (prev === momentId ? null : momentId));
  };

  const cyclePreview = (dir: -1 | 1) => {
    if (visibleItems.length <= 1) return;
    const nextIdx =
      (previewIndex + dir + visibleItems.length) % visibleItems.length;
    setHoveredDishId(visibleItems[nextIdx].id);
  };

  const buildTraySummaryNote = () =>
    trayEntries
      .map(({ item, qty }) => `${qty}x ${item.name[locale]}`)
      .join(", ");

  const buildTrayWhatsAppHref = () => {
    const lines = trayEntries.map(
      ({ item, qty }) =>
        `• ${qty}x ${item.name[locale]} (${item.priceEgp * qty} ${isAr ? "ج.م" : "EGP"})`
    );
    const msg = isAr
      ? [
          "مرحباً فريق كافو آيلاند، هذه اختياراتي المبدئية من المنيو:",
          ...lines,
          `الإجمالي التقديري (شامل 12% خدمة و14% ضريبة): ${bill.estimatedTotal} ج.م`,
        ].join("\n")
      : [
          "Hello CAVO Island Team, here is my pre-visit table selection:",
          ...lines,
          `Estimated Total (incl. 12% service & 14% VAT): ${bill.estimatedTotal} EGP`,
        ].join("\n");
    return buildWhatsAppUrl("201286666483", msg);
  };

  const railShortLabel: Record<MenuCategoryId, Record<Locale, string>> = {
    breakfast: { en: "Breakfast", ar: "الفطار" },
    "soups-salads": { en: "Soups & Salads", ar: "الشوربة والسلطات" },
    appetizers: { en: "Appetizers", ar: "المقبلات" },
    "tajins-mains": { en: "Tajins & Mains", ar: "الطواجن والرئيسية" },
    grills: { en: "Grills", ar: "المشويات" },
    "pizza-pasta": { en: "Pizza & Pasta", ar: "بيتزا وباستا" },
    desserts: { en: "Desserts", ar: "الحلويات" },
    drinks: { en: "Drinks", ar: "المشروبات" },
    shisha: { en: "Shisha", ar: "الشيشة" },
  };

  const categoryTabs: Array<{
    id: ActiveTab;
    label: Record<Locale, string>;
    fullLabel: Record<Locale, string>;
    count?: number;
  }> = [
    {
      id: "signature",
      label: { en: "Chef's Highlights", ar: "مختارات الشيف" },
      fullLabel: { en: "Chef's Highlights", ar: "مختارات الشيف" },
    },
    ...menuCategories.map((c) => ({
      id: c.id as ActiveTab,
      label: railShortLabel[c.id],
      fullLabel: c.label,
      count: c.totalItemsInFullMenu,
    })),
    {
      id: "all",
      label: { en: "All", ar: "الكل" },
      fullLabel: { en: "All Curated Dishes", ar: "كل الأطباق المختارة" },
      count: menuItems.length,
    },
  ];

  const getCategoryLabel = (catId: MenuCategoryId) =>
    menuCategories.find((c) => c.id === catId)?.label[locale] ?? "";

  const previewCategoryLabel = getCategoryLabel(previewDish.category);
  const previewQty = tray[previewDish.id] ?? 0;
  const activeMomentObj = activeMoment
    ? NILE_MOMENTS.find((m) => m.id === activeMoment) ?? null
    : null;

  const sectionHeading = search.trim()
    ? isAr
      ? `نتائج البحث: "${search.trim()}"`
      : `Results for "${search.trim()}"`
    : activeMomentObj
      ? activeMomentObj.title[locale]
      : categoryTabs.find((t) => t.id === activeTab)?.fullLabel[locale] ?? "";

  // Shared outer container padding — leaves generous breathing room on desktop inline-end for the pinned RESERVE + tab
  const containerPad = "mx-auto max-w-[1680px] px-5 md:px-10 lg:ps-14 lg:pe-16 xl:pe-20";

  return (
    <div className="relative bg-[#F5F1E8] text-[#151920]">
      {/* Subtle 6-Column White Desert Architectural Hairlines */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden grid-cols-6 md:grid ${containerPad}`}
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-full border-s border-[#151920]/[0.055] last:border-e"
          />
        ))}
      </div>

      {/* CHAPTER 1 — AIRY SUNLIT ALABASTER OPENING + NILE DINING MOMENTS */}
      <header className={`relative z-10 pt-[76px] pb-4 md:pt-[80px] ${containerPad}`}>
        <div
          className={`flex items-center justify-between border-b border-[#151920]/12 pb-2 text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}
        >
          <span>
            {isAr
              ? "مطبخ كافو آيلاند · أكثر من 378 صنفاً ومشروباً"
              : "THE CAVO KITCHEN · 378+ CREATIONS"}
          </span>
          <span className="hidden text-[#5A616D] sm:inline">
            {isAr ? "الزمالك · مركب نايل سيتي" : "ZAMALEK · NILE CITY BOAT"}
          </span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-3.5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-[2.35rem] font-normal italic leading-[1.04] text-[#151920] sm:text-5xl lg:text-[3.35rem]">
              {isAr ? "قائمة الطعام والمشروبات." : "The River Table."}
            </h1>
            <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-[#5A616D]">
              <span className="hidden lg:inline">
                {isAr
                  ? "من فطار النيل الصباحي إلى مشويات الفحم والطواجن والموكتيلات — مرّر على أي طبق لمعاينته أو بدّل لعرض الصور."
                  : "From morning Nile breakfasts to charcoal grills, slow-baked tajins, and signature mocktails — hover any dish to preview or switch to gallery view."}
              </span>
              <span className="lg:hidden">
                {isAr
                  ? "من فطار النيل إلى المشويات والطواجن — اضغط على أي طبق لمعاينته وإضافته لحاسبة الطاولة."
                  : "From morning Nile breakfasts to charcoal grills and mocktails — tap any dish to preview or add to your table tray."}
              </span>
            </p>
          </div>

          {/* Minimalist Search + Tray + Official 378+ QR Link */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="relative w-full sm:w-56 lg:w-60">
              <Search className="pointer-events-none absolute top-1/2 start-0 h-3.5 w-3.5 -translate-y-1/2 text-[#6B4E34]" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  if (e.target.value.trim()) {
                    setActiveMoment(null);
                  }
                }}
                placeholder={isAr ? "ابحث عن طبق أو مشروب..." : "Search dishes or drinks..."}
                className="h-9 w-full border-b border-[#151920]/22 bg-transparent ps-6 pe-6 text-xs text-[#151920] placeholder:text-[#5A616D]/75 outline-none transition focus:border-[#6B4E34]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label={isAr ? "مسح البحث" : "Clear search"}
                  className="absolute top-1/2 end-0 -translate-y-1/2 p-1 text-[#5A616D] hover:text-[#151920]"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`cavo-btn-ink-outline inline-flex h-9 items-center gap-2 rounded-full px-4 text-[11px] font-bold ${btnTrack}`}
            >
              <Receipt className="h-3.5 w-3.5 text-[#6B4E34]" />
              <span>{isAr ? "حاسبة الطاولة" : "Table Tray"}</span>
              {totalCount > 0 && (
                <span className="rounded-full bg-[#6B4E34] px-2 py-0.5 font-mono text-[10px] tabular-nums text-[#F5F1E8]">
                  {totalCount}
                </span>
              )}
            </button>

            <a
              href={siteConfig.masterQrMenuUrl[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border-b border-[#6B4E34]/45 pb-0.5 text-[11px] font-bold text-[#6B4E34] transition hover:border-[#151920] hover:text-[#151920] ${btnTrack}`}
            >
              <span>{isAr ? "المنيو الكامل (378+)" : "Full 378+ QR Menu"}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* BY THE NILE HOUR — 3 Authentic Real-HD Tasting Moment Selectors */}
        <div className="mt-3.5">
          <div className="cavo-no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {NILE_MOMENTS.map((moment) => {
              const isSelected = activeMoment === moment.id;
              return (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() => toggleMoment(moment.id)}
                  aria-pressed={isSelected}
                  className={`group flex h-[62px] w-[300px] shrink-0 items-center gap-3 overflow-hidden border text-start transition-all duration-300 md:h-[60px] md:w-auto ${
                    isSelected
                      ? "border-[#6B4E34] bg-[#EFE9DE] shadow-[0_14px_34px_-22px_rgba(107,78,52,0.55)]"
                      : "border-[#151920]/10 bg-[#F5F1E8]/80 hover:border-[#6B4E34]/45 hover:bg-[#EFE9DE]/75"
                  }`}
                >
                  <div className="relative h-full w-[68px] shrink-0 overflow-hidden bg-[#DDD5C7] md:w-[72px]">
                    <Image
                      src={moment.image}
                      alt={moment.title[locale]}
                      fill
                      sizes="72px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-1 start-1 bg-[#151920]/75 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#F5F1E8]">
                      {moment.num}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 pe-3">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-display truncate text-[1.02rem] font-normal italic leading-tight text-[#151920] group-hover:text-[#6B4E34] md:text-[1.08rem]">
                        {moment.title[locale]}
                      </span>
                      <span className="shrink-0 text-[9.5px] font-semibold tabular-nums text-[#6B4E34] md:text-[10px]">
                        {moment.hours[locale]}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-[#5A616D]">
                      {moment.subtitle[locale]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* CHAPTER 2 — STICKY EDITORIAL CATEGORY RAIL WITH SCROLL FADE INDICATOR */}
      <nav
        aria-label={isAr ? "أقسام المنيو" : "Menu chapters"}
        className="sticky top-[62px] z-30 border-y border-[#151920]/10 bg-[#F5F1E8]/96 backdrop-blur-md"
      >
        <div className="relative mx-auto max-w-[1680px]">
          <div className="cavo-no-scrollbar flex items-center gap-5 overflow-x-auto scroll-ps-5 px-5 md:px-10 lg:gap-6 lg:ps-14 lg:pe-16 xl:gap-7 xl:pe-20">
            {categoryTabs.map((tab) => {
              const active = !search.trim() && !activeMoment && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectCategory(tab.id)}
                  className={`relative shrink-0 py-3.5 text-[12.5px] font-semibold transition-colors ${
                    isAr ? "tracking-normal" : "tracking-[0.03em]"
                  } ${
                    active
                      ? "text-[#151920]"
                      : "text-[#5A616D] hover:text-[#6B4E34]"
                  }`}
                >
                  <span>{tab.label[locale]}</span>
                  {tab.count && (
                    <span className="ms-1.5 font-mono text-[10px] tabular-nums text-[#6B4E34]/75">
                      {tab.count}
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#6B4E34] transition-transform duration-300 origin-left rtl:origin-right ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          {/* Delicate scroll-affordance edge fade on mobile/tablet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 end-0 w-10 bg-gradient-to-l from-[#F5F1E8] to-transparent rtl:bg-gradient-to-r lg:hidden"
          />
        </div>
      </nav>

      {/* CHAPTER 3 — DUAL-MODE CURATED MENU STAGE (EDITORIAL LIST ⇄ VISUAL GALLERY) */}
      <section className={`relative z-10 py-4 md:py-5 ${containerPad}`}>
        {/* Single Unified Calm Sub-Bar on Desktop: Heading + Inline Dietary Chips + View Toggle */}
        <div className="mb-5 flex flex-col gap-3 border-b border-[#151920]/14 pb-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <h2 className="font-display text-2xl font-normal italic text-[#151920] sm:text-[1.75rem]">
                {sectionHeading}
              </h2>
              <span className="font-mono text-[11px] tabular-nums text-[#5A616D]">
                {String(visibleItems.length).padStart(2, "0")}{" "}
                {isAr ? "صنف" : visibleItems.length === 1 ? "dish" : "dishes"}
              </span>
            </div>

            {activeMomentObj && (
              <button
                type="button"
                onClick={() => setActiveMoment(null)}
                className="inline-flex items-center gap-1 rounded-full border border-[#6B4E34]/35 bg-[#EFE9DE] px-2.5 py-0.5 text-[11px] font-semibold text-[#6B4E34] transition hover:bg-[#6B4E34] hover:text-[#F5F1E8]"
              >
                <span>{isAr ? "إلغاء فلتر الوقت" : "Clear hour filter"}</span>
                <X className="h-3 w-3" />
              </button>
            )}

            {/* Contextual Dietary Filter Chips (Inline on Desktop to Save Vertical Fold Space!) */}
            {availableDietaryTags.length > 1 && (
              <div className="cavo-no-scrollbar flex items-center gap-1.5 overflow-x-auto lg:border-s lg:border-[#151920]/12 lg:ps-4">
                <button
                  type="button"
                  onClick={() => setActiveDietary(null)}
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
                    activeDietary === null
                      ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                      : "border-[#151920]/14 bg-transparent text-[#5A616D] hover:border-[#6B4E34]/50 hover:text-[#151920]"
                  }`}
                >
                  {isAr ? "الكل" : "All"}
                </button>
                {availableDietaryTags.map(({ tag, count }) => {
                  const isSelected = activeDietary === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setActiveDietary((prev) => (prev === tag ? null : tag))
                      }
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition ${
                        isSelected
                          ? "border-[#6B4E34] bg-[#6B4E34] text-[#F5F1E8]"
                          : "border-[#151920]/14 bg-transparent text-[#5A616D] hover:border-[#6B4E34]/50 hover:text-[#151920]"
                      }`}
                    >
                      <span>{dietaryLabels[tag][locale]}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isSelected ? "text-[#F5F1E8]/80" : "text-[#6B4E34]/75"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Editorial List ⇄ Visual Gallery Mode Switcher */}
          <div
            role="group"
            aria-label={isAr ? "طريقة عرض المنيو" : "Menu view mode"}
            className="inline-flex shrink-0 self-start rounded-full border border-[#151920]/15 bg-[#EFE9DE]/80 p-0.5 lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode("editorial")}
              aria-pressed={viewMode === "editorial"}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold transition-all ${
                viewMode === "editorial"
                  ? "bg-[#151920] text-[#F5F1E8] shadow-sm"
                  : "text-[#5A616D] hover:text-[#151920]"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              <span>{isAr ? "القائمة" : "Editorial"}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              aria-pressed={viewMode === "gallery"}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold transition-all ${
                viewMode === "gallery"
                  ? "bg-[#151920] text-[#F5F1E8] shadow-sm"
                  : "text-[#5A616D] hover:text-[#151920]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{isAr ? "بالصور" : "Visual"}</span>
            </button>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-3xl italic text-[#151920]">
              {isAr ? "لم نجد أطباقاً مطابقة لاختيارك." : "No dishes match your filter."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveMoment(null);
                setActiveDietary(null);
                setActiveTab("signature");
              }}
              className={`cavo-btn-bronze mt-5 rounded-full px-7 py-2.5 text-[11px] font-bold ${btnTrack}`}
            >
              {isAr ? "عرض مختارات الشيف" : "Back to Chef's Highlights"}
            </button>
          </div>
        ) : viewMode === "gallery" ? (
          /* ================= VISUAL PHOTO GALLERY MODE ================= */
          <div>
            <div
              key={`grid-${activeTab}-${activeMoment ?? "none"}-${activeDietary ?? "all"}-${search.trim()}`}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            >
              {visibleItems.map((item, idx) => {
                const qty = tray[item.id] ?? 0;
                return (
                  <article
                    key={item.id}
                    style={{
                      animationDelay: `${Math.min(idx, 12) * 32}ms`,
                    }}
                    className="cavo-card-in group flex flex-col overflow-hidden border border-[#151920]/10 bg-[#EFE9DE] transition-all duration-300 hover:border-[#6B4E34]/45 hover:shadow-[0_24px_55px_-30px_rgba(21,25,32,0.28)]"
                  >
                    {/* Crisp 4:3 Editorial Dish Frame */}
                    <button
                      type="button"
                      onClick={() => setDetailItem(item)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#DDD5C7] text-start"
                    >
                      <Image
                        src={item.image}
                        alt={item.name[locale]}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span
                        className={`absolute top-3 start-3 bg-[#F5F1E8]/94 px-2.5 py-1 text-[10px] font-bold text-[#6B4E34] ${microTrack}`}
                      >
                        {getCategoryLabel(item.category)}
                      </span>
                      {item.featured && (
                        <span className="absolute top-3 end-3 inline-flex items-center gap-1 bg-[#151920]/84 px-2.5 py-1 text-[10px] font-semibold text-[#F5F1E8]">
                          <Sparkles className="h-2.5 w-2.5 text-[#C7A480]" />
                          <span>{isAr ? "توقيع الشيف" : "Signature"}</span>
                        </span>
                      )}
                    </button>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <button
                          type="button"
                          onClick={() => setDetailItem(item)}
                          className="text-start"
                        >
                          <h3 className="font-display text-2xl font-normal italic leading-snug text-[#151920] transition-colors group-hover:text-[#6B4E34]">
                            {item.name[locale]}
                          </h3>
                        </button>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5A616D] sm:text-[13px]">
                          {item.description[locale]}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#151920]/10 pt-3.5">
                        <span className="font-mono text-[15px] font-bold tabular-nums text-[#151920]">
                          {item.priceEgp}{" "}
                          <span className="text-[11px] font-normal text-[#5A616D]">
                            {isAr ? "ج.م" : "EGP"}
                          </span>
                        </span>

                        {qty > 0 ? (
                          <div className="inline-flex h-9 items-center gap-2.5 rounded-full bg-[#6B4E34] px-3 text-[#F5F1E8]">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              aria-label={isAr ? "تقليل الكمية" : "Remove one"}
                              className="transition hover:opacity-75"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[16px] text-center font-mono text-xs font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label={isAr ? "زيادة الكمية" : "Add one"}
                              className="transition hover:opacity-75"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-full border border-[#151920]/20 px-4 text-[11px] font-bold text-[#151920] transition hover:border-[#6B4E34] hover:bg-[#6B4E34] hover:text-[#F5F1E8] ${btnTrack}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{isAr ? "أضف" : "Add"}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 border-t border-[#151920]/10 pt-5 text-xs text-[#5A616D]">
              {siteConfig.taxNotice[locale]}
            </p>
          </div>
        ) : (
          /* ================= EDITORIAL SPLIT-STAGE MODE ================= */
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* LEFT 7 COLS: SERENE FINE-DINING TYPOGRAPHY LIST (WITH REBUILT 2-ROW MOBILE CARDS) */}
            <div className="lg:col-span-7">
              <div
                key={`list-${activeTab}-${activeMoment ?? "none"}-${activeDietary ?? "all"}-${search.trim()}`}
                className="divide-y divide-[#151920]/10"
              >
                {visibleItems.map((item, idx) => {
                  const isPreviewed = previewDish.id === item.id;
                  const qty = tray[item.id] ?? 0;

                  return (
                    <article
                      key={item.id}
                      onMouseEnter={() => setHoveredDishId(item.id)}
                      style={{
                        animationDelay: `${Math.min(idx, 12) * 32}ms`,
                      }}
                      className={`cavo-menu-row group relative py-4 transition-all duration-300 lg:py-4.5 ${
                        isPreviewed ? "lg:ps-4" : "lg:hover:ps-4"
                      }`}
                    >
                      {/* Delicate Gliding Bronze Tick on Active/Hover (Desktop) */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-4 start-0 hidden w-[2px] bg-[#6B4E34] transition-opacity duration-300 lg:block ${
                          isPreviewed
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />

                      <div className="flex items-start gap-3.5 lg:items-center lg:justify-between lg:gap-5">
                        {/* Mobile Clean Thumbnail (84x84 — tap to open sheet) */}
                        <button
                          type="button"
                          onClick={() => setDetailItem(item)}
                          aria-label={item.name[locale]}
                          className="relative h-[84px] w-[84px] shrink-0 overflow-hidden bg-[#DDD5C7] lg:hidden"
                        >
                          <Image
                            src={item.image}
                            alt={item.name[locale]}
                            fill
                            sizes="84px"
                            className="object-cover object-center"
                          />
                        </button>

                        {/* Content Column (Full width on mobile so titles NEVER squeeze into 3 narrow lines!) */}
                        <div className="min-w-0 flex-1">
                          <div
                            onClick={() => {
                              setHoveredDishId(item.id);
                              if (
                                typeof window !== "undefined" &&
                                window.innerWidth < 1024
                              ) {
                                setDetailItem(item);
                              }
                            }}
                            className="cursor-pointer"
                          >
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                              <h3
                                className={`font-display text-[1.32rem] font-normal italic leading-[1.25] transition-colors duration-300 sm:text-[1.55rem] ${
                                  isPreviewed
                                    ? "text-[#6B4E34]"
                                    : "text-[#151920] group-hover:text-[#6B4E34]"
                                }`}
                              >
                                {item.name[locale]}
                              </h3>
                              {item.featured && (
                                <span
                                  className={`text-[10px] font-bold text-[#6B4E34] ${microTrack}`}
                                >
                                  · {isAr ? "توقيع الشيف" : "Signature"}
                                </span>
                              )}
                            </div>

                            <p className="mt-1 line-clamp-2 max-w-xl text-[12.5px] leading-relaxed text-[#5A616D] sm:text-[13.5px]">
                              {item.description[locale]}
                            </p>
                          </div>

                          {/* Mobile Bottom Action Row: Clean Price + Tactile Stepper */}
                          <div className="mt-2.5 flex items-center justify-between gap-3 lg:hidden">
                            <span className="font-mono text-sm font-bold tabular-nums text-[#151920]">
                              {item.priceEgp}{" "}
                              <span className="text-[11px] font-normal text-[#5A616D]">
                                {isAr ? "ج.م" : "EGP"}
                              </span>
                            </span>

                            {qty > 0 ? (
                              <div className="inline-flex h-8 items-center gap-2.5 rounded-full bg-[#6B4E34] px-2.5 text-[#F5F1E8]">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -1)}
                                  aria-label={isAr ? "تقليل الكمية" : "Remove one"}
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[16px] text-center font-mono text-xs font-bold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, 1)}
                                  aria-label={isAr ? "زيادة الكمية" : "Add one"}
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`${isAr ? "إضافة" : "Add"} ${item.name[locale]}`}
                                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#151920]/20 px-3 text-[11px] font-semibold text-[#151920] transition hover:border-[#6B4E34] hover:bg-[#6B4E34] hover:text-[#F5F1E8]"
                              >
                                <Plus className="h-3 w-3" />
                                <span>{isAr ? "أضف" : "Add"}</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Desktop Right Price & Minimalist Stepper */}
                        <div className="hidden shrink-0 items-center gap-4 lg:flex">
                          <span className="font-mono text-[15px] font-semibold tabular-nums text-[#151920]">
                            {item.priceEgp}{" "}
                            <span className="text-[11px] font-normal text-[#5A616D]">
                              {isAr ? "ج.م" : "EGP"}
                            </span>
                          </span>

                          {qty > 0 ? (
                            <div className="inline-flex h-9 items-center gap-2 rounded-full bg-[#6B4E34] px-2.5 text-[#F5F1E8] transition-all">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={isAr ? "تقليل الكمية" : "Remove one"}
                                className="transition hover:opacity-75"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[16px] text-center font-mono text-xs font-bold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={isAr ? "زيادة الكمية" : "Add one"}
                                className="transition hover:opacity-75"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label={`${isAr ? "إضافة" : "Add"} ${item.name[locale]}`}
                              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#151920]/20 text-[#151920] transition-all duration-300 hover:border-[#6B4E34] hover:bg-[#6B4E34] hover:text-[#F5F1E8]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Quiet Tax Note Below Menu List */}
              <p className="mt-8 border-t border-[#151920]/10 pt-5 text-xs text-[#5A616D]">
                {siteConfig.taxNotice[locale]}
              </p>
            </div>

            {/* RIGHT 5 COLS: COMPACT ABOVE-THE-FOLD MUSEUM SHOWCASE STAGE (DESKTOP) */}
            <aside className="hidden lg:sticky lg:top-[122px] lg:col-span-5 lg:block">
              <div className="border border-[#151920]/12 bg-[#EFE9DE] p-4 shadow-[0_28px_70px_-34px_rgba(21,25,32,0.22)]">
                {/* Calibrated Editorial Dish Frame — Guarantees ENTIRE Card + CTAs Fit Above 900px Fold */}
                <div className="relative h-[196px] w-full overflow-hidden bg-[#DDD5C7] xl:h-[212px]">
                  <Image
                    key={previewDish.id}
                    src={previewDish.image}
                    alt={previewDish.name[locale]}
                    fill
                    priority
                    quality={90}
                    sizes="(max-width: 1280px) 420px, 520px"
                    className="cavo-dish-reveal object-cover object-center"
                  />
                  <span
                    className={`absolute top-2.5 start-2.5 bg-[#F5F1E8]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#6B4E34] ${microTrack}`}
                  >
                    {previewCategoryLabel}
                  </span>

                  {/* Subtle Counter & Quick Flip Controls (Isolated LTR counter for consistent 01 / 12 in RTL) */}
                  {visibleItems.length > 1 && (
                    <div className="absolute bottom-2.5 end-2.5 flex items-center gap-1.5 bg-[#151920]/80 px-2 py-1 text-[#F5F1E8] backdrop-blur-sm">
                      <button
                        type="button"
                        onClick={() => cyclePreview(-1)}
                        aria-label={isAr ? "الطبق السابق" : "Previous dish"}
                        className="p-0.5 transition hover:text-[#C7A480]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                      </button>
                      <span dir="ltr" className="font-mono text-[10px] tabular-nums">
                        {String(previewIndex + 1).padStart(2, "0")} /{" "}
                        {String(visibleItems.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() => cyclePreview(1)}
                        aria-label={isAr ? "الطبق التالي" : "Next dish"}
                        className="p-0.5 transition hover:text-[#C7A480]"
                      >
                        <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Live Animated Dish Details Plate */}
                <div
                  key={`meta-${previewDish.id}`}
                  className="cavo-menu-row mt-3"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[1.45rem] font-normal italic leading-tight text-[#151920] xl:text-[1.6rem]">
                      {previewDish.name[locale]}
                    </h3>
                    <span className="shrink-0 font-mono text-[15px] font-bold tabular-nums text-[#6B4E34]">
                      {previewDish.priceEgp} {isAr ? "ج.م" : "EGP"}
                    </span>
                  </div>

                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5A616D]">
                    {previewDish.description[locale]}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {previewDish.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#151920]/12 bg-[#F5F1E8] px-2 py-0.5 text-[10px] font-medium text-[#151920]/80"
                      >
                        {dietaryLabels[tag][locale]}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#151920]/12 pt-3">
                    {previewQty > 0 ? (
                      <div className="inline-flex h-9 items-center gap-3 rounded-full bg-[#6B4E34] px-4 text-[#F5F1E8]">
                        <button
                          type="button"
                          onClick={() => updateQty(previewDish.id, -1)}
                          aria-label={isAr ? "تقليل الكمية" : "Decrease quantity"}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center font-mono text-xs font-bold tabular-nums">
                          {previewQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(previewDish.id, 1)}
                          aria-label={isAr ? "زيادة الكمية" : "Increase quantity"}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateQty(previewDish.id, 1)}
                        className={`cavo-btn-bronze inline-flex h-9 items-center gap-2 rounded-full px-5 text-[11px] font-bold ${btnTrack}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{isAr ? "أضف لحاسبة الطاولة" : "Add to Table Tray"}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        openCavoReserve(
                          "main-restaurant",
                          previewDish.name[locale]
                        )
                      }
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold text-[#151920] transition hover:text-[#6B4E34] ${btnTrack}`}
                    >
                      <span>{isAr ? "احجز طاولة" : "Reserve"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* CHAPTER 4 — WARM LIMESTONE OFFICIAL 378+ QR MENU STRIP */}
      <section className="relative z-10 border-t border-[#151920]/10 bg-[#EFE9DE] py-12">
        <div
          className={`flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center ${containerPad}`}
        >
          <div>
            <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
              {isAr ? "القائمة الكاملة على الطاولة" : "COMPLETE DIGITAL TABLE MENU"}
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal italic text-[#151920] sm:text-4xl">
              {isAr
                ? "استكشف أكثر من 378 صنفاً ومشروباً في المنيو الرسمي."
                : "Browse All 378+ Kitchen, Bar & Shisha Creations."}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.masterQrMenuUrl[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className={`cavo-btn-bronze inline-flex h-11 items-center gap-2 rounded-full px-7 text-[11px] font-bold ${btnTrack}`}
            >
              <span>{isAr ? "فتح المنيو الكامل" : "Open Official QR Menu"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => openCavoReserve("main-restaurant")}
              className={`cavo-btn-ink-outline inline-flex h-11 items-center gap-2 rounded-full px-6 text-[11px] font-bold ${btnTrack}`}
            >
              <span>{isAr ? "احجز طاولة" : "Reserve Table"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </section>

      {/* FLOATING SPRING-ANIMATED WARM ESPRESSO BRONZE TRAY PILL */}
      {totalCount > 0 && !drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className={`cavo-tray-pop cavo-btn-bronze fixed end-5 bottom-6 z-40 inline-flex items-center gap-3 rounded-full px-5 py-3.5 text-[11px] font-bold shadow-[0_20px_50px_rgba(21,25,32,0.3)] ${btnTrack}`}
        >
          <Receipt className="h-4 w-4 text-[#F5F1E8]" />
          <span>
            {totalCount} {isAr ? "أصناف" : totalCount === 1 ? "Item" : "Items"}
          </span>
          <span className="font-mono tabular-nums">
            · {bill.estimatedTotal} {isAr ? "ج.م" : "EGP"}
          </span>
        </button>
      )}

      {/* CENTERED DISH DETAIL MODAL (MOBILE + VISUAL GALLERY INSPECTOR) */}
      {detailItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={detailItem.name[locale]}
          onClick={() => setDetailItem(null)}
          className="fixed inset-0 z-[105] flex items-center justify-center bg-[#151920]/70 p-4 backdrop-blur-[3px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="cavo-sheet-in relative max-h-[86dvh] w-full max-w-[390px] overflow-y-auto rounded-[24px] border border-[#151920]/14 bg-[#F5F1E8] p-4 text-[#151920] shadow-[0_28px_70px_rgba(21,25,32,0.45)] sm:max-w-md sm:rounded-none sm:p-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#DDD5C7] sm:rounded-none">
              <Image
                src={detailItem.image}
                alt={detailItem.name[locale]}
                fill
                sizes="420px"
                className="object-cover object-center"
              />
              <span
                className={`absolute top-3 start-3 bg-[#F5F1E8]/94 px-3 py-1 text-[10px] font-bold text-[#6B4E34] backdrop-blur-sm ${microTrack}`}
              >
                {getCategoryLabel(detailItem.category)}
              </span>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label={isAr ? "إغلاق" : "Close"}
                className="absolute top-3 end-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F1E8]/94 text-[#151920] shadow-md backdrop-blur-sm transition hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-[1.65rem] font-normal italic leading-tight text-[#151920]">
                  {detailItem.name[locale]}
                </h3>
                <span className="shrink-0 font-mono text-[15px] font-bold tabular-nums text-[#6B4E34]">
                  {detailItem.priceEgp} {isAr ? "ج.م" : "EGP"}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5A616D]">
                {detailItem.description[locale]}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {detailItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#151920]/12 bg-[#EFE9DE] px-2.5 py-0.5 text-[10.5px] font-medium text-[#151920]/80"
                  >
                    {dietaryLabels[tag][locale]}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-[#151920]/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    updateQty(detailItem.id, 1);
                    setDetailItem(null);
                  }}
                  className={`cavo-btn-bronze flex h-11 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[10.5px] font-bold sm:px-4 sm:text-[11px] ${
                    isAr ? "tracking-normal" : "uppercase tracking-[0.13em] sm:tracking-[0.16em]"
                  }`}
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" />
                  <span>{isAr ? "أضف لحاسبة الطاولة" : "Add to Table Tray"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const dishName = detailItem.name[locale];
                    setDetailItem(null);
                    openCavoReserve("main-restaurant", dishName);
                  }}
                  className={`cavo-btn-ink-outline inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[10.5px] font-bold sm:px-5 sm:text-[11px] ${
                    isAr ? "tracking-normal" : "uppercase tracking-[0.13em] sm:tracking-[0.16em]"
                  }`}
                >
                  <span>{isAr ? "احجز" : "Reserve"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SERENE SUNLIT ALABASTER SLIDE-OUT TABLE BILL ESTIMATOR DRAWER */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-[100] bg-[#151920]/55 transition-opacity duration-300 ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label={isAr ? "حاسبة الفاتورة" : "Table Bill Estimator"}
        className={`cavo-wave-light fixed top-0 end-0 z-[105] flex h-full w-full max-w-md flex-col border-s border-[#151920]/12 bg-[#F5F1E8] text-[#151920] shadow-2xl transition-transform duration-300 ${
          drawerOpen
            ? "translate-x-0"
            : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#151920]/12 px-6 py-5">
          <div>
            <p className={`text-[10.5px] font-bold text-[#6B4E34] ${eyebrowTrack}`}>
              {isAr ? "حاسبة الفاتورة التقديرية" : "PRE-VISIT BILL ESTIMATOR"}
            </p>
            <h2 className="font-display mt-0.5 text-2xl font-normal italic text-[#151920]">
              {isAr ? "اختيارات الطاولة" : "Your Table Tray"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {trayEntries.length > 0 && (
              <button
                type="button"
                onClick={() => setTray({})}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#5A616D] transition hover:text-rose-700"
              >
                {isAr ? "مسح الكل" : "Clear"}
              </button>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={isAr ? "إغلاق" : "Close tray"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#151920]/18 text-[#151920] transition hover:border-[#6B4E34] hover:text-[#6B4E34]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {trayEntries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Receipt className="mb-3 h-8 w-8 text-[#6B4E34]/45" />
              <p className="font-display text-2xl italic text-[#151920]">
                {isAr ? "الحاسبة فارغة حالياً" : "Your tray is empty"}
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#5A616D]">
                {isAr
                  ? "أضف أطباقاً ومشروبات من المنيو لحساب الإجمالي شاملاً 12% خدمة و14% ضريبة وتقسيمها على عدد الضيوف."
                  : "Add dishes and drinks from the menu to estimate your total with 12% service & 14% VAT and split between guests."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {trayEntries.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 border border-[#151920]/10 bg-[#EFE9DE] p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-[#DDD5C7]">
                      <Image
                        src={item.image}
                        alt={item.name[locale]}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg italic text-[#151920]">
                        {item.name[locale]}
                      </p>
                      <p className="font-mono text-xs font-semibold tabular-nums text-[#6B4E34]">
                        {item.priceEgp * qty} {isAr ? "ج.م" : "EGP"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-full border border-[#151920]/18 bg-[#F5F1E8] px-2.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={isAr ? "تقليل الكمية" : "Decrease quantity"}
                        className="text-[#151920]/80 hover:text-[#6B4E34]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono text-xs font-bold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={isAr ? "زيادة الكمية" : "Increase quantity"}
                        className="text-[#151920]/80 hover:text-[#6B4E34]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -qty)}
                      aria-label={isAr ? "حذف الصنف" : "Remove item"}
                      className="text-[#5A616D] transition hover:text-rose-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {trayEntries.length > 0 && (
          <div className="space-y-3 border-t border-[#151920]/12 bg-[#EFE9DE] px-6 py-5 text-xs">
            <div className="flex justify-between text-[#5A616D]">
              <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
              <span className="font-mono tabular-nums">
                {bill.subtotal} {isAr ? "ج.م" : "EGP"}
              </span>
            </div>
            <div className="flex justify-between text-[#5A616D]">
              <span>{isAr ? "الخدمة (12%)" : "Service Charge (12%)"}</span>
              <span className="font-mono tabular-nums">
                {bill.serviceCharge} {isAr ? "ج.م" : "EGP"}
              </span>
            </div>
            <div className="flex justify-between text-[#5A616D]">
              <span>{isAr ? "ضريبة القيمة المضافة (14%)" : "VAT (14%)"}</span>
              <span className="font-mono tabular-nums">
                {bill.vat} {isAr ? "ج.م" : "EGP"}
              </span>
            </div>

            <div className="flex items-baseline justify-between border-t border-[#151920]/12 pt-3">
              <span className={`font-semibold text-[#151920] ${btnTrack}`}>
                {isAr ? "الإجمالي التقديري" : "Estimated Total"}
              </span>
              <span className="font-mono text-xl font-bold tabular-nums text-[#6B4E34]">
                {bill.estimatedTotal} {isAr ? "ج.م" : "EGP"}
              </span>
            </div>

            <div className="flex items-center justify-between border border-[#151920]/12 bg-[#F5F1E8] px-3 py-2">
              <span className="text-[#5A616D]">
                {isAr ? "تقسيم على" : "Split between"}{" "}
                <strong className="font-mono tabular-nums text-[#151920]">
                  {splitBy}
                </strong>
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold tabular-nums text-[#6B4E34]">
                  {perPerson} {isAr ? "ج.م / فرد" : "EGP / guest"}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSplitBy((n) => Math.max(1, n - 1))}
                    aria-label={isAr ? "تقليل الضيوف" : "Fewer guests"}
                    className="border border-[#151920]/20 px-1.5 py-0.5 hover:border-[#6B4E34]"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplitBy((n) => Math.min(12, n + 1))}
                    aria-label={isAr ? "زيادة الضيوف" : "More guests"}
                    className="border border-[#151920]/20 px-1.5 py-0.5 hover:border-[#6B4E34]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const summary = buildTraySummaryNote();
                  setDrawerOpen(false);
                  openCavoReserve("main-restaurant", summary);
                }}
                className={`cavo-btn-bronze flex h-11 w-full items-center justify-center gap-2 rounded-full text-[11px] font-bold ${btnTrack}`}
              >
                <span>
                  {isAr ? "احجز طاولة بهذه الاختيارات" : "Reserve Table with Tray"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </button>

              <a
                href={buildTrayWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className={`cavo-btn-ink-outline flex h-11 w-full items-center justify-center gap-2 rounded-full text-[11px] font-bold ${btnTrack}`}
              >
                <MessageCircle className="h-4 w-4 text-[#6B4E34]" />
                <span>
                  {isAr ? "شارك الاختيارات على واتساب" : "Share Selection on WhatsApp"}
                </span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
