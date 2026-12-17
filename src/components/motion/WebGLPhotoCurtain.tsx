"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface WebGLPhotoCurtainProps {
  src: string;
  className?: string;
  intensity?: number;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Photorealistic Nile Silk Water-Refraction & Golden Sunlight Glint Shader:
 * Keeps 100% of CAVO's authentic HD photography crisp when resting, and introduces
 * liquid Nile light-refraction + warm bronze specular sheen as the pointer glides across it.
 */
const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform float uHover;
  uniform float uTime;
  uniform float uIntensity;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 img) {
    float screenRatio = res.x / max(res.y, 1.0);
    float imgRatio = img.x / max(img.y, 1.0);
    vec2 scale = screenRatio > imgRatio
      ? vec2(1.0, imgRatio / screenRatio)
      : vec2(screenRatio / imgRatio, 1.0);
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uv = coverUv(vUv, uResolution, uImageSize);

    // Distance from pointer in aspect-corrected space
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 diff = vUv - uMouse;
    diff.x *= aspect;
    float dist = length(diff);

    // Organic concentric Nile ripple near pointer
    float rippleWave = sin(dist * 24.0 - uTime * 3.8) * exp(-dist * 4.4);
    float drift = sin(vUv.y * 10.0 + uTime * 1.1) * 0.0009;
    vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
    vec2 displacedUv = uv + (dir * rippleWave * 0.011 + vec2(drift, 0.0)) * uHover * uIntensity;

    // Gentle chromatic depth split only on active ripple edge
    float ca = rippleWave * 0.0022 * uHover * uIntensity;
    float r = texture2D(uTexture, displacedUv + vec2(ca, 0.0)).r;
    float g = texture2D(uTexture, displacedUv).g;
    float b = texture2D(uTexture, displacedUv - vec2(ca, 0.0)).b;
    vec3 color = vec3(r, g, b);

    // Warm champagne-gold Nile sunlight glint tracking cursor softly
    float sheen = exp(-dist * 3.2) * 0.13 * uHover * uIntensity;
    vec3 goldTint = vec3(0.78, 0.643, 0.502); // #C7A480
    color = mix(color, color + goldTint * 0.55, sheen);

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Progressive-enhancement Three.js WebGL photo shader overlay.
 * - Renders cleanly over an SSR Next/Image fallback (zero flash, zero CLS).
 * - Only initializes on fine-pointer desktop upon first pointerenter (zero idle GPU contexts or extra image fetches).
 * - Properly disposes geometry, material, texture, and renderer on unmount.
 */
export function WebGLPhotoCurtain({
  src,
  className = "",
  intensity = 1.0,
}: WebGLPhotoCurtainProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let texture: THREE.Texture | null = null;
    let io: IntersectionObserver | null = null;
    let rafId = 0;
    let inView = false;
    let disposed = false;
    let initStarted = false;

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    let targetHover = 0;
    let currentHover = 0;
    let startTime = performance.now();

    const renderLoop = (now: number) => {
      if (disposed || !inView || !renderer || !scene || !camera || !material) {
        rafId = 0;
        return;
      }

      currentHover += (targetHover - currentHover) * 0.09;
      currentMouse.lerp(targetMouse, 0.12);
      material.uniforms.uHover.value = currentHover;
      material.uniforms.uTime.value = (now - startTime) * 0.001;

      renderer.render(scene, camera);

      if (currentHover > 0.004 || targetHover > 0) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!rafId && inView && material) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const onResize = () => {
      if (!renderer || !material) return;
      const rect = host.getBoundingClientRect();
      renderer.setSize(Math.max(rect.width, 1), Math.max(rect.height, 1), false);
      material.uniforms.uResolution.value.set(
        Math.max(rect.width, 1),
        Math.max(rect.height, 1)
      );
      if (scene && camera) renderer.render(scene, camera);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      setReady(false);
    };

    const init = () => {
      if (disposed || initStarted || renderer) return;
      initStarted = true;
      startTime = performance.now();

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = host.getBoundingClientRect();
      renderer.setPixelRatio(dpr);
      renderer.setSize(Math.max(rect.width, 1), Math.max(rect.height, 1), false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);
      host.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView) {
            if (targetHover > 0) wake();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "140px" }
      );
      io.observe(host);
      window.addEventListener("resize", onResize);

      const loader = new THREE.TextureLoader();
      loader.load(src, (tex) => {
        if (disposed || !renderer || !scene || !camera) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        texture = tex;

        const img = tex.image as { width?: number; height?: number } | undefined;
        geometry = new THREE.PlaneGeometry(2, 2);
        material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms: {
            uTexture: { value: tex },
            uMouse: { value: currentMouse },
            uResolution: {
              value: new THREE.Vector2(
                Math.max(host.clientWidth, 1),
                Math.max(host.clientHeight, 1)
              ),
            },
            uImageSize: {
              value: new THREE.Vector2(img?.width || 1600, img?.height || 900),
            },
            uHover: { value: 0 },
            uTime: { value: 0 },
            uIntensity: { value: intensity },
          },
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        renderer.render(scene, camera);
        setReady(true);
        if (targetHover > 0 && inView) {
          wake();
        }
      });
    };

    const updatePointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetMouse.x = Math.min(
        Math.max((e.clientX - rect.left) / Math.max(rect.width, 1), 0),
        1
      );
      targetMouse.y =
        1 -
        Math.min(
          Math.max((e.clientY - rect.top) / Math.max(rect.height, 1), 0),
          1
        );
      inView = true;
      targetHover = 1;
      if (!initStarted) {
        currentMouse.copy(targetMouse);
        init();
      } else {
        wake();
      }
    };

    const onLeave = () => {
      targetHover = 0;
      wake();
    };

    // Walk past any pointer-events-none wrapper (e.g. background CurtainMediaFrame)
    let interactionTarget: HTMLElement | null = host.parentElement;
    while (
      interactionTarget &&
      interactionTarget !== document.body &&
      window.getComputedStyle(interactionTarget).pointerEvents === "none"
    ) {
      interactionTarget = interactionTarget.parentElement;
    }

    interactionTarget?.addEventListener("pointerenter", updatePointer, {
      passive: true,
    });
    interactionTarget?.addEventListener("pointermove", updatePointer, {
      passive: true,
    });
    interactionTarget?.addEventListener("pointerleave", onLeave);

    return () => {
      disposed = true;
      io?.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      interactionTarget?.removeEventListener("pointerenter", updatePointer);
      interactionTarget?.removeEventListener("pointermove", updatePointer);
      interactionTarget?.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      geometry?.dispose();
      material?.dispose();
      texture?.dispose();
      if (renderer) {
        renderer.domElement.removeEventListener(
          "webglcontextlost",
          onContextLost
        );
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [src, intensity]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-500 ${
        ready ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  );
}
