"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __cavoLenis?: Lenis | null;
  }
}

/**
 * Global Smooth Scroll & Motion Engine:
 * - Lenis inertial scroll synchronized with GSAP ScrollTrigger on desktop/fine-pointer & modern touch.
 * - Automatic scroll-lock pause when modals/drawers set document.body.style.overflow = "hidden".
 * - GPU-composited 2px Champagne-Bronze scroll progress hairline at viewport top.
 * - Wraps the entire app in MotionConfig reducedMotion="user".
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateProgressBar = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(Math.max(window.scrollY / max, 0), 1);
      bar.style.transform = `scaleX(${ratio})`;
    };

    if (prefersReduced) {
      updateProgressBar();
      window.addEventListener("scroll", updateProgressBar, { passive: true });
      return () => window.removeEventListener("scroll", updateProgressBar);
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    window.__cavoLenis = lenis;

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      updateProgressBar();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sync Lenis pause/resume with modal body-overflow locks automatically
    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    updateProgressBar();

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__cavoLenis = null;
    };
  }, []);

  // Reset scroll cleanly & refresh ScrollTrigger on route navigation
  useEffect(() => {
    const lenis = window.__cavoLenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (progressRef.current) {
        progressRef.current.style.transform = "scaleX(0)";
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ultra-fine 2px Champagne Bronze Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#6B4E34] via-[#C7A480] to-[#6B4E34] rtl:origin-right"
          style={{ transform: "scaleX(0)", willChange: "transform" }}
        />
      </div>
      {children}
    </MotionConfig>
  );
}
