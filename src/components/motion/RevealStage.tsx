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

    // Never hide elements already in or above the viewport on mount.
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) {
      return;
    }

    let revealed = false;
    let observer: IntersectionObserver | null = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.72,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    };

    const onScroll = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight) {
        reveal();
      }
    };

    gsap.set(el, { opacity: 0, y });

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Re-check immediately in case layout shifted before observer attached.
    onScroll();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      gsap.killTweensOf(el);
    };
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

    let revealed = false;
    let observer: IntersectionObserver | null = null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      gsap.to(outer, {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "clipPath,opacity",
      });
    };

    const onScroll = () => {
      if (outer.getBoundingClientRect().top <= window.innerHeight) {
        reveal();
      }
    };

    if (outer.getBoundingClientRect().top > window.innerHeight * 0.98) {
      gsap.set(outer, { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.2 });
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            reveal();
          }
        },
        { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
      );
      observer.observe(outer);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const ctx = parallax
      ? gsap.context(() => {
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
        }, outer)
      : null;

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      gsap.killTweensOf(outer);
      ctx?.revert();
    };
  }, [parallax]);

  const hasPositionClass = /\b(absolute|fixed|sticky|relative)\b/.test(className);

  return (
    <div
      ref={outerRef}
      data-cursor={cursor}
      className={`${hasPositionClass ? "" : "relative "}overflow-hidden ${className}`}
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
