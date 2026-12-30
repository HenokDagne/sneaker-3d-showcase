"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, Gem, Globe } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { Navbar } from "./Navbar";
import { HeroStage3D } from "./HeroStage3D";
import { GenderCollectionSection } from "./GenderCollectionPage";
import { ArchiveVaultSection } from "./ArchiveVaultSection";
import { TelemetrySection } from "./TelemetrySection";

export function SneakerExperience() {
  const { scrollTo } = useSmoothScroll();
  const heroCopyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroCopyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power4.out",
        clearProps: "transform",
      });
    }, heroCopyRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
      <Navbar />

      {/* SECTION 1: HOME (locked to permanent obsidian dark mode) */}
      <section
        id="home"
        className="force-dark relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#070709] pt-[72px] text-[#F8FAFC]"
      >
        {/* Atmospheric radial gradient backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 72% 48%, rgba(255, 30, 45, 0.24) 0%, rgba(127, 17, 27, 0.09) 34%, rgba(7, 7, 9, 1) 70%)",
          }}
        />

        {/* Top-left subtle dot-matrix accent */}
        <div
          className="hero-dot-grid pointer-events-none absolute top-20 left-4 h-40 w-44 opacity-60"
          style={{
            maskImage:
              "radial-gradient(circle at top left, black 25%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(circle at top left, black 25%, transparent 80%)",
          }}
        />

        {/* Bottom-left diagonal crimson slash accent */}
        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-28 w-28 opacity-45"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 70L50 120M0 84L36 120M0 98L22 120M0 56L64 120"
            stroke="#FF1E2D"
            strokeWidth="1.5"
          />
        </svg>

        {/* Real volcanic/igneous rock & real sneaker silent video stage */}
        <HeroStage3D />

        {/* Subtle left-side readability scrim */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#070709]/85 via-[#070709]/35 to-transparent md:w-[52%]" />

        {/* Main Asymmetric Hero Copy */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-start px-6 pt-10 pb-64 md:items-center md:px-8 md:py-12">
          <div ref={heroCopyRef} className="max-w-[540px]">
            <div className="hero-stagger flex items-center gap-3.5 text-[11px] font-medium tracking-[0.28em] text-zinc-300 uppercase">
              <span className="h-[2px] w-8 bg-[#FF1E2D]" />
              <span>PREMIUM SNEAKER STORE</span>
            </div>

            <h1 className="hero-stagger mt-6 font-display text-5xl leading-[1.01] font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[76px]">
              Unleash your{" "}
              <span className="block">
                <span className="text-[#FF1E2D] italic">sole</span> power
              </span>
            </h1>

            <p className="hero-stagger mt-6 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
              Step into a world of style, comfort, and innovation. Premium
              sneakers for every stride.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo("#collection")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#FF1E2D] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(255,30,45,0.48)] transition hover:bg-[#ff3745]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hero Metrics Strip + Scroll Down Pill */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-6 pb-8 md:px-8">
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <div className="flex items-center gap-3">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="text-zinc-200"
                aria-hidden="true"
              >
                <path d="M3 16.5h18v2.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2.5Z" />
                <path d="M4 16.5 6.5 8l4 2.5L13 7l3.5 3.5c2 .6 4.5 2 4.5 6" />
              </svg>
              <div>
                <p className="text-base font-bold text-white">500K+</p>
                <p className="text-[11px] text-zinc-400">Happy Customers</p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-white/15 sm:block" />

            <div className="flex items-center gap-3">
              <Gem className="h-6 w-6 stroke-[1.6] text-zinc-200" />
              <div>
                <p className="text-base font-bold text-white">4.8★</p>
                <p className="text-[11px] text-zinc-400">Customer Rating</p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-white/15 sm:block" />

            <div className="flex items-center gap-3">
              <Globe className="h-6 w-6 stroke-[1.6] text-zinc-200" />
              <div>
                <p className="text-base font-bold text-white">100+</p>
                <p className="text-[11px] text-zinc-400">Countries</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollTo("#men")}
            className="group inline-flex items-center gap-2.5 text-xs font-medium text-zinc-200 transition hover:text-white"
          >
            <span className="flex h-8 w-5 items-center justify-center rounded-full border border-white/40 transition group-hover:border-[#FF1E2D]">
              <ArrowDown className="h-3 w-3 animate-bounce" />
            </span>
            <span>Scroll Down</span>
          </button>
        </div>
      </section>

      {/* SECTION 2: MEN */}
      <GenderCollectionSection gender="men" />

      {/* SECTION 3: FEMALE */}
      <GenderCollectionSection gender="female" />

      {/* SECTION 4: COLLECTION */}
      <ArchiveVaultSection />

      {/* SECTION 5: ABOUT + FOOTER */}
      <TelemetrySection />
    </div>
  );
}
