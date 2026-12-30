"use client";

import { useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { SectionId, useSmoothScroll } from "./SmoothScrollProvider";
import { useStore } from "@/context/StoreContext";
import { useTheme } from "@/context/ThemeContext";

const NAV_ITEMS: { label: string; id: SectionId }[] = [
  { label: "Home", id: "home" },
  { label: "Men", id: "men" },
  { label: "Female", id: "female" },
  { label: "Collection", id: "collection" },
  { label: "About", id: "about" },
];

export function Navbar() {
  const { activeSection, scrollTo } = useSmoothScroll();
  const { openSearch } = useStore();
  const { theme, toggleTheme } = useTheme();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleJump = (id: SectionId) => {
    setMobileMenuOpen(false);
    scrollTo(`#${id}`);
  };

  const isLanding = activeSection === "home";

  return (
    <header
      className={`${
        isLanding ? "force-dark" : ""
      } fixed inset-x-0 top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-xl transition-colors duration-300`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Left: SOLEX Wing Brand Mark */}
        <button
          type="button"
          onClick={() => handleJump("home")}
          className="flex items-center gap-2.5 text-left"
        >
          <svg
            width="30"
            height="24"
            viewBox="0 0 36 28"
            fill="none"
            className="text-[var(--text-primary)]"
            aria-hidden="true"
          >
            <path d="M2 2H17L26 14L17 26H2L11 14L2 2Z" fill="#FF1E2D" />
            <path
              d="M13 2H22L31 14L22 26H13L22 14L13 2Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-display text-xl font-extrabold tracking-tight italic">
            <span className="text-[var(--text-primary)]">SOLE</span>
            <span className="text-[#FF1E2D]">X</span>
          </span>
        </button>

        {/* Center: Smooth-Scrolling Section Pills */}
        <nav className="hidden items-center gap-2 md:flex lg:gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#FF1E2D] text-white shadow-[0_4px_20px_rgba(255,30,45,0.45)]"
                    : "text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/[0.06]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Dark/Light Theme Toggle & Mobile Menu */}
        <div className="relative flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            aria-label="Search sneakers"
            onClick={openSearch}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[#FF1E2D]/50 hover:text-[#FF1E2D]"
          >
            {theme === "dark" ? (
              <Sun className="h-[17px] w-[17px]" />
            ) : (
              <Moon className="h-[17px] w-[17px]" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-[#FF1E2D] text-white"
                      : "text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
