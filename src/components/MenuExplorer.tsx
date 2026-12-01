"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  Receipt,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  dietaryLabels,
  menuCategories,
  menuItems,
  type MenuCategoryId,
} from "@/data/menu";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { calculateMenuBillEstimate } from "@/lib/integrations/concierge";
import { localePath, type Locale } from "@/lib/i18n";

export function MenuExplorer({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategoryId>("all");
  const [search, setSearch] = useState("");
  const [tray, setTray] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [splitBy, setSplitBy] = useState(2);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.ar.toLowerCase().includes(q) ||
        item.description.en.toLowerCase().includes(q) ||
        item.description.ar.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, search]);

  const trayEntries = useMemo(() => {
    return Object.entries(tray)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = menuItems.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((x): x is { item: (typeof menuItems)[number]; qty: number } => Boolean(x));
  }, [tray]);

  const totalCount = trayEntries.reduce((s, e) => s + e.qty, 0);
  const rawSubtotal = trayEntries.reduce((s, e) => s + e.item.priceEgp * e.qty, 0);
  const bill = calculateMenuBillEstimate(rawSubtotal);
  const perPerson = splitBy > 0 ? Math.round(bill.estimatedTotal / splitBy) : bill.estimatedTotal;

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

  const buildTrayWhatsAppHref = () => {
    const lines = trayEntries.map(
      ({ item, qty }) => `• ${qty}x ${item.name[locale]} (${item.priceEgp * qty} EGP)`
    );
    const msg = isAr
      ? [
          "مرحباً فريق كافو آيلاند، هذه قائمة اختياراتي المبدئية قبل الزيارة:",
          ...lines,
          `الإجمالي التقديري (شامل الخدمة والضريبة): ${bill.estimatedTotal} ج.م`,
        ].join("\n")
      : [
          "Hello CAVO Island Team, here is my pre-visit table selection:",
          ...lines,
          `Estimated Total (incl. 12% service & 14% VAT): ${bill.estimatedTotal} EGP`,
        ].join("\n");
    return buildWhatsAppUrl("201286666483", msg);
  };

  return (
    <div className="min-h-screen bg-[#0e0b09] pt-28 pb-28 text-[#f5efe6]">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Serene Editorial Header */}
        <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#dfbe8d]">
              {isAr ? "مطبخ كافو آيلاند" : "THE CAVO KITCHEN"}
            </p>
            <h1 className="font-display mt-3 text-5xl font-semibold italic text-white sm:text-6xl">
              {isAr ? "قائمة الطعام والمشروبات." : "Curated Menu."}
            </h1>
            <p className="mt-3 text-sm text-white/60">
              {siteConfig.taxNotice[locale]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.masterQrMenuUrl[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="cavo-btn-ghost inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <span>{isAr ? "المنيو الكامل (378+ صنف)" : "Full 378-Item QR Menu"}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#dfbe8d]" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="cavo-btn-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-extrabold uppercase tracking-[0.16em]"
            >
              <Receipt className="h-3.5 w-3.5" />
              <span>{isAr ? "حاسبة الطاولة" : "Table Tray"}</span>
              {totalCount > 0 && (
                <span className="rounded-full bg-[#140e0a]/20 px-2 py-0.5 font-mono text-[11px]">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Clean Sticky Filter & Search Bar (wrapping cleanly on desktop so zero pills ever clip!) */}
        <div className="sticky top-[62px] z-30 -mx-5 border-b border-white/10 bg-[#0e0b09]/94 px-5 py-4 backdrop-blur-2xl md:-mx-10 md:px-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <Search className="pointer-events-none absolute top-1/2 start-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isAr ? "ابحث عن طبق أو مشروب..." : "Search dishes or drinks..."}
                  className="h-10 w-full rounded-full border border-white/14 bg-white/[0.04] ps-9 pe-4 text-xs text-white placeholder:text-white/40 outline-none transition focus:border-[#dfbe8d]"
                />
              </div>

              <span className="hidden text-xs text-white/45 sm:inline">
                {isAr
                  ? `عرض ${filteredItems.length} صنف مختار`
                  : `Showing ${filteredItems.length} curated dishes`}
              </span>
            </div>

            <div className="cavo-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeCategory === "all"
                    ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                    : "border-white/12 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                {isAr ? `الكل (${menuItems.length})` : `All (${menuItems.length})`}
              </button>

              {menuCategories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-transparent bg-[#dfbe8d] text-[#140e0a]"
                        : "border-white/12 bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {cat.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dish Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-3xl italic text-white/80">
              {isAr ? "لم نجد أطباقاً مطابقة." : "No matching dishes found."}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearch("");
              }}
              className="mt-4 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-[#dfbe8d] hover:bg-white/5"
            >
              {isAr ? "عرض كل الأطباق" : "Reset filters"}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const qty = tray[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#15100c] transition-colors duration-400 hover:border-[#dfbe8d]/35"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1e1712]">
                    <Image
                      src={item.image}
                      alt={item.name[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15100c]/75 via-transparent to-transparent" />
                    {item.tags[0] && (
                      <span className="absolute top-3.5 start-3.5 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[10px] font-semibold text-[#dfbe8d] backdrop-blur-md">
                        {dietaryLabels[item.tags[0]][locale]}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display text-2xl font-semibold italic leading-snug text-white">
                          {item.name[locale]}
                        </h2>
                        <span className="shrink-0 font-mono text-sm font-bold text-[#dfbe8d]">
                          {item.priceEgp} {isAr ? "ج.م" : "EGP"}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/60">
                        {item.description[locale]}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-[11px] text-white/40">
                        {menuCategories.find((c) => c.id === item.category)?.label[locale]}
                      </span>

                      {qty > 0 ? (
                        <div className="flex items-center gap-2.5 rounded-full border border-[#dfbe8d]/45 bg-[#dfbe8d]/12 px-2.5 py-1">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Remove one"
                            className="text-white/80 hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[18px] text-center font-mono text-xs font-bold text-[#dfbe8d]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Add one"
                            className="text-white/80 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white/85 transition hover:border-[#dfbe8d] hover:bg-[#dfbe8d] hover:text-[#140e0a]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{isAr ? "أضف للحاسبة" : "Add to Tray"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Official Complete QR Menu Banner */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#dfbe8d]/25 bg-[#15100c] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#dfbe8d]">
              {isAr ? "القائمة الكاملة بالمطعم" : "COMPLETE DIGITAL TABLE MENU"}
            </p>
            <h2 className="font-display mt-2 text-3xl italic text-white">
              {isAr
                ? "استكشف أكثر من 378 صنفاً ومشروباً."
                : "Browse All 378+ Kitchen & Bar Creations."}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.masterQrMenuUrl[locale]}
              target="_blank"
              rel="noopener noreferrer"
              className="cavo-btn-primary inline-flex h-12 items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-[0.18em]"
            >
              <span>{isAr ? "فتح المنيو الكامل" : "Open Official QR Menu"}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              href={localePath(locale, "book")}
              className="cavo-btn-ghost inline-flex h-12 items-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <span>{isAr ? "احجز طاولة" : "Reserve Table"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </div>

      {/* FLOATING TABLE TRAY PILL WHEN ITEMS SELECTED */}
      {totalCount > 0 && !drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="cavo-btn-primary fixed end-5 bottom-6 z-40 inline-flex items-center gap-3 rounded-full px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
        >
          <Receipt className="h-4 w-4" />
          <span>
            {totalCount} {isAr ? "أصناف" : totalCount === 1 ? "Item" : "Items"}
          </span>
          <span className="font-mono">· {bill.estimatedTotal} EGP</span>
        </button>
      )}

      {/* SLIDE-OUT TABLE BILL ESTIMATOR DRAWER */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed top-0 end-0 z-50 flex h-full w-full max-w-md flex-col border-s border-white/12 bg-[#120e0b]/98 text-[#f5efe6] shadow-2xl backdrop-blur-2xl transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#dfbe8d]">
              {isAr ? "حاسبة الفاتورة التقديرية" : "PRE-VISIT BILL ESTIMATOR"}
            </p>
            <h2 className="font-display mt-0.5 text-2xl italic text-white">
              {isAr ? "اختيارات الطاولة" : "Your Table Tray"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close tray"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {trayEntries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Receipt className="mb-3 h-8 w-8 text-white/30" />
              <p className="font-display text-2xl italic text-white/80">
                {isAr ? "الحاسبة فارغة" : "Your tray is empty"}
              </p>
              <p className="mt-1.5 max-w-xs text-xs text-white/50">
                {isAr
                  ? "أضف أطباقاً من المنيو لمعرفة الإجمالي شامل 12% خدمة و14% ضريبة قبل الزيارة."
                  : "Add dishes from the menu to estimate your total including 12% service and 14% VAT."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {trayEntries.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                      <Image src={item.image} alt={item.name[locale]} fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg italic text-white">
                        {item.name[locale]}
                      </p>
                      <p className="font-mono text-xs text-[#dfbe8d]">
                        {item.priceEgp * qty} EGP
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-2 py-1">
                      <button type="button" onClick={() => updateQty(item.id, -1)} className="text-white/75 hover:text-white">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono text-xs font-bold">{qty}</span>
                      <button type="button" onClick={() => updateQty(item.id, 1)} className="text-white/75 hover:text-white">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -qty)}
                      aria-label="Remove item"
                      className="text-white/35 hover:text-rose-400"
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
          <div className="space-y-3 border-t border-white/10 bg-black/30 px-6 py-5 text-xs">
            <div className="flex justify-between text-white/60">
              <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
              <span className="font-mono">{bill.subtotal} EGP</span>
            </div>
            <div className="flex justify-between text-white/60">
              <span>{isAr ? "الخدمة (12%)" : "Service Charge (12%)"}</span>
              <span className="font-mono">{bill.serviceCharge} EGP</span>
            </div>
            <div className="flex justify-between text-white/60">
              <span>{isAr ? "ضريبة القيمة المضافة (14%)" : "VAT (14%)"}</span>
              <span className="font-mono">{bill.vat} EGP</span>
            </div>

            <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
              <span className="font-semibold uppercase tracking-widest text-white/80">
                {isAr ? "الإجمالي التقديري" : "Estimated Total"}
              </span>
              <span className="font-mono text-xl font-bold text-[#dfbe8d]">
                {bill.estimatedTotal} EGP
              </span>
            </div>

            {/* Split Between Guests */}
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
              <span className="text-white/65">
                {isAr ? "تقسيم على" : "Split between"}{" "}
                <strong className="text-white">{splitBy}</strong>
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-[#dfbe8d]">
                  {perPerson} EGP / {isAr ? "فرد" : "guest"}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSplitBy((n) => Math.max(1, n - 1))}
                    className="rounded-md border border-white/15 px-1.5 py-0.5 hover:bg-white/10"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplitBy((n) => Math.min(12, n + 1))}
                    className="rounded-md border border-white/15 px-1.5 py-0.5 hover:bg-white/10"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <a
              href={buildTrayWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="cavo-btn-primary mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-extrabold uppercase tracking-[0.18em]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{isAr ? "شارك الاختيارات عبر واتساب" : "Share Selection on WhatsApp"}</span>
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
