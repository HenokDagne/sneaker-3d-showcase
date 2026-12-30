# Sneaker 3D Experience — Classified Motion, 3D Effect & Color Spec

> Deep visual & technical breakdown derived from `Screen Recording 2026-12-09 151402.mp4` (`1920x1032`, 30fps, 162s) for the **Sneaker** Next.js + Three.js + Lenis application.

---

## 1. Scroll & Choreography Engine

| Layer | Technology | Role |
|---|---|---|
| **Smooth Scroll** | **Lenis (`lenis`)** | Inertia-smoothed wheel/touch scroll (`lerp: 0.085`, `smoothWheel: true`) synced directly to `gsap.ticker` and Three.js `requestAnimationFrame`. |
| **Scroll Timeline** | **GSAP + ScrollTrigger** | Scrubbed section transitions, camera dolly waypoints, split-flap counter roll-ins, and velocity-reactive marquee skew (`lenis.velocity`). |
| **3D Engine** | **Three.js (`three`)** | Real-time WebGL scenes with ACES Filmic tone mapping, physically based materials (`MeshStandardMaterial` / `MeshPhysicalMaterial`), dynamic spotlights, and procedural shaders/particles. |

### Why Lenis over basic Scroll?
- Native/CSS smooth scroll lacks frame-accurate `velocity` and sub-pixel interpolated `scroll` values inside `requestAnimationFrame`.
- Lenis keeps native browser scrollbars and accessibility intact (no broken `overflow: hidden` scroll hijacking) while feeding butter-smooth `scroll` and `velocity` directly into Three.js camera rigs and GSAP ScrollTrigger.

---

## 2. Color Classification System

The reference recording blends two complementary dark-luxury aesthetics: **Obsidian Crimson** (Hero) and **Vault Acid-Volt** (3D Archive & Telemetry).

### A. Core Surfaces
| Token | Hex | Usage |
|---|---|---|
| `--bg-void` | `#070709` | Primary hero canvas & deep vignette base |
| `--bg-vault` | `#0B0C0E` | 3D Archive showroom concrete/carbon backdrop |
| `--bg-cubby` | `#121318` | Recessed shelf interior & matte card surface |
| `--surface-rock` | `#1A1A22` | Volcanic basalt rock facets & pedestals |
| `--surface-stone` | `#D4D4CE` | High-contrast industrial telemetry divider band |

### B. Accents & Emissive Light
| Token | Hex | Usage |
|---|---|---|
| `--accent-crimson` | `#E11D2E` | Primary hero CTA, `"sole"` word highlight, sneaker trim |
| `--glow-crimson` | `#FF1E2D` | Hero orbital energy halo ring & volumetric crimson mist |
| `--accent-volt` | `#D4FF2A` | 3D Podium levitation ring, active rack indicator, marquee tape |
| `--glow-volt` | `#B8FF00` | Podium floor bounce & spotlight rim tint |
| `--accent-cyan` | `#38BDF8` | Secondary colorway spotlight atmosphere (Aero Cyan variant) |
| `--accent-amber` | `#F59E0B` | Warm gallery cubby top-lights & heritage edition accent |

### C. Typography & HUD Neutrals
| Token | Hex | Usage |
|---|---|---|
| `--text-primary` | `#F8FAFC` | Display headlines, active rack codes, prices |
| `--text-secondary` | `#9CA3AF` | Editorial descriptions, sub-labels |
| `--text-muted` | `#52525B` | Watermark `"SOLEX"` / `"50X"` background glyphs, rack grid dividers |
| `--border-hairline` | `rgba(255, 255, 255, 0.10)` | Glass HUD pills, size selectors, drawer borders |

---

## 3. 3D Effects Classification

