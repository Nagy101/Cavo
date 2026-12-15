"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, ExternalLink, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CairoLiveStatus } from "@/components/CairoLiveStatus";
import { WebGLPhotoCurtain } from "@/components/motion/WebGLPhotoCurtain";
import { siteConfig } from "@/data/site";
import { trackCavoEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

interface NileMapEmbedProps {
  locale: Locale;
  className?: string;
}

export function NileMapEmbed({ locale, className = "" }: NileMapEmbedProps) {
  const isAr = locale === "ar";
  const [showLiveEmbed, setShowLiveEmbed] = useState(false);

  return (
    <div
      className={`isolate relative overflow-hidden border border-[#F5F1E8]/15 bg-[#101319] ${className}`}
    >
      <AnimatePresence mode="wait">
        {showLiveEmbed ? (
          <motion.div
            key="live-map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="relative h-full w-full"
          >
            <iframe
              title={
                isAr
                  ? "خريطة موقع كافو آيلاند بالزمالك"
                  : "CAVO Island Nile City Boat Map"
              }
              src={siteConfig.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={() => setShowLiveEmbed(false)}
              className="absolute top-3 end-3 rounded-full border border-white/20 bg-[#151920]/90 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-black active:scale-95"
            >
              {isAr ? "عودة" : "Close Map"}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="arch-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="relative flex h-full w-full flex-col justify-between p-7 sm:p-10"
          >
            <Image
              src="/media/real/boat-arch-hd.jpg"
              alt={siteConfig.address[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center opacity-70"
            />
            <WebGLPhotoCurtain
              src="/media/real/boat-arch-hd.jpg"
              intensity={0.85}
              className="opacity-70"
            />
            <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#151920]/95 via-[#151920]/48 to-[#151920]/30" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-2 text-[10.5px] font-bold text-[#C7A480] ${
                  isAr ? "" : "uppercase tracking-[0.26em]"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {isAr ? "الزمالك · كورنيش النيل" : "ZAMALEK · NILE CORNICHE"}
                </span>
              </span>
              <span
                dir="ltr"
                className="hidden font-mono text-[11px] tabular-nums text-[#F5F1E8]/70 sm:inline"
              >
                [ 30° 04&apos; 08&quot; N, 31° 13&apos; 29&quot; E ]
              </span>
            </div>

            <div className="relative z-10 space-y-5">
              <div className="space-y-2">
                <CairoLiveStatus locale={locale} tone="dark" />
                <p className="font-display text-3xl italic text-[#F5F1E8] sm:text-4xl">
                  {siteConfig.address[locale]}
                </p>
                <p className="text-xs text-[#F5F1E8]/75 sm:text-sm">
                  {siteConfig.hoursInstagramNote[locale]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCavoEvent("directions_click", { source: "map_card" })
                  }
                  className={`cavo-btn-alabaster inline-flex h-11 items-center gap-2 rounded-full px-6 text-[11px] font-bold ${
                    isAr ? "" : "uppercase tracking-[0.2em]"
                  }`}
                >
                  <Compass className="h-3.5 w-3.5 text-[#6B4E34]" />
                  <span>{isAr ? "افتح خرائط جوجل" : "Open Directions"}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  type="button"
                  onClick={() => setShowLiveEmbed(true)}
                  className={`cavo-btn-ghost inline-flex h-11 items-center rounded-full px-5 text-[11px] font-semibold ${
                    isAr ? "" : "uppercase tracking-[0.18em]"
                  }`}
                >
                  {isAr ? "عرض الخريطة هنا" : "Load Live Map"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
