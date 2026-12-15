"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/lib/i18n";

const OFFICIAL_FILM_SRC = "/media/video/cavo-official-intro-mobile.mp4";
const OFFICIAL_FILM_POSTER = "/media/video/cavo-official-poster-mobile.jpg";
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      data-cursor="play"
      className={
        className ||
        `cavo-btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold ${
          locale === "ar" ? "" : "uppercase tracking-[0.18em]"
        }`
      }
    >
      <Play className="h-3.5 w-3.5 fill-current text-[#C7A480]" />
      <span>{locale === "ar" ? "شاهد الفيلم" : "Watch Film"}</span>
    </button>
  );
}

/**
 * On-demand Motion-Animated Cinema Film Lightbox (never blocks initial page load).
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

    let activeVideo: HTMLVideoElement | null = null;
    const raf = requestAnimationFrame(() => {
      const video = videoRef.current;
      if (video) {
        activeVideo = video;
        video.src = OFFICIAL_FILM_SRC;
        video.poster = OFFICIAL_FILM_POSTER;
        video.load();
        video.play().catch(() => {});
      }
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (activeVideo) {
        activeVideo.pause();
        activeVideo.removeAttribute("src");
        activeVideo.load();
      }
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cavo-film-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "فيلم كافو الرسمي" : "CAVO Island Official Film"}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#151920]/94 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
            className="cavo-wave-dark relative w-full max-w-md border border-[#F5F1E8]/15 p-4 shadow-2xl sm:p-5"
          >
            <div className="mb-4 flex items-center justify-between px-1">
              <div>
                <p
                  dir="ltr"
                  className="cavo-latin-track text-[10px] font-bold uppercase text-[#C7A480]"
                >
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-[#F5F1E8]/80 transition hover:border-[#C7A480] hover:text-white active:scale-95"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