| Scene / Component | 3D Technique | Visual & Physical Behavior |
|---|---|---|
| **Hero Stage (`HeroStage3D`)** | Sculpted basalt rock cluster + floating 3D sneaker rig + orbital torus glow shader | Sneaker hovers at `14°` pitch; glowing crimson `TorusGeometry` halo orbits the heel with additive bloom; 18 floating angular basalt shards drift in Z-depth; GPU particle mist rises in crimson/charcoal layers; pointer-reactive camera parallax (`±4°`). |
| **Archive Vault Wall (`ArchiveVault3D`)** | 3D Grid of 12–16 recessed showcase cubbies in WebGL | Each cubby (`A-01` .. `A-12`) holds an illuminated sneaker diorama with overhead gallery spotlight, subtle hover forward-slide (`z + 0.35`), and dynamic specular highlights. Clicking a cubby transitions smoothly to Step-In Podium Mode. |
| **Step-In Podium (`PodiumStage3D`)** | Center-stage circular glowing Acid-Volt ring + soft shadow plane + 360° orbit | Selected sneaker levitates above a dual-ring `#D4FF2A` neon emitter with a soft radial contact shadow. Supports pointer drag 360° rotation, gentle sine-wave hover (`0.06` units), and smooth camera zoom-in (`Step In`). |
| **Colorway Spotlight (`CarouselStage3D`)** | Dynamic radial shader backdrop + 3D tilted product showcase | Switching colorways morphs the ambient spotlight color (`Crimson`, `Volt`, `Cyan`, `Amber`) and animates a spring-damped pitch/yaw entrance on the active sneaker. |

---

## 4. Animation & Motion Choreography

| Category | Animation Name | Trigger | Timing & Easing |
|---|---|---|---|
| **Entrance** | Hero Typography Stagger | Page mount | `y: 48 -> 0`, `opacity: 0 -> 1`, `0.85s`, `power4.out`, `0.09s` stagger |
| **Ambient** | Sneaker Levitation & Orbital Ring | Continuous (`rAF`) | `sin(t * 1.4) * 0.08` Y-bob; ring precesses continuously (`0.4 rad/s`) |
| **Ambient** | Basalt Shard & Smoke Drift | Continuous (`rAF`) | Multi-frequency Perlin/sine drift + subtle tumbler rotation per shard |
| **Interaction** | Pointer Parallax Tilt | `mousemove` | Lerped (`0.06`) camera offset + subtle tilt on floating shards |
| **Interaction** | Archive Cubby Focus & Step-In | Click cubby / `+10 >` | Camera dolly (`1.1s`, `power3.inOut`) from wall overview to podium close-up |
| **Scroll** | Telemetry Split-Flap Counters | `ScrollTrigger` enter | Numeric roll-up (`00 -> 12` Racks, `01` Light per pair) with tabular numerals |
| **Scroll** | Acid-Volt Marquee Ticker | Continuous + `lenis.velocity` | Base `28s` linear loop accelerated & skewed (`±4deg`) by scroll velocity |
| **UI** | Bag Drawer & Video Modal | Click CTA | Backdrop blur fade + spring slide (`cubic-bezier(0.22, 1, 0.36, 1)`) |

---

## 5. Generated Sneaker Assets Plan

All hero, archive, and colorway sneakers use bespoke high-resolution studio sneaker renders generated specifically for this store (`public/sneakers/`) combined with Three.js 3D sneaker geometry/podium rigs:
1. `hero-crimson-high.png` — Black/White/Crimson high-top court sneaker (side-angled studio shot on pure dark background)
2. `aeris-halo-pulse.png` — Futuristic volt/charcoal technical runner (`A-06 · Halo Pulse`)
3. `aeris-kinetic-pop.png` — Off-white/crimson/slate sculpted knit runner (`Kinetic Pop`)
4. `aeris-heritage-85.png` — Classic leather low-top terracotta/cream/olive (`Heritage 85`)
5. `aeris-court-nine.png` — Cyber-cyan & matte obsidian mid-top (`Court Nine`)
6. `aeris-carbon-stealth.png` — Triple-black & metallic silver carbon plate runner (`Carbon Stealth`)
