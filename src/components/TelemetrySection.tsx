"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  ChevronDown,
  Globe,
  Heart,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface FooterInfoTopic {
  title: string;
  body: string;
}

const FOOTER_TOPICS: Record<string, FooterInfoTopic> = {
  "Contact Us": {
    title: "Contact SOLEX Support",
    body: "Reach our New York studio support team Monday–Saturday (9:00–19:00 EST) at support@solex.store for order updates, sizing advice, or archive inquiries.",
  },
  "Help Center": {
    title: "Help Center",
    body: "Orders ship within 24–48 business hours with tracked express delivery across 100+ countries. Need help with an active drop? Include your order ID when reaching out.",
  },
  "Privacy Policy": {
    title: "Privacy Policy",
    body: "SOLEX respects your privacy. Bag selections and sizing preferences stay local to your session, and checkout telemetry is never sold or shared with third parties.",
  },
  "Refund Policy": {
    title: "Refund & Simple Returns",
    body: "Unworn pairs in original studio packaging can be returned or exchanged within 30 days of delivery with prepaid return labels included on domestic orders.",
  },
  "Find My Size": {
    title: "Find My Size",
    body: "SOLEX court and high-top silhouettes fit true to standard US sizing. For wider feet or thick performance socks, select half a size up in the US Size dropdown.",
  },
  "6-Month Warranty": {
    title: "6-Month Craft Warranty",
    body: "Every SOLEX pair is backed by a 6-month warranty covering sole bonding, stitching integrity, and hardware defects from normal wear.",
  },
  "Terms of Service": {
    title: "Terms of Service",
    body: "Limited numbered drops are allocated on a first-confirmed basis. Pricing, availability, and regional shipping terms are confirmed prior to order completion.",
  },
  "Payment Options": {
    title: "Payment Options",
    body: "We support Visa, Mastercard, American Express, Discover, Apple Pay, Google Pay, PayPal, and Shop Pay with encrypted express checkout.",
  },
};

const LANGUAGES = ["English", "Français", "Deutsch", "Español", "日本語"];

const PAYMENT_BADGES = [
  { label: "AMEX", bg: "#006FCF", fg: "#FFFFFF" },
  { label: "Apple Pay", bg: "#FFFFFF", fg: "#111215" },
  { label: "Discover", bg: "#FFFFFF", fg: "#EA580C" },
  { label: "G Pay", bg: "#FFFFFF", fg: "#111215" },
  { label: "MC", bg: "#1F2937", fg: "#F97316" },
  { label: "PayPal", bg: "#FFFFFF", fg: "#003087" },
  { label: "Shop", bg: "#FF1E2D", fg: "#FFFFFF" },
  { label: "VISA", bg: "#1A1F71", fg: "#FFFFFF" },
];

