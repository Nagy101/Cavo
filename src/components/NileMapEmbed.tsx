"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, ExternalLink, MapPin } from "lucide-react";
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
      className={`isolate relative overflow-hidden rounded-3xl border border-white/12 bg-[#16110d] ${className}`}
    >
      {showLiveEmbed ? (
        <div className="relative h-full w-full">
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
            className="absolute top-3 end-3 rounded-full border border-white/20 bg-[#0e0b09]/85 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-black"
          >
            {isAr ? "عرض البطاقة" : "Back to View"}
          </button>
        </div>
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-9">
          <Image
            src="/media/hero/boat-nile-night.jpg"
            alt={siteConfig.address[locale]}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0b09]/95 via-[#0e0b09]/55 to-[#0e0b09]/35" />

          {/* Top Coordinates Pin */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dfbe8d]/35 bg-[#0e0b09]/70 px-3.5 py-1.5 text-[11px] font-semibold text-[#dfbe8d] backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              <span>{isAr ? "الزمالك · كورنيش النيل" : "ZAMALEK · NILE CORNICHE"}</span>
            </span>
            <span className="hidden rounded-full border border-white/15 bg-[#0e0b09]/65 px-3 py-1 font-mono text-[10px] text-white/70 backdrop-blur-md sm:inline">
              30.0688° N · 31.2248° E
            </span>
          </div>

          {/* Bottom Location & Interactive Actions */}
          <div className="relative z-10 space-y-4">
            <div>
              <p className="font-display text-3xl italic text-white sm:text-4xl">
                {siteConfig.address[locale]}
              </p>
              <p className="mt-1 text-xs text-white/70 sm:text-sm">
                {siteConfig.landmarkNote[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCavoEvent("directions_click", { source: "map_card" })
                }
                className="cavo-btn-primary inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-xs font-extrabold uppercase tracking-[0.16em]"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{isAr ? "افتح في خرائط جوجل" : "Open Google Maps"}</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <button
                type="button"
                onClick={() => setShowLiveEmbed(true)}
                className="cavo-btn-ghost inline-flex h-10 items-center rounded-full px-4 text-xs font-semibold"
              >
                {isAr ? "معاينة الخريطة هنا" : "Load Embedded Map"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
