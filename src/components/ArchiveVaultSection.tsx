"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ArrowDown, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { ARCHIVE_RACKS_15, ArchiveCubby } from "@/data/sneakers";
import {
  createConfiguredRenderer,
  createRadialGlowTexture,
  createVolumetricSneakerRig,
} from "@/lib/threeHelpers";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useStore } from "@/context/StoreContext";

const STAGE_STEPS = [
  { id: 0, label: "Overview", yaw: -0.15, pitch: 0.04, zoomZ: 10.6, shoeX: 0.4 },
  { id: 1, label: "Colourway", yaw: -0.45, pitch: 0.1, zoomZ: 9.8, shoeX: 0.45 },
  { id: 2, label: "Up Close", yaw: 0.48, pitch: 0.06, zoomZ: 9.15, shoeX: 0.55 },
  { id: 3, label: "By The Numbers", yaw: 0.12, pitch: -0.24, zoomZ: 9.5, shoeX: 0.45 },
  { id: 4, label: "Action", yaw: -0.58, pitch: 0.08, zoomZ: 10.2, shoeX: 0.35 },
];

export function ArchiveVaultSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const { addToBag } = useStore();

  const [mode, setMode] = useState<"wall" | "stage">("wall");
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [stageStep, setStageStep] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<number>(9.5);

  const modeRef = useRef<"wall" | "stage">("wall");
  const hoveredIdxRef = useRef<number>(0);
  const activeIdxRef = useRef<number>(0);
  const stageStepRef = useRef<number>(0);
  const dragRotationRef = useRef({ x: 0.04, y: -0.15 });
  const isDraggingRef = useRef(false);
  const pointerDownPosRef = useRef({ x: 0, y: 0 });
  const pointerLastPosRef = useRef({ x: 0, y: 0 });
  const switchStageSneakerRef = useRef<((idx: number) => void) | null>(null);
  const transitionCameraRef = useRef<
    ((nextMode: "wall" | "stage", stepIdx?: number) => void) | null
  >(null);

  const racks: ArchiveCubby[] = ARCHIVE_RACKS_15;
  const activeCubby = racks[activeIdx] ?? racks[0];
  const hoveredCubby = racks[hoveredIdx] ?? racks[0];
  const effectiveSize = activeCubby.sneaker.sizes.includes(selectedSize)
    ? selectedSize
    : activeCubby.sneaker.sizes[
        Math.floor(activeCubby.sneaker.sizes.length / 2)
      ];

  useEffect(() => {
    modeRef.current = mode;
    transitionCameraRef.current?.(mode, stageStepRef.current);
  }, [mode]);

  useEffect(() => {
    hoveredIdxRef.current = hoveredIdx;
  }, [hoveredIdx]);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
    switchStageSneakerRef.current?.(activeIdx);
  }, [activeIdx]);

  useEffect(() => {
    stageStepRef.current = stageStep;
    const preset = STAGE_STEPS[stageStep] ?? STAGE_STEPS[0];
    dragRotationRef.current = { x: preset.pitch, y: preset.yaw };
    if (modeRef.current === "stage") {
      transitionCameraRef.current?.("stage", stageStep);
    }
  }, [stageStep]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createConfiguredRenderer(canvas, false);
    } catch {
      return;
    }
    renderer.setClearColor(0x090a0c, 1);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(0x090a0c, 0.02);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
    const camState = {
      x: 0,
      y: -0.15,
      z: 11.4,
      lookX: 0,
      lookY: -0.15,
      lookZ: 0,
    };

    const podiumGroup = new THREE.Group();
    const wallGroup = new THREE.Group();

    const updateResponsiveScale = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      // Ensure all 5x3 cubbies fit edge-to-edge without bottom clipping
      const wallScale = w < 640 ? 0.56 : w < 1024 ? 0.78 : 0.96;
      wallGroup.scale.setScalar(wallScale);
      wallGroup.position.set(0, w < 640 ? 0.45 : 0.35, -1.8);

      const stepPreset = STAGE_STEPS[stageStepRef.current] ?? STAGE_STEPS[0];
      podiumGroup.position.set(
        w >= 900 ? stepPreset.shoeX : 0,
        w < 640 ? -0.45 : -0.12,
        4.6
      );
      podiumGroup.scale.setScalar(w < 640 ? 0.78 : 1);
    };

    scene.add(wallGroup);
    scene.add(podiumGroup);
    updateResponsiveScale();

    const ro = new ResizeObserver(updateResponsiveScale);
    ro.observe(container);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    const overheadKey = new THREE.DirectionalLight(0xfffbeb, 1.35);
    overheadKey.position.set(2, 9, 8);
    scene.add(overheadKey);

    const podiumSpot = new THREE.PointLight(0xd4ff2a, 0, 14, 1.5);
    podiumSpot.position.set(0.3, -0.4, 5.2);
    scene.add(podiumSpot);

    const podiumTopLight = new THREE.PointLight(0xffffff, 0, 14, 1.35);
    podiumTopLight.position.set(0.5, 2.8, 6.8);
    scene.add(podiumTopLight);

    // Matte dark studio floor (placed cleanly below podium at y = -1.2)
    const floorGeo = new THREE.PlaneGeometry(46, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090a0d,
      roughness: 0.88,
      metalness: 0.2,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -1.25, 4.6);
    floor.visible = false;
    scene.add(floor);

    // --- PART 1: 15-Pair (5 Across x 3 Down) AERIS Concrete Wall ---
    const wallBack = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 14),
      new THREE.MeshStandardMaterial({
        color: 0x0c0d10,
        roughness: 0.94,
        metalness: 0.08,
      })
    );
    wallBack.position.z = -0.65;
    wallGroup.add(wallBack);

    const cols = 5;
    const rows = 3;
    const cellW = 2.68;
    const cellH = 1.92;
    const loader = new THREE.TextureLoader();

    const textureCache = new Map<string, THREE.Texture>();
    const getTexture = (url: string) => {
      const existing = textureCache.get(url);
      if (existing) return existing;
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      textureCache.set(url, tex);
      return tex;
    };

    // Volumetric spotlight cone texture
    const coneMatTemplate = new THREE.MeshBasicMaterial({
      color: 0xd4ff2a,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    interface CubbyNode {
      index: number;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      shoeAnchor: THREE.Group;
      coneMat: THREE.MeshBasicMaterial;
      stripMat: THREE.MeshBasicMaterial;
      frameMat: THREE.LineBasicMaterial;
    }

    const cubbies: CubbyNode[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    const cubbyBoxGeo = new THREE.BoxGeometry(2.36, 1.56, 0.9);
    const cubbyEdgesGeo = new THREE.EdgesGeometry(cubbyBoxGeo);
    const hitPlaneGeo = new THREE.PlaneGeometry(2.38, 1.6);
    const stripGeo = new THREE.PlaneGeometry(1.15, 0.05);
    const coneGeo = new THREE.ConeGeometry(0.92, 1.35, 24, 1, true);
    const plinthGeo = new THREE.BoxGeometry(1.22, 0.22, 0.65);

    racks.forEach((rack, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = (col - (cols - 1) / 2) * cellW;
      const y = ((rows - 1) / 2 - row) * cellH;

      const cubbyGroup = new THREE.Group();
      cubbyGroup.position.set(x, y, 0);

      // Recessed dark cubby cavity
      const cavity = new THREE.Mesh(
        new THREE.PlaneGeometry(2.3, 1.52),
        new THREE.MeshStandardMaterial({
          color: 0x0e1014,
          roughness: 0.9,
          metalness: 0.1,
        })
      );
      cavity.position.z = -0.42;
      cubbyGroup.add(cavity);

      // Subtle AERIS shoebox plinth at bottom of cubby (matches Screenshot 2026-12-09 171245.png)
      const plinth = new THREE.Mesh(
        plinthGeo,
        new THREE.MeshStandardMaterial({
          color: 0x5c584e,
          roughness: 0.82,
          metalness: 0.1,
        })
      );
      plinth.position.set(0, -0.58, -0.05);
      cubbyGroup.add(plinth);

      // Subtle recessed border
      const frameMat = new THREE.LineBasicMaterial({
        color: 0x22252c,
        transparent: true,
        opacity: 0.7,
      });
      const frame = new THREE.LineSegments(cubbyEdgesGeo, frameMat);
      cubbyGroup.add(frame);

      // Overhead lime spotlight emitter + volumetric cone
      const stripMat = new THREE.MeshBasicMaterial({
        color: 0xd4ff2a,
        transparent: true,
        opacity: 0.45,
      });
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(0, 0.71, -0.1);
      cubbyGroup.add(strip);

      const coneMat = coneMatTemplate.clone();
      const cone = new THREE.Mesh(coneGeo, coneMat);
      cone.position.set(0, 0.05, -0.1);
      cubbyGroup.add(cone);

      // Sneaker inside cubby resting above plinth
      const shoeAnchor = new THREE.Group();
      shoeAnchor.position.set(0, -0.04, 0.08);
      const tex = getTexture(rack.sneaker.image);
      const rig = createVolumetricSneakerRig(tex, 1.38);
      shoeAnchor.add(rig);
      cubbyGroup.add(shoeAnchor);

      const hitMesh = new THREE.Mesh(
        hitPlaneGeo,
        new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0,
          depthWrite: false,
        })
      );
      hitMesh.position.z = 0.5;
      hitMesh.userData = { cubbyIndex: idx };
      cubbyGroup.add(hitMesh);

      wallGroup.add(cubbyGroup);
      hitMeshes.push(hitMesh);
      cubbies.push({
        index: idx,
        group: cubbyGroup,
        hitMesh,
        shoeAnchor,
        coneMat,
        stripMat,
        frameMat,
      });
    });

    // --- PART 2: Step-In Neon Lime Levitation Podium (AERIS Stage View) ---
    podiumGroup.visible = false;

    const outerVoltGeo = new THREE.RingGeometry(1.5, 1.57, 96);
    const outerVoltMat = new THREE.MeshBasicMaterial({
      color: 0xd4ff2a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.96,
    });
    const outerVoltRing = new THREE.Mesh(outerVoltGeo, outerVoltMat);
    outerVoltRing.rotation.x = -Math.PI / 2;
    outerVoltRing.position.y = -1.12;
    podiumGroup.add(outerVoltRing);

    const innerVoltGeo = new THREE.RingGeometry(1.12, 1.15, 96);
    const innerVoltMat = new THREE.MeshBasicMaterial({
      color: 0xd4ff2a,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const innerVoltRing = new THREE.Mesh(innerVoltGeo, innerVoltMat);
    innerVoltRing.rotation.x = -Math.PI / 2;
    innerVoltRing.position.y = -1.12;
    podiumGroup.add(innerVoltRing);

    const voltFloorGlowTex = createRadialGlowTexture(
      "rgba(212, 255, 42, 0.38)",
      "rgba(184, 255, 0, 0.1)",
      "rgba(0, 0, 0, 0)"
    );
    const voltFloorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshBasicMaterial({
        map: voltFloorGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    voltFloorGlow.rotation.x = -Math.PI / 2;
    voltFloorGlow.position.y = -1.125;
    podiumGroup.add(voltFloorGlow);

    const shadowTex = createRadialGlowTexture(
      "rgba(0, 0, 0, 0.92)",
      "rgba(0, 0, 0, 0.45)",
      "rgba(0, 0, 0, 0)"
    );
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.35, 1.35),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -1.115;
    podiumGroup.add(contactShadow);

    const podiumShoeHolder = new THREE.Group();
    podiumShoeHolder.position.set(0, 0.14, 0);
    podiumGroup.add(podiumShoeHolder);

    const mountStageSneaker = (idx: number) => {
      while (podiumShoeHolder.children.length > 0) {
        podiumShoeHolder.remove(podiumShoeHolder.children[0]);
      }
      const rack = racks[idx] ?? racks[0];
      const tex = getTexture(rack.sneaker.image);
      const rig = createVolumetricSneakerRig(tex, 2.55);
      podiumShoeHolder.add(rig);

      podiumShoeHolder.scale.setScalar(0.84);
      gsap.to(podiumShoeHolder.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.55,
        ease: "power3.out",
      });
    };

    mountStageSneaker(activeIdxRef.current);
    switchStageSneakerRef.current = mountStageSneaker;

    transitionCameraRef.current = (nextMode, stepIdx = 0) => {
      const w = container.clientWidth || window.innerWidth;
      const preset = STAGE_STEPS[stepIdx] ?? STAGE_STEPS[0];

      if (nextMode === "stage") {
        podiumGroup.visible = true;
        floor.visible = true;
        gsap.to(podiumGroup.position, {
          x: w >= 900 ? preset.shoeX : 0,
          duration: 0.8,
          ease: "power3.out",
        });
        gsap.to(camState, {
          x: 0,
          y: 0.35,
          z: preset.zoomZ,
          lookX: 0,
          lookY: -0.15,
          lookZ: 4.6,
          duration: 1.0,
          ease: "power3.inOut",
        });
        gsap.to(fog, { density: 0.088, duration: 0.9 });
        gsap.to(podiumSpot, { intensity: 14, duration: 0.9 });
        gsap.to(podiumTopLight, { intensity: 16, duration: 0.9 });
      } else {
        gsap.to(camState, {
          x: 0,
          y: -0.15,
          z: 11.4,
          lookX: 0,
          lookY: -0.15,
          lookZ: 0,
          duration: 1.0,
          ease: "power3.inOut",
          onComplete: () => {
            if (modeRef.current === "wall") {
              podiumGroup.visible = false;
              floor.visible = false;
            }
          },
        });
        gsap.to(fog, { density: 0.02, duration: 0.85 });
        gsap.to(podiumSpot, { intensity: 0, duration: 0.5 });
        gsap.to(podiumTopLight, { intensity: 0, duration: 0.5 });
      }
    };

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const pointerHover = { x: 0, y: 0 };

    const updateNdc = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerHover.x = pointerNdc.x;
      pointerHover.y = pointerNdc.y;
    };

    const onPointerMove = (e: PointerEvent) => {
      updateNdc(e.clientX, e.clientY);
      if (modeRef.current === "stage" && isDraggingRef.current) {
        const dx = e.clientX - pointerLastPosRef.current.x;
        const dy = e.clientY - pointerLastPosRef.current.y;
        dragRotationRef.current.y = THREE.MathUtils.clamp(
          dragRotationRef.current.y + dx * 0.0085,
          -1.05,
          1.05
        );
        dragRotationRef.current.x = THREE.MathUtils.clamp(
          dragRotationRef.current.x + dy * 0.005,
          -0.38,
          0.38
        );
        pointerLastPosRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
      pointerLastPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(
        e.clientX - pointerDownPosRef.current.x,
        e.clientY - pointerDownPosRef.current.y
      );
      isDraggingRef.current = false;

      if (modeRef.current === "wall" && dist < 8) {
        updateNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.cubbyIndex as number;
          setActiveIdx(idx);
          setStageStep(0);
          setMode("stage");
        }
      }
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    const timer = new THREE.Timer();
    timer.connect(document);
    let rafId = 0;

    const animate = (timestamp?: number) => {
      rafId = requestAnimationFrame(animate);
      timer.update(timestamp);
      const t = timer.getElapsed();

      if (modeRef.current === "wall") {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.cubbyIndex as number;
          if (idx !== hoveredIdxRef.current) {
            setHoveredIdx(idx);
          }
          canvas.style.cursor = "pointer";
        } else {
          canvas.style.cursor = "default";
        }
      } else {
        canvas.style.cursor = isDraggingRef.current ? "grabbing" : "grab";
      }

      const isStage = modeRef.current === "stage";
      for (const c of cubbies) {
        const isHot = !isStage && c.index === hoveredIdxRef.current;
        const targetZ = isHot ? 0.32 : 0;
        c.group.position.z += (targetZ - c.group.position.z) * 0.1;
        c.shoeAnchor.position.y =
          -0.04 + Math.sin(t * 1.5 + c.index * 0.5) * 0.03;
        c.shoeAnchor.rotation.y = isHot
          ? Math.sin(t * 1.4) * 0.14
          : Math.sin(t * 0.65 + c.index) * 0.035;
        const targetStrip = isStage ? 0.12 : isHot ? 1.0 : 0.4;
        const targetCone = isStage ? 0.02 : isHot ? 0.22 : 0.065;
        c.stripMat.opacity += (targetStrip - c.stripMat.opacity) * 0.12;
        c.coneMat.opacity += (targetCone - c.coneMat.opacity) * 0.12;
        c.frameMat.color.setHex(isHot ? 0xd4ff2a : 0x22252c);
        c.frameMat.opacity +=
          ((isStage ? 0.15 : isHot ? 0.9 : 0.55) - c.frameMat.opacity) * 0.12;
      }

      if (podiumGroup.visible) {
        const bob = Math.sin(t * 1.7) * 0.08;
        podiumShoeHolder.position.y = 0.18 + bob;
        podiumShoeHolder.rotation.y +=
          (dragRotationRef.current.y - podiumShoeHolder.rotation.y) * 0.09;
        podiumShoeHolder.rotation.x +=
          (dragRotationRef.current.x - podiumShoeHolder.rotation.x) * 0.09;
        podiumShoeHolder.rotation.z = Math.sin(t * 1.0) * 0.02;

        const shadowScale = 1 - bob * 0.85;
        contactShadow.scale.set(shadowScale, shadowScale, 1);
        outerVoltRing.rotation.z = t * 0.25;
      }

      camera.position.set(
        camState.x + pointerHover.x * (isStage ? 0.14 : 0.28),
        camState.y + pointerHover.y * 0.14,
        camState.z
      );
      camera.lookAt(camState.lookX, camState.lookY, camState.lookZ);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      timer.dispose();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      textureCache.forEach((tex) => tex.dispose());
      voltFloorGlowTex.dispose();
      shadowTex.dispose();
      cubbyBoxGeo.dispose();
      cubbyEdgesGeo.dispose();
      hitPlaneGeo.dispose();
      stripGeo.dispose();
      coneGeo.dispose();
      coneMatTemplate.dispose();
      plinthGeo.dispose();
      outerVoltGeo.dispose();
      outerVoltMat.dispose();
      innerVoltGeo.dispose();
      innerVoltMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      renderer.dispose();
    };
  }, [racks]);

  // Split active sneaker name into lime-green first word + white remainder (mirrors "Meridian Bone" / "Vector Volt")
  const nameParts = activeCubby.sneaker.name.split(" ");
  const firstWord = nameParts[0] ?? activeCubby.sneaker.name;
  const restWords = nameParts.slice(1).join(" ");

  return (
    <section
      id="collection"
      className="relative h-screen min-h-[720px] w-full overflow-hidden bg-[#090A0C]"
    >
      {/* Full-Bleed Edge-to-Edge 100vw x 100vh Three.js Canvas */}
      <div ref={containerRef} className="absolute inset-0 h-full w-full">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>

      {/* WALL VIEW OVERLAYS (Exact clone of Screenshot 2026-12-09 171245.png) */}
      {mode === "wall" && (
        <>
          {/* Hover Cubby Floating Caption Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-28 z-10 flex justify-center px-4 md:bottom-32">
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/10 bg-black/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] backdrop-blur-md">
              <span className="text-zinc-400">
                {hoveredCubby.rackCode} · {hoveredCubby.line}
              </span>
              <span className="rounded bg-[#D4FF2A] px-2 py-0.5 font-bold text-black">
                {hoveredCubby.sneaker.name}
              </span>
              <span className="font-bold text-white">
                ${hoveredCubby.sneaker.price}
              </span>
              <span className="hidden text-zinc-400 sm:inline">
                · CLICK TO STEP IN
              </span>
            </div>
          </div>

          {/* Full-Width Bottom Wall Footer (mirrors Screenshot 2026-12-09 171245.png) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-6 pt-10 pb-6 md:px-10 md:pb-8">
            {/* Bottom-Left: THE ARCHIVE · 15 PAIRS · 5 ACROSS, 3 DOWN */}
            <div>
              <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase">
                <span className="h-[1px] w-6 bg-[#D4FF2A]" />
                <span>THE ARCHIVE · 15 PAIRS · 5 ACROSS, 3 DOWN</span>
              </div>
              <p className="mt-2 font-display text-2xl leading-[1.08] font-extrabold tracking-tight sm:text-3xl md:text-4xl">
                <span className="block text-[#D4FF2A]">Every pair, under</span>
                <span className="block text-white">
                  its own light. Look closer.
                </span>
              </p>
            </div>

            {/* Bottom-Center: EXPLORE THE ARCHIVE */}
            <button
              type="button"
              onClick={() => scrollTo("#about")}
              className="pointer-events-auto hidden items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase transition hover:text-[#D4FF2A] lg:inline-flex"
            >
              <span>EXPLORE THE ARCHIVE</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>

            {/* Bottom-Right: RACK 01 / 15 + 5x3 Mini Grid Map */}
            <div className="pointer-events-auto flex flex-col items-end gap-2">
              <div className="font-mono text-[11px] tracking-[0.18em] text-zinc-400">
                RACK{" "}
                <span className="font-bold text-white">
                  {String(hoveredIdx + 1).padStart(2, "0")}
                </span>{" "}
                / 15
              </div>
              <div className="grid grid-cols-5 gap-1">
                {racks.map((r, idx) => {
                  const isLit = idx === hoveredIdx;
                  return (
                    <button
                      key={r.rackCode}
                      type="button"
                      aria-label={`Select rack ${r.rackCode}`}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => {
                        setActiveIdx(idx);
                        setStageStep(0);
                        setMode("stage");
                      }}
                      className={`h-3 w-5 rounded-[2px] border transition ${
                        isLit
                          ? "border-[#D4FF2A] bg-[#D4FF2A] shadow-[0_0_8px_#D4FF2A]"
                          : "border-white/20 bg-white/[0.06] hover:border-white/45"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {/* STEP-IN STAGE VIEW OVERLAYS (Exact clone of Screen Recording 2026-12-09 172039.mp4) */}
      {mode === "stage" && (
        <>
          {/* Top-Left "< THE RACK" & Top-Right "ADD TO BAG" */}
          <div className="pointer-events-none absolute inset-x-0 top-20 z-20 flex items-center justify-between px-6 md:px-10">
            <button
              type="button"
              onClick={() => setMode("wall")}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-2 font-mono text-xs tracking-[0.18em] text-zinc-200 uppercase backdrop-blur-md transition hover:border-[#D4FF2A] hover:text-[#D4FF2A]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              THE RACK
            </button>

            <button
              type="button"
              onClick={() => addToBag(activeCubby.sneaker, effectiveSize)}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#D4FF2A]/40 bg-[#D4FF2A] px-4 py-2 font-mono text-xs font-bold tracking-[0.16em] text-black uppercase transition hover:bg-[#e5ff6e]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              ADD TO BAG
            </button>
          </div>

          {/* Left Narrative Storytelling Column (5 steps matching AERIS video) */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex max-w-md items-center px-6 pt-16 pb-24 md:px-12">
            <div className="pointer-events-auto rounded-2xl bg-black/40 p-4 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
              {stageStep === 0 && (
                <>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                    {activeCubby.rackCode} · {activeCubby.line}
                  </p>
                  <h2 className="mt-2 font-display text-4xl leading-[1.0] font-extrabold tracking-tight sm:text-5xl">
                    <span className="block text-[#D4FF2A]">{firstWord}</span>
                    <span className="block text-white">
                      {restWords || "Edition"}
                    </span>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {activeCubby.sneaker.description}
                  </p>
                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-3xl font-bold text-white">
                      ${activeCubby.sneaker.price}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      sample price
                    </span>
                  </div>
                </>
              )}

              {stageStep === 1 && (
                <>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                    COLOURWAY · {activeCubby.sneaker.colorway}
                  </p>
                  <h2 className="mt-2 font-display text-4xl leading-[1.0] font-extrabold tracking-tight sm:text-5xl">
                    <span className="block text-[#D4FF2A]">As it</span>
                    <span className="block text-white">was made</span>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    One colour, as drawn: the shoe is shown exactly as its
                    designer finished it. Drag or step to turn it in the light.
                  </p>
                </>
              )}

              {stageStep === 2 && (
                <>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                    UP CLOSE
                  </p>
                  <h2 className="mt-2 font-display text-4xl leading-[1.0] font-extrabold tracking-tight sm:text-5xl">
                    <span className="block text-[#D4FF2A]">Made</span>
                    <span className="block text-white">by hand</span>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    Push in on the silhouette. Every panel, stitch and mark is
                    sculpted in studio light, so you inspect every contour.
                  </p>
                </>
              )}

              {stageStep === 3 && (
                <>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                    BY THE NUMBERS
                  </p>
                  <h2 className="mt-2 font-display text-4xl leading-[1.0] font-extrabold tracking-tight sm:text-5xl">
                    <span className="block text-[#D4FF2A]">Built</span>
                    <span className="block text-white">to last</span>
                  </h2>
                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 font-mono">
                    <div>
                      <span className="text-[10px] text-zinc-500">UPPER</span>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {activeCubby.sneaker.specs.upper}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500">SOLE</span>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {activeCubby.sneaker.specs.sole}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500">CUT</span>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {activeCubby.sneaker.specs.cut}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500">WEIGHT</span>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {activeCubby.sneaker.specs.weight}
                      </p>
                    </div>
                  </div>
                </>
              )}

              {stageStep === 4 && (
                <>
                  <p className="font-mono text-[11px] tracking-[0.22em] text-zinc-400 uppercase">
                    {activeCubby.rackCode} · {activeCubby.line}
                  </p>
                  <h2 className="mt-2 font-display text-4xl leading-[1.0] font-extrabold tracking-tight sm:text-5xl">
                    <span className="text-[#D4FF2A]">{firstWord} </span>
                    <span className="text-white">{restWords}</span>
                  </h2>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="font-mono text-3xl font-bold text-white">
                      ${activeCubby.sneaker.price}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      sample price
                    </span>
                  </div>

                  {/* Size selector */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeCubby.sneaker.sizes.slice(0, 6).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`rounded-md border px-2 py-1 font-mono text-[11px] transition ${
                          effectiveSize === sz
                            ? "border-[#D4FF2A] bg-[#D4FF2A] font-bold text-black"
                            : "border-white/20 bg-black/50 text-zinc-300 hover:border-white/50"
                        }`}
                      >
                        US {sz}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        addToBag(activeCubby.sneaker, effectiveSize)
                      }
                      className="rounded-md bg-[#D4FF2A] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-black uppercase transition hover:bg-[#e7ff75]"
                    >
                      ADD TO BAG
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("wall")}
                      className="rounded-md border border-white/25 bg-black/40 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase transition hover:border-[#D4FF2A] hover:text-[#D4FF2A]"
                    >
                      BACK TO THE RACK
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Bottom-Center Stage Stepper ("SCROLL" + 5 inspection angles + Prev/Next Pair) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-col items-center gap-2.5 px-4">
            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-4 py-2 backdrop-blur-md">
              <button
                type="button"
                aria-label="Previous inspection angle"
                onClick={() =>
                  setStageStep((s) => (s - 1 + STAGE_STEPS.length) % STAGE_STEPS.length)
                }
                className="text-zinc-400 transition hover:text-[#D4FF2A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {STAGE_STEPS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStageStep(st.id)}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase transition ${
                    stageStep === st.id
                      ? "bg-[#D4FF2A] font-bold text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {st.label}
                </button>
              ))}

              <button
                type="button"
                aria-label="Next inspection angle"
                onClick={() => setStageStep((s) => (s + 1) % STAGE_STEPS.length)}
                className="text-zinc-400 transition hover:text-[#D4FF2A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <span className="font-mono text-[10px] tracking-[0.26em] text-zinc-500 uppercase">
              DRAG SHOE TO ROTATE · CLICK ANGLE STEPS
            </span>
          </div>
        </>
      )}
    </section>
  );
}
