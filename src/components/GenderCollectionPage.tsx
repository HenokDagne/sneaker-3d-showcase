"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight, Check, ChevronDown, Plus } from "lucide-react";
import { MEN_SNEAKERS, SneakerItem, WOMEN_SNEAKERS } from "@/data/sneakers";
import { useStore } from "@/context/StoreContext";

export type CollectionGender = "men" | "female";

const GENDER_ITEMS: Record<CollectionGender, SneakerItem[]> = {
  men: MEN_SNEAKERS,
  female: WOMEN_SNEAKERS,
};

export function GenderCollectionSection({
  gender,
}: {
  gender: CollectionGender;
}) {
  const items = GENDER_ITEMS[gender];
  const { addToBag } = useStore();

  const [selectedId, setSelectedId] = useState<string>(items[0].id);
  const [selectedSize, setSelectedSize] = useState<number>(
    items[0].sizes[Math.floor(items[0].sizes.length / 2)]
  );
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const shoeStageRef = useRef<HTMLDivElement | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);
  const sizeDropdownRef = useRef<HTMLDivElement | null>(null);

  const active = items.find((item) => item.id === selectedId) ?? items[0];

  const effectiveSize = active.sizes.includes(selectedSize)
    ? selectedSize
    : active.sizes[Math.floor(active.sizes.length / 2)];

  useEffect(() => {
    if (!shoeStageRef.current) return;
    gsap.fromTo(
      shoeStageRef.current,
      { opacity: 0, y: 24, scale: 0.9, rotate: -6 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        duration: 0.65,
        ease: "power3.out",
      }
    );
  }, [active.id, gender]);

  useEffect(() => {
    if (!dockRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gender-dock-card",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, dockRef);
    return () => ctx.revert();
  }, [gender]);

  useEffect(() => {
    if (!sizeMenuOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(e.target as Node)
      ) {
        setSizeMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSizeMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sizeMenuOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ rx: -ny * 9, ry: nx * 12 });
  };

  return (
    <section
      id={gender}
      className="relative flex min-h-screen items-center overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-page)] pt-20 pb-10 transition-colors duration-300 md:pt-24 md:pb-12"
    >
      {/* Ambient dynamic radial spotlight morphing with active sneaker */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[135px] transition-colors duration-700 dark:opacity-25"
        style={{ background: active.glowHex }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        {/* Primary Spotlight Container */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          className="relative z-20 grid items-center gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-md transition-colors duration-300 dark:bg-gradient-to-br dark:from-white/[0.04] dark:to-transparent dark:shadow-none md:grid-cols-12 md:p-8 lg:p-10"
        >
          {/* Faint Rack Code Watermark */}
          <div className="pointer-events-none absolute top-6 right-8 font-display text-6xl font-black tracking-tighter text-black/[0.04] select-none dark:text-white/[0.04] md:text-8xl">
            {active.rackCode}
          </div>

          {/* Left: 3D Mouse-Tilt Studio Sneaker */}
          <div className="relative flex min-h-[220px] items-center justify-center md:col-span-7 md:min-h-[330px]">
            <div
              className="pointer-events-none absolute h-60 w-60 rounded-full opacity-25 blur-3xl transition-colors duration-700 dark:opacity-30 md:h-80 md:w-80"
              style={{ background: active.accentHex }}
            />
            <div
              ref={shoeStageRef}
              style={{
                transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 0.18s ease-out",
              }}
              className="relative z-10 w-full max-w-[460px]"
            >
              <Image
                src={active.image}
                alt={active.name}
                width={640}
                height={460}
                className="h-auto w-full drop-shadow-[0_28px_38px_rgba(0,0,0,0.35)] select-none dark:drop-shadow-[0_32px_45px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>

          {/* Right: Sneaker Title, Size Dropdown & Add to Bag */}
          <div className="relative z-10 md:col-span-5">
            <h3 className="font-display text-3xl font-extrabold text-[var(--text-primary)] md:text-4xl">
              {active.name}
            </h3>
            <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
              {active.colorway}
            </p>

            {/* US Size Dropdown Selection Component */}
            <div ref={sizeDropdownRef} className="relative mt-6">
              <label
                htmlFor={`size-select-${gender}`}
                className="block font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase"
              >
                US Size ({gender === "men" ? "Men's" : "Women's"})
              </label>

              <button
                id={`size-select-${gender}`}
                type="button"
                aria-haspopup="listbox"
                aria-expanded={sizeMenuOpen}
                onClick={() => setSizeMenuOpen((prev) => !prev)}
                className="mt-2 flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] transition hover:border-[var(--border-strong)] focus:border-[var(--border-strong)] focus:outline-none"
              >
                <span>US {effectiveSize}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 ${
                    sizeMenuOpen ? "rotate-180 text-[var(--text-primary)]" : ""
                  }`}
                />
              </button>

              {sizeMenuOpen && (
                <ul
                  role="listbox"
                  aria-label={`Select US size for ${active.name}`}
                  className="absolute right-0 left-0 z-50 mt-2 max-h-56 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1.5 shadow-2xl backdrop-blur-xl"
                >
                  {active.sizes.map((sz) => {
                    const isCurrent = effectiveSize === sz;
                    return (
                      <li key={sz} role="option" aria-selected={isCurrent}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSize(sz);
                            setSizeMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 font-mono text-xs transition ${
                            isCurrent
                              ? "bg-[#0B0D12] font-semibold text-white dark:bg-white dark:text-black"
                              : "text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/10"
                          }`}
                        >
                          <span>US {sz}</span>
                          {isCurrent && <Check className="h-3.5 w-3.5" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Price
                </span>
                <span className="font-mono text-3xl font-bold text-[var(--text-primary)]">
                  ${active.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => addToBag(active, effectiveSize)}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-black shadow-md transition hover:scale-[1.02]"
                style={{ backgroundColor: active.accentHex }}
              >
                Add US {effectiveSize} to Bag
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Gender-Specific Switcher Dock */}
        <div
          ref={dockRef}
          className="relative z-10 mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {items.map((item) => {
            const isSelected = item.id === active.id;
            const quickSize =
              item.sizes[Math.floor(item.sizes.length / 2)] ?? item.sizes[0];
            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedId(item.id);
                  setSizeMenuOpen(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedId(item.id);
                    setSizeMenuOpen(false);
                  }
                }}
                className={`gender-dock-card group relative cursor-pointer rounded-2xl border p-3 transition-all duration-300 ${
                  isSelected
                    ? "border-[var(--border-strong)] bg-[var(--bg-card-hover)] shadow-lg"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]"
                }`}
              >
                <div className="relative flex h-24 items-center justify-center">
                  <div
                    className="pointer-events-none absolute h-14 w-14 rounded-full opacity-20 blur-xl transition-opacity group-hover:opacity-45"
                    style={{ backgroundColor: item.accentHex }}
                  />
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={160}
                    height={110}
                    className="relative z-10 max-h-20 w-auto object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                      {item.name}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                      ${item.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Quick add ${item.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToBag(item, quickSize);
                    }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition hover:border-transparent hover:text-black"
                    style={
                      isSelected
                        ? { backgroundColor: item.accentHex, color: "#000" }
                        : undefined
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
