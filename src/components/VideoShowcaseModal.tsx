"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";

interface VideoShowcaseModalProps {
  open: boolean;
  onClose: () => void;
  onJumpArchive: () => void;
}

export function VideoShowcaseModal({
  open,
  onClose,
  onJumpArchive,
}: VideoShowcaseModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0C0D12] p-6 shadow-2xl md:p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#E11D2E] uppercase">
            <Play className="h-3.5 w-3.5 fill-current" />
            MOTION &amp; 3D ENGINEERING REEL
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close showcase modal"
            className="rounded-lg border border-white/15 p-1.5 text-zinc-400 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#070709] p-6 md:p-10">
          <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#E11D2E]/25 blur-[90px]" />
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">
                Built with Three.js &amp; Lenis Smooth Scroll
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono text-xs text-zinc-300">
                <li>
                  <span className="text-[#E11D2E]">01 //</span> Volumetric
                  studio sneaker rigs + volcanic basalt rock geometry
                </li>
                <li>
                  <span className="text-[#D4FF2A]">02 //</span> 12-cubby
                  interactive 3D Archive Vault with raycasted Step-In camera
                  dolly
                </li>
                <li>
                  <span className="text-[#38BDF8]">03 //</span> Acid-Volt
                  levitation podium with real-time elliptical contact shadow
                </li>
                <li>
                  <span className="text-white">04 //</span> Lenis frame-accurate
                  inertia synced to GSAP ScrollTrigger &amp; marquee skew
                </li>
              </ul>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpArchive();
                }}
                className="mt-6 rounded-full bg-[#D4FF2A] px-5 py-2.5 font-mono text-xs font-bold text-black uppercase transition hover:bg-[#e7ff75]"
              >
                Launch 3D Archive Now
              </button>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/sneakers/hero-crimson.png"
                alt="Crimson Apex High"
                width={420}
                height={300}
                className="w-full max-w-[300px] drop-shadow-[0_24px_35px_rgba(225,29,46,0.4)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
