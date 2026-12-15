"use client";

import { useRef } from "react";

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Tactile desktop-only magnetic pull wrapper (fine pointer only, max ±6px, GPU transform).
 * Resets cleanly with exponential ease-out on pointer leave.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className = "inline-block",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(
      -7,
      Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * strength)
    );
    const dy = Math.max(
      -6,
      Math.min(6, (e.clientY - (rect.top + rect.height / 2)) * strength)
    );
    el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={className}
      style={{
        transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
