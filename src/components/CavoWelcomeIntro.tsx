"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";

// Single seamless unsplit real CAVO Island film for the on-demand Film Lightbox
const OFFICIAL_FILM_SRC = "/media/video/cavo-official-intro-mobile.mp4";
const OFFICIAL_FILM_POSTER = "/media/video/cavo-official-poster-mobile.jpg";

export function triggerCavoIntroReplay() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("cavo:replay-intro"));
  }
}

export function WatchIntroFilmButton({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={triggerCavoIntroReplay}
      className={
        className ||
        "cavo-btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em]"
      }
    >
      <Play className="h-3.5 w-3.5 fill-current text-[#C7A480]" />
      <span>{locale === "ar" ? "شاهد الفيلم" : "Watch Film"}</span>
    </button>
  );
}

/**
 * On-demand Cinema Film Lightbox (never blocks initial page load).
 */
export function CavoWelcomeIntro({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("cavo:replay-intro", onOpen);
    return () => window.removeEventListener("cavo:replay-intro", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const video = videoRef.current;
    if (video) {
      video.src = OFFICIAL_FILM_SRC;
      video.poster = OFFICIAL_FILM_POSTER;
      video.load();
      video.play().catch(() => {});
    }

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? "فيلم كافو الرسمي" : "CAVO Island Official Film"}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#151920]/94 p-4 backdrop-blur-xl sm:p-8"
    >
      <div className="cavo-wave-dark relative w-full max-w-md border border-[#F5F1E8]/15 p-4 shadow-2xl sm:p-5">
        <div className="mb-4 flex items-center justify-between px-1">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C7A480]">
              CAVO ISLAND · ZAMALEK
            </p>
            <h2 className="font-display text-2xl font-normal italic text-[#F5F1E8]">
              {isAr ? "جولة داخل كافو على النيل" : "A Moment on the Nile"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={isAr ? "إغلاق" : "Close film"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8]/80 transition hover:border-[#C7A480] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto aspect-[9/16] max-h-[75svh] w-full overflow-hidden bg-black">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            controls
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