export function TelemetrySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const racksNumRef = useRef<HTMLSpanElement | null>(null);
  const craftNumRef = useRef<HTMLSpanElement | null>(null);
  const citiesNumRef = useRef<HTMLSpanElement | null>(null);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);

  const { scrollTo } = useSmoothScroll();

  const [following, setFollowing] = useState(false);
  const [language, setLanguage] = useState("English");
  const [langOpen, setLangOpen] = useState(false);
  const [activeTopicKey, setActiveTopicKey] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const animateCount = (
        el: HTMLSpanElement | null,
        target: number,
        suffix = "",
        pad = 2
      ) => {
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${String(Math.round(obj.val)).padStart(pad, "0")}${suffix}`;
          },
        });
      };

      animateCount(racksNumRef.current, 15, "");
      animateCount(craftNumRef.current, 100, "%");
      animateCount(citiesNumRef.current, 100, "+");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [langOpen]);

  const activeTopic = activeTopicKey ? FOOTER_TOPICS[activeTopicKey] : null;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-page)] pt-20 text-[var(--text-primary)] transition-colors duration-300 md:pt-24"
    >
      {/* Subtle Crimson Atmospheric Backdrop */}
      <div className="pointer-events-none absolute top-16 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF1E2D]/10 blur-[150px]" />

      {/* Redesigned About Section */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-8 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-7">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.24em] text-[var(--text-secondary)] uppercase">
              <span className="h-[2px] w-7 bg-[#FF1E2D]" />
              <span>ABOUT SOLEX</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] md:text-5xl">
              Crafted For Motion.{" "}
              <span className="text-[#FF1E2D] italic">Built To Endure.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Full-grain leather, carbon propulsion plates, and real-time 3D
            curation—bringing every men&apos;s and women&apos;s drop together in
            one modern digital flagship.
          </p>
        </div>

        {/* 3 Sleek Feature Cards */}
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <div className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm backdrop-blur-md transition hover:border-[#FF1E2D]/40 hover:bg-[var(--bg-card-hover)] dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF1E2D]/30 bg-[#FF1E2D]/10 text-[#FF1E2D]">
                <Layers className="h-5 w-5" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                3D Vault
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span
                ref={racksNumRef}
                className="font-mono text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums"
              >
                00
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                PAIRS
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
              Curated Gallery Archive
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              Inspect every silhouette up close across interactive angles and
              colorways before adding your size.
            </p>
          </div>

          <div className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm backdrop-blur-md transition hover:border-[#FF1E2D]/40 hover:bg-[var(--bg-card-hover)] dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF1E2D]/30 bg-[#FF1E2D]/10 text-[#FF1E2D]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                Materials
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span
                ref={craftNumRef}
                className="font-mono text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums"
              >
                00%
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                VERIFIED
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
              6-Month Structural Warranty
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              Engineered cupsoles, nitrogen cushioning, and stitched uppers
              backed by hassle-free returns.
            </p>
          </div>

          <div className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm backdrop-blur-md transition hover:border-[#FF1E2D]/40 hover:bg-[var(--bg-card-hover)] dark:shadow-none">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF1E2D]/30 bg-[#FF1E2D]/10 text-[#FF1E2D]">
                <Globe className="h-5 w-5" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                Dispatch
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span
                ref={citiesNumRef}
                className="font-mono text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums"
              >
                00+
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                COUNTRIES
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
              Worldwide Express Shipping
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              Tracked global delivery from our New York studio with flexible
              payment options at checkout.
            </p>
          </div>
        </div>
      </div>

      {/* Inspiration-Adapted Footer with Scalloped Top Edge & Global Theme Tokens */}
      <footer className="relative z-10 mt-auto bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors duration-300">
        {/* Scalloped Wave Divider adapted from reference footer */}
        <div
          className="pointer-events-none -mt-3 h-3 w-full overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
            className="h-full w-full fill-[var(--bg-surface)]"
          >
            <path d="M0,24 L0,12 Q30,0 60,12 T120,12 T180,12 T240,12 T300,12 T360,12 T420,12 T480,12 T540,12 T600,12 T660,12 T720,12 T780,12 T840,12 T900,12 T960,12 T1020,12 T1080,12 T1140,12 T1200,12 L1200,24 Z" />
          </svg>
        </div>

        <div className="border-t border-[#FF1E2D]/20">
          <div className="mx-auto max-w-7xl px-6 py-8 md:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              {/* Left Column: Navigation */}
              <div className="md:col-span-4 lg:col-span-3">
                <h3 className="text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                  Navigation
                </h3>
                <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#home")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Contact Us")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#men")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Men
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Help Center")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Help Center
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#female")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Female
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Find My Size")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Find My Size
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo("#collection")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Collection
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Refund Policy")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Simple Returns
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("6-Month Warranty")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      6-Month Warranty
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Privacy Policy")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Terms of Service")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Terms of Service
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTopicKey("Payment Options")}
                      className="transition hover:text-[var(--text-primary)]"
                    >
                      Payment Options
                    </button>
                  </li>
                </ul>
              </div>

              {/* Second Column: About SOLEX + Follow Drops Pill */}
              <div className="md:col-span-5 lg:col-span-4">
                <h3 className="text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                  About SOLEX
                </h3>
                <p className="mt-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  Refuse the bench. Step into SOLEX.
                  <br />
                  Built for those who never slow down.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  SOLEX FOOTWEAR LABS
                  <br />
                  240 Mercer St, New York, NY 10012
                </p>

                <button
                  type="button"
                  onClick={() => setFollowing((f) => !f)}
                  className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    following
                      ? "border border-[#FF1E2D]/50 bg-[#FF1E2D]/15 text-[var(--text-primary)]"
                      : "bg-[#FF1E2D] text-white shadow-[0_6px_24px_rgba(255,30,45,0.4)] hover:bg-[#ff3745]"
                  }`}
                >
                  {following ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#FF1E2D]" />
                      <span>Following SOLEX Drops</span>
                    </>
                  ) : (
                    <>
                      <Heart className="h-3.5 w-3.5" />
                      <span>Follow SOLEX Drops</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Row: Language Dropdown + Copyright & Payment Badges */}
            <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-col gap-2.5">
                <div ref={langDropdownRef} className="relative w-fit">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={langOpen}
                    onClick={() => setLangOpen((o) => !o)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <span>{language}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[var(--text-secondary)] transition-transform ${
                        langOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {langOpen && (
                    <ul
                      role="listbox"
                      aria-label="Select language"
                      className="absolute bottom-full left-0 z-30 mb-1.5 w-36 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 shadow-2xl"
                    >
                      {LANGUAGES.map((lang) => (
                        <li key={lang}>
                          <button
                            type="button"
                            onClick={() => {
                              setLanguage(lang);
                              setLangOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                              language === lang
                                ? "bg-[#FF1E2D] font-semibold text-white"
                                : "text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/10"
                            }`}
                          >
                            <span>{lang}</span>
                            {language === lang && (
                              <Check className="h-3 w-3" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <p className="text-[11px] text-[var(--text-muted)]">
                  &copy; 2026, SOLEX.
                </p>
              </div>

              {/* Payment Method Badges */}
              <div
                aria-label="Accepted payment methods"
                className="flex flex-wrap items-center gap-1.5"
              >
                {PAYMENT_BADGES.map((badge) => (
                  <span
                    key={badge.label}
                    className="inline-flex h-6 min-w-[38px] items-center justify-center rounded border border-black/10 px-2 text-[10px] font-bold tracking-tight shadow-sm select-none dark:border-transparent"
                    style={{
                      backgroundColor: badge.bg,
                      color: badge.fg,
                    }}
                  >
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Footer Info Modal for Policy / Support Links */}
      {activeTopic && (
        <div
          data-modal-open="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setActiveTopicKey(null)}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
              <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {activeTopic.title}
              </h4>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveTopicKey(null)}
                className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeTopic.body}
            </p>
            <button
              type="button"
              onClick={() => setActiveTopicKey(null)}
              className="mt-5 w-full rounded-full bg-[#FF1E2D] py-2.5 text-xs font-semibold text-white transition hover:bg-[#ff3745]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
