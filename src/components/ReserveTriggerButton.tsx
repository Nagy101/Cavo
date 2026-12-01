"use client";

import type { ReactNode } from "react";
import { openCavoReserve } from "@/components/ReservationOverlay";
import type { VenueSlug } from "@/data/venues";

interface ReserveTriggerButtonProps {
  venue?: VenueSlug;
  className?: string;
  children: ReactNode;
}

export function ReserveTriggerButton({
  venue,
  className = "",
  children,
}: ReserveTriggerButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openCavoReserve(venue)}
      className={className}
    >
      {children}
    </button>
  );
}
