"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type CursorMode = "default" | "pointer" | "explore" | "view" | "play" | "reserve";

const CURSOR_LABELS: Record<Exclude<CursorMode, "default" | "pointer">, Record<Locale, string>> = {
  explore: { en: "Explore", ar: "استكشف" },
  view: { en: "View", ar: "عرض" },
  play: { en: "Film", ar: "الفيلم" },
  reserve: { en: "Reserve", ar: "احجز" },
};

/**
 * Refined Desktop-Only Editorial Pointer Follower:
 * - Only mounts on fine-pointer hover-capable devices without reduced-motion.
 * - Never hides the native OS cursor (zero accessibility or precision compromise).
 * - Smoothly expands into a champagne-ink badge when hovering elements tagged with [data-cursor].
 */
export function EditorialCursor({ locale }: { locale: Locale }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;
    let running = false;

    const animate = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.18;
      currentY += dy * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = requestAnimationFrame(animate);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      startLoop();

      const target = e.target as HTMLElement | null;
      const customEl = target?.closest<HTMLElement>("[data-cursor]");
      if (customEl) {
        const val = customEl.dataset.cursor as CursorMode | undefined;
        if (val && val in CURSOR_LABELS) {
          setMode(val);
          return;
        }
      }
      const interactive = target?.closest("a, button, input, select, textarea");
      setMode(interactive ? "pointer" : "default");
    };

    const onLeave = () => setVisible(false);
    const onScroll = () => setMode("default");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const isPill = mode !== "default" && mode !== "pointer";
  const label = isPill ? CURSOR_LABELS[mode][locale] : null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[120] hidden items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-250 ease-out lg:flex ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        isPill
          ? "h-14 w-14 border border-[#C7A480]/70 bg-[#151920]/88 text-[#F5F1E8] shadow-xl backdrop-blur-md"
          : mode === "pointer"
            ? "h-9 w-9 border border-[#6B4E34]/65 bg-[#C7A480]/12"
            : "h-6 w-6 border border-[#C7A480]/55 bg-transparent"
      }`}
      style={{ willChange: "transform" }}
    >
      {label && (
        <span
          className={`text-[10px] font-bold ${
            locale === "ar" ? "tracking-normal" : "uppercase tracking-[0.14em]"
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}
