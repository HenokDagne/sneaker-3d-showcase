"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SectionId = "home" | "men" | "female" | "collection" | "about";

export const SECTION_ORDER: SectionId[] = [
  "home",
  "men",
  "female",
  "collection",
  "about",
];

interface ScrollMetrics {
  scroll: number;
  velocity: number;
  progress: number;
}

interface SmoothScrollContextValue {
  activeSection: SectionId;
  activeIndex: number;
  scrollTo: (target: string | number | HTMLElement) => void;
  stepSection: (delta: 1 | -1) => void;
  getMetrics: () => ScrollMetrics;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  activeSection: "home",
  activeIndex: 0,
  scrollTo: () => {},
  stepSection: () => {},
  getMetrics: () => ({ scroll: 0, velocity: 0, progress: 0 }),
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const metricsRef = useRef<ScrollMetrics>({
    scroll: 0,
    velocity: 0,
    progress: 0,
  });
  const currentIndexRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const unlockTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const animateSectionEntrance = useCallback(
    (sectionEl: HTMLElement, direction: number, reduced: boolean) => {
      const inner = sectionEl.querySelector("[data-section-inner]");
      if (!inner || reduced) return;
      gsap.fromTo(
        inner,
        { opacity: 0.35, y: direction >= 0 ? 28 : -28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    []
  );

  const goToIndex = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(SECTION_ORDER.length - 1, nextIdx));
      if (clamped === currentIndexRef.current && isTransitioningRef.current) {
        return;
      }

      const targetId = SECTION_ORDER[clamped];
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const prevIdx = currentIndexRef.current;
      const direction = clamped >= prevIdx ? 1 : -1;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      currentIndexRef.current = clamped;
      setActiveIndex(clamped);

      isTransitioningRef.current = true;
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }

      if (clamped !== prevIdx) {
        animateSectionEntrance(targetEl, direction, reduced);
      }

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(targetEl, {
          duration: reduced ? 0.05 : 0.92,
          force: true,
          lock: true,
          easing: (t) => 1 - Math.pow(1 - t, 4),
          onComplete: () => {
            // Brief tail cooldown prevents trackpad inertia from skipping extra sections
            unlockTimerRef.current = window.setTimeout(() => {
              isTransitioningRef.current = false;
            }, 180);
          },
        });
      } else {
        targetEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        unlockTimerRef.current = window.setTimeout(() => {
          isTransitioningRef.current = false;
        }, 450);
      }
    },
    [animateSectionEntrance]
  );

  const stepSection = useCallback(
    (delta: 1 | -1) => {
      if (isTransitioningRef.current) return;
      const next = currentIndexRef.current + delta;
      if (next >= 0 && next < SECTION_ORDER.length) {
        goToIndex(next);
      }
    },
    [goToIndex]
  );

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      lerp: reduced ? 1 : 0.09,
      smoothWheel: false, // Controlled section-by-section stepping prevents half-and-half stops
      syncTouch: false,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", (e: Lenis) => {
      metricsRef.current.scroll = e.scroll;
      metricsRef.current.velocity = e.velocity;
      metricsRef.current.progress = e.progress;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Wheel / Trackpad single-section stepping
    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-lenis-prevent]")) return;

      e.preventDefault();
      if (isTransitioningRef.current) return;
      if (Math.abs(e.deltaY) < 14) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const next = currentIndexRef.current + dir;
      if (next >= 0 && next < SECTION_ORDER.length) {
        goToIndex(next);
      }
    };

    // Touch swipe single-section stepping
    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-lenis-prevent]")) {
        touchStartYRef.current = null;
        return;
      }
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartYRef.current === null || isTransitioningRef.current) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (Math.abs(dy) < 42) return;
      const dir = dy > 0 ? 1 : -1;
      const next = currentIndexRef.current + dir;
      if (next >= 0 && next < SECTION_ORDER.length) {
        goToIndex(next);
      }
    };

    // Keyboard navigation
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector("[data-modal-open='true']")) return;

      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        stepSection(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        stepSection(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToIndex(SECTION_ORDER.length - 1);
      }
    };

    // Keep exact 100svh alignment on viewport resize
    const onResize = () => {
      const el = document.getElementById(
        SECTION_ORDER[currentIndexRef.current]
      );
      if (el && lenisRef.current) {
        lenisRef.current.scrollTo(el, { immediate: true, force: true });
      }
      ScrollTrigger.refresh();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [goToIndex, stepSection]);

  const scrollTo = (target: string | number | HTMLElement) => {
    if (typeof target === "string" && target.startsWith("#")) {
      const secId = target.slice(1) as SectionId;
      const idx = SECTION_ORDER.indexOf(secId);
      if (idx !== -1) {
        goToIndex(idx);
        return;
      }
    }
    if (typeof target === "number" && target === 0) {
      goToIndex(0);
    }
  };

  const getMetrics = () => metricsRef.current;

  return (
    <SmoothScrollContext.Provider
      value={{
        activeSection: SECTION_ORDER[activeIndex],
        activeIndex,
        scrollTo,
        stepSection,
        getMetrics,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
