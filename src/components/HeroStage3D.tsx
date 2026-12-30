"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createConfiguredRenderer,
  createRadialGlowTexture,
} from "@/lib/threeHelpers";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function HeroStage3D() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { getMetrics } = useSmoothScroll();

  useEffect(() => {
    const stageEl = stageRef.current;
    const glowEl = glowRef.current;
    const videoEl = videoRef.current;
    const canvas = canvasRef.current;

    if (videoEl) {
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      videoEl.volume = 0;
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may wait for gesture in restricted browsers; muted stays enforced.
        });
      }
    }

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let emberGeo: THREE.BufferGeometry | null = null;
    let emberMat: THREE.PointsMaterial | null = null;
    let emberTex: THREE.CanvasTexture | null = null;
    const emberCount = 36;
    const emberSeeds = new Float32Array(emberCount);

    const resizeCanvas = () => {
      if (!canvas || !renderer || !camera) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth || window.innerWidth;
      const h = parent.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    if (canvas) {
      try {
        renderer = createConfiguredRenderer(canvas, true);
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
        camera.position.set(0, 0, 10);

        const emberPositions = new Float32Array(emberCount * 3);
        for (let i = 0; i < emberCount; i++) {
          emberPositions[i * 3] = 0.2 + (Math.random() - 0.3) * 5.6;
          emberPositions[i * 3 + 1] = -3.2 + Math.random() * 6.2;
          emberPositions[i * 3 + 2] = -1.2 + Math.random() * 2.2;
          emberSeeds[i] = Math.random() * Math.PI * 2;
        }
        emberGeo = new THREE.BufferGeometry();
        emberGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(emberPositions, 3)
        );
        emberTex = createRadialGlowTexture(
          "rgba(255, 58, 48, 0.55)",
          "rgba(255, 30, 45, 0.16)",
          "rgba(0, 0, 0, 0)",
          64
        );
        emberMat = new THREE.PointsMaterial({
          map: emberTex,
          size: 0.2,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        scene.add(new THREE.Points(emberGeo, emberMat));
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
      } catch {
        renderer = null;
      }
    }

    const timer = new THREE.Timer();
    timer.connect(document);
    let rafId = 0;

    const animate = (timestamp?: number) => {
      rafId = requestAnimationFrame(animate);
      timer.update(timestamp);
      const t = timer.getElapsed();
      const { scroll, velocity } = getMetrics();
      const scrollNorm = Math.min(1.2, scroll / Math.max(1, window.innerHeight));

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.055;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.055;

      if (stageEl) {
        const tx = currentMouse.x * -14;
        const ty = currentMouse.y * 8 + scrollNorm * 24;
        const scale = 1.03 + scrollNorm * 0.045;
        const rotY = currentMouse.x * 2.2;
        const rotX = currentMouse.y * 1.4;
        stageEl.style.transform = `perspective(1200px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      if (glowEl) {
        const pulse = 0.85 + Math.sin(t * 2.0) * 0.15;
        glowEl.style.opacity = pulse.toFixed(3);
      }

      if (renderer && scene && camera && emberGeo) {
        const posAttr = emberGeo.attributes.position as THREE.BufferAttribute;
        const velBoost = Math.min(0.014, Math.abs(velocity) * 0.0004);
        for (let i = 0; i < emberCount; i++) {
          let y = posAttr.getY(i) + 0.006 + velBoost;
          if (y > 3.1) y = -3.2;
          posAttr.setY(i, y);
          posAttr.setX(
            i,
            posAttr.getX(i) + Math.sin(t * 0.75 + emberSeeds[i]) * 0.0024
          );
        }
        posAttr.needsUpdate = true;
        camera.position.x = currentMouse.x * 0.2;
        camera.position.y = currentMouse.y * 0.12;
        renderer.render(scene, camera);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      timer.dispose();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resizeCanvas);
      emberTex?.dispose();
      emberGeo?.dispose();
      emberMat?.dispose();
      renderer?.dispose();
    };
  }, [getMetrics]);

  return (
    <div
      aria-label="Interactive volcanic igneous rock and crimson sneaker video stage"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070709]"
    >
      {/* Subtle pulsing magma-crimson aura */}
      <div
        ref={glowRef}
        className="absolute right-[8%] bottom-[14%] h-[420px] w-[420px] rounded-full bg-[#FF1E2D]/20 blur-[125px] md:right-[12%] md:bottom-[18%] md:h-[540px] md:w-[540px]"
      />

      {/* Interactive silent volcanic rock & sneaker video stage (always dark obsidian) */}
      <div
        ref={stageRef}
        className="absolute inset-x-0 bottom-[-4px] h-[56vh] will-change-transform md:inset-x-auto md:top-[56px] md:right-[-10%] md:bottom-[-12px] md:h-auto md:w-[92vw] lg:right-[-8%] lg:w-[82vw] xl:right-[-5%] xl:w-[76vw]"
      >
        <video
          ref={videoRef}
          src="/hero/hero-volcanic-stage.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onVolumeChange={(e) => {
            const v = e.currentTarget;
            if (!v.muted || v.volume !== 0) {
              v.muted = true;
              v.volume = 0;
            }
          }}
          className="h-full w-full object-cover object-center select-none"
        />

        {/* Seamless edge feathering into #070709 void */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#070709] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070709]/85 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[34%] bg-gradient-to-r from-[#070709] via-[#070709]/65 to-transparent md:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-[#070709] to-transparent md:block" />
      </div>

      {/* Subtle floating volcanic crimson embers */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </div>
  );
}
