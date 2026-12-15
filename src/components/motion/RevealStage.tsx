"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * GSAP ScrollTrigger calibrated editorial rise reveal.
 * Runs once per viewport entry, cleans up via gsap.context(), collapses under prefers-reduced-motion.
 */
export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          delay,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface CurtainMediaFrameProps {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
  cursor?: "explore" | "view" | "play" | "reserve";
}

/**
 * Awwwards Clip-Path Curtain Reveal + Internal Scroll Parallax Frame.
 * Unveils real HD photography with a smooth vertical curtain while scrubbing subtle vertical parallax inside.
 */
export function CurtainMediaFrame({
  children,
  className = "",
  parallax = true,
  cursor,
}: CurtainMediaFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        outer,
        { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.2 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "clipPath,opacity",
          scrollTrigger: {
            trigger: outer,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          inner,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, outer);

    return () => ctx.revert();
  }, [parallax]);

  return (
    <div
      ref={outerRef}
      data-cursor={cursor}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={innerRef}
        className="relative h-full w-full"
        style={{ willChange: "transform" }}
      >
        {children}
      </div>
    </div>
  );
}
