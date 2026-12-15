"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass, RotateCcw } from "lucide-react";
import type { Locale } from "@/lib/i18n";

interface VirtualTour360ViewerProps {
  locale: Locale;
  panoramaUrl?: string | null;
  providerUrl?: string | null;
  venueLabel: string;
  className?: string;
}

/**
 * Production-Ready 360° Nile Venue Tour Engine (wired to futureFeaturesConfig.virtualTour360):
 * - If a Matterport / Kuula providerUrl is configured, renders the live 360° embed cleanly.
 * - If a real equirectangular 360° panorama photo (.jpg/.webp) is supplied, mounts an interactive
 *   Three.js inverted photosphere with smooth damped drag-to-look inertia and clean GPU disposal.
 */
export function VirtualTour360Viewer({
  locale,
  panoramaUrl,
  providerUrl,
  venueLabel,
  className = "h-[420px]",
}: VirtualTour360ViewerProps) {
  const isAr = locale === "ar";
  const mountRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!panoramaUrl || providerUrl) return;
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const rect = container.getBoundingClientRect();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(Math.max(rect.width, 1), Math.max(rect.height, 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      72,
      Math.max(rect.width, 1) / Math.max(rect.height, 1),
      0.1,
      1100
    );

    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1);

    let material: THREE.MeshBasicMaterial | null = null;
    let texture: THREE.Texture | null = null;

    const loader = new THREE.TextureLoader();
    loader.load(panoramaUrl, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      texture = tex;
      material = new THREE.MeshBasicMaterial({ map: tex });
      scene.add(new THREE.Mesh(geometry, material));
      setLoaded(true);
    });

    let lon = 0;
    let lat = 0;
    let targetLon = 0;
    let targetLat = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startLon = 0;
    let startLat = 0;
    let rafId = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLon = targetLon;
      startLat = targetLat;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      targetLon = (startX - e.clientX) * 0.14 + startLon;
      targetLat = Math.max(-75, Math.min(75, (e.clientY - startY) * 0.14 + startLat));
    };
    const onUp = () => {
      dragging = false;
    };

    const onResize = () => {
      const r = container.getBoundingClientRect();
      camera.aspect = Math.max(r.width, 1) / Math.max(r.height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(Math.max(r.width, 1), Math.max(r.height, 1));
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerup", onUp);
    window.addEventListener("resize", onResize);

    const animate = () => {
      if (disposed) return;
      if (!dragging) targetLon += 0.03;
      lon += (targetLon - lon) * 0.08;
      lat += (targetLat - lat) * 0.08;
      const phi = THREE.MathUtils.degToRad(90 - lat);
      const theta = THREE.MathUtils.degToRad(lon);
      camera.lookAt(
        500 * Math.sin(phi) * Math.cos(theta),
        500 * Math.cos(phi),
        500 * Math.sin(phi) * Math.sin(theta)
      );
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material?.dispose();
      texture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [panoramaUrl, providerUrl]);

  if (providerUrl) {
    return (
      <div className={`relative overflow-hidden border border-[#151920]/12 bg-[#151920] ${className}`}>
        <iframe
          src={providerUrl}
          title={`${venueLabel} 360° Tour`}
          allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
          className="h-full w-full border-0"
          loading="lazy"
        />
      </div>
    );
  }

  if (!panoramaUrl) return null;

  return (
    <div
      className={`relative overflow-hidden border border-[#151920]/12 bg-[#151920] ${className}`}
    >
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-4 start-4 flex items-center gap-2 rounded-full border border-[#F5F1E8]/20 bg-[#151920]/75 px-3.5 py-1.5 text-[11px] font-medium text-[#F5F1E8] backdrop-blur-md">
        <Compass className="h-3.5 w-3.5 text-[#C7A480]" />
        <span>
          {loaded
            ? isAr
              ? `اسحب للتجول 360° داخل ${venueLabel}`
              : `Drag to explore ${venueLabel} in 360°`
            : isAr
              ? "جاري تحميل الجولة البانورامية..."
              : "Loading 360° panorama..."}
        </span>
      </div>
      <div className="pointer-events-none absolute top-4 end-4 flex items-center gap-1.5 rounded-full border border-[#C7A480]/35 bg-[#151920]/70 px-3 py-1 font-mono text-[10px] text-[#C7A480] backdrop-blur-md">
        <RotateCcw className="h-3 w-3" />
        <span>360°</span>
      </div>
    </div>
  );
}
