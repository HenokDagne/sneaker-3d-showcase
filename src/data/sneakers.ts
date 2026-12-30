export type SneakerCategory = "Men" | "Female";
export type SneakerStyleType =
  | "High-Top"
  | "Runner"
  | "Court"
  | "Mid-Top"
  | "Sculpt";

export interface SneakerItem {
  id: string;
  rackCode: string;
  rackNumber: number;
  line: string;
  name: string;
  colorway: string;
  category: SneakerCategory;
  styleType: SneakerStyleType;
  price: number;
  image: string;
  accentHex: string;
  glowHex: string;
  tag: string;
  description: string;
  specs: {
    upper: string;
    cushion: string;
    sole: string;
    cut: string;
    weight: string;
    edition: string;
  };
  sizes: number[];
}

export const MEN_SNEAKERS: SneakerItem[] = [
  {
    id: "crimson-apex",
    rackCode: "M-01",
    rackNumber: 1,
    line: "APEX LINE",
    name: "Crimson Apex High",
    colorway: "Obsidian / Crimson / Chalk",
    category: "Men",
    styleType: "High-Top",
    price: 260,
    image: "/sneakers/hero-crimson.png",
    accentHex: "#FF1E2D",
    glowHex: "#FF1E2D",
    tag: "HERO DROP",
    description:
      "Full-grain tumbled leather court architecture suspended over volcanic carbon foam with an articulated ankle collar.",
    specs: {
      upper: "Full-grain",
      cushion: "Dual-Density Air",
      sole: "Cupsole",
      cut: "High",
      weight: "348g",
      edition: "01 / 250",
    },
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
  },
  {
    id: "halo-pulse",
    rackCode: "M-02",
    rackNumber: 2,
    line: "AIR LINE",
    name: "Halo Pulse",
    colorway: "Titanium / Acid Volt",
    category: "Men",
    styleType: "Runner",
    price: 240,
    image: "/sneakers/halo-pulse.png",
    accentHex: "#D4FF2A",
    glowHex: "#B8FF00",
    tag: "VAULT FAVORITE",
    description:
      "Engineered carbon-weave heel cage locked onto a high-return acid-volt nitrogen midsole for kinetic propulsion.",
    specs: {
      upper: "3D Knit + Carbon",
      cushion: "Nitro-Volt",
      sole: "Carbon Plate",
      cut: "Low",
      weight: "264g",
      edition: "02 / 150",
    },
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5],
  },
  {
    id: "heritage-85",
    rackCode: "M-03",
    rackNumber: 3,
    line: "ARCHIVE 85",
    name: "Heritage 85",
    colorway: "Terracotta / Cream / Olive",
    category: "Men",
    styleType: "Court",
    price: 210,
    image: "/sneakers/heritage-85.png",
    accentHex: "#EA580C",
    glowHex: "#F97316",
    tag: "NUMBERED",
    description:
      "Hand-burnished terracotta leather overlays paired with mossy suede heel counters and stitched cup-sole heritage.",
    specs: {
      upper: "Veg-Tan Leather",
      cushion: "EVA Matrix",
      sole: "Stitched Cup",
      cut: "Low",
      weight: "325g",
      edition: "03 / 180",
    },
    sizes: [7.5, 8, 9, 9.5, 10, 10.5, 11],
  },
  {
    id: "court-nine",
    rackCode: "M-04",
    rackNumber: 4,
    line: "AERO LAB",
    name: "Court Nine",
    colorway: "Abyss Black / Aero Cyan",
    category: "Men",
    styleType: "Runner",
    price: 220,
    image: "/sneakers/court-nine.png",
    accentHex: "#38BDF8",
    glowHex: "#0EA5E9",
    tag: "EXOSKELETON",
    description:
      "Adaptive neoprene inner bootie caged inside an injection-molded aero-cyan exoskeleton with coral traction pods.",
    specs: {
      upper: "Neoprene + TPU",
      cushion: "React-Air",
      sole: "Podded Foam",
      cut: "Low",
      weight: "282g",
      edition: "04 / 200",
    },
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
  },
  {
    id: "carbon-stealth",
    rackCode: "M-05",
    rackNumber: 5,
    line: "BLACK OPS",
    name: "Carbon Stealth",
    colorway: "Triple Obsidian / Amber",
    category: "Men",
    styleType: "Runner",
    price: 280,
    image: "/sneakers/carbon-stealth.png",
    accentHex: "#F59E0B",
    glowHex: "#D97706",
    tag: "LIMITED VAULT",
    description:
      "Woven carbon-fiber mudguards and brushed titanium eyelets built atop a faceted stealth midsole with amber air unit.",
    specs: {
      upper: "Woven Carbon",
      cushion: "Amber Air",
      sole: "Faceted Lug",
      cut: "Low",
      weight: "290g",
      edition: "05 / 100",
    },
    sizes: [8, 9, 9.5, 10, 10.5, 11, 12],
  },
  {
    id: "titan-obsidian",
    rackCode: "M-06",
    rackNumber: 6,
    line: "TRAIL OPS",
    name: "Titan Obsidian",
    colorway: "Gunmetal / Copper / Slate",
    category: "Men",
    styleType: "Mid-Top",
    price: 255,
    image: "/sneakers/titan-obsidian.png",
    accentHex: "#D97757",
    glowHex: "#B45309",
    tag: "ALL-TERRAIN",
    description:
      "Armored ballistic mesh mid-top anchored by brushed copper speed-lace hooks and an aggressive carbon-lugged sole.",
    specs: {
      upper: "Ballistic Mesh",
      cushion: "Lug Core",
      sole: "Vibram Carbon",
      cut: "Mid",
      weight: "362g",
      edition: "06 / 140",
    },
    sizes: [8, 8.5, 9, 10, 10.5, 11, 12],
  },
];

export const WOMEN_SNEAKERS: SneakerItem[] = [
  {
    id: "aura-sculpt",
    rackCode: "W-01",
    rackNumber: 1,
    line: "SCULPT LINE",
    name: "Aura Sculpt",
    colorway: "Blush Rose / Pearl Knit",
    category: "Female",
    styleType: "Sculpt",
    price: 230,
    image: "/sneakers/aura-sculpt.png",
    accentHex: "#F4A5AE",
    glowHex: "#FB7185",
    tag: "SIGNATURE DROP",
    description:
      "Velvet-soft blush suede wrapped around breathable pearl knit with rose-gold hardware and a sculpted cloud platform.",
    specs: {
      upper: "Suede + Knit",
      cushion: "Cloud Foam",
      sole: "Sculpted",
      cut: "Low",
      weight: "272g",
      edition: "01 / 200",
    },
    sizes: [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
  },
  {
    id: "kinetic-pop",
    rackCode: "W-02",
    rackNumber: 2,
    line: "COURT LINE",
    name: "Kinetic Bone",
    colorway: "Pearl Chalk / Sandstone",
    category: "Female",
    styleType: "Court",
    price: 210,
    image: "/sneakers/kinetic-pop.png",
    accentHex: "#E5C19B",
    glowHex: "#F5DEB3",
    tag: "MINIMAL",
    description:
      "A low court shoe in bone full-grain leather, finished like a luxury goods maker. Tan suede at the collar, a cream cupsole.",
    specs: {
      upper: "Full-grain",
      cushion: "Cloud Foam",
      sole: "Cupsole",
      cut: "Low",
      weight: "268g",
      edition: "02 / 300",
    },
    sizes: [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9.5],
  },
  {
    id: "vela-aero",
    rackCode: "W-03",
    rackNumber: 3,
    line: "AERO PULSE",
    name: "Vela Aero",
    colorway: "Lavender / Frosted Pearl",
    category: "Female",
    styleType: "Runner",
    price: 245,
    image: "/sneakers/vela-aero.png",
    accentHex: "#C084FC",
    glowHex: "#A855F7",
    tag: "FEATHERWEIGHT",
    description:
      "Featherlight lilac engineered mesh locked into a pearl TPU heel cradle over a translucent nitrogen rebound sole.",
    specs: {
      upper: "Aero Mesh",
      cushion: "Nitro Pod",
      sole: "Rebound",
      cut: "Low",
      weight: "228g",
      edition: "03 / 160",
    },
    sizes: [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
  },
  {
    id: "sola-noir",
    rackCode: "W-04",
    rackNumber: 4,
    line: "ATELIER NOIR",
    name: "Sola Noir",
    colorway: "Obsidian Satin / Champagne",
    category: "Female",
    styleType: "Court",
    price: 250,
    image: "/sneakers/sola-noir.png",
    accentHex: "#EAB308",
    glowHex: "#FACC15",
    tag: "ATELIER EDITION",
    description:
      "Satin-finish obsidian leather elevated with subtle champagne-gold piping and a crisp architectural platform cupsole.",
    specs: {
      upper: "Satin Nappa",
      cushion: "Memory Latex",
      sole: "Platform",
      cut: "Low",
      weight: "285g",
      edition: "04 / 120",
    },
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5],
  },
  {
    id: "lyra-mint",
    rackCode: "W-05",
    rackNumber: 5,
    line: "TRAIL STUDIO",
    name: "Lyra Mint",
    colorway: "Sage Mint / Charcoal Suede",
    category: "Female",
    styleType: "Runner",
    price: 215,
    image: "/sneakers/lyra-mint.png",
    accentHex: "#34D399",
    glowHex: "#10B981",
    tag: "KINETIC TRAIL",
    description:
      "Breathable sage-mint ripstop layered over protective charcoal suede with responsive seafoam traction lugs.",
    specs: {
      upper: "Ripstop + Suede",
      cushion: "Dual Foam",
      sole: "Trail Lug",
      cut: "Low",
      weight: "252g",
      edition: "05 / 190",
    },
    sizes: [5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9],
  },
  {
    id: "nova-crimson",
    rackCode: "W-06",
    rackNumber: 6,
    line: "HERITAGE HIGH",
    name: "Nova Crimson",
    colorway: "Coral Crimson / Warm Ivory",
    category: "Female",
    styleType: "High-Top",
    price: 235,
    image: "/sneakers/nova-crimson.png",
    accentHex: "#FB7185",
    glowHex: "#F43F5E",
    tag: "COURT ICON",
    description:
      "High-cut court silhouette pairing warm ivory leather quarters with coral-crimson nubuck overlays and tonal laces.",
    specs: {
      upper: "Coral Nubuck",
      cushion: "Air Heel",
      sole: "Cupsole",
      cut: "High",
      weight: "304g",
      edition: "06 / 175",
    },
    sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9],
  },
];

export const SNEAKER_CATALOG: SneakerItem[] = [
  ...MEN_SNEAKERS,
  ...WOMEN_SNEAKERS,
];

export interface ArchiveCubby {
  slotIndex: number;
  rackCode: string;
  line: string;
  sneaker: SneakerItem;
}

// Exact 15-pair 5x3 Wall Archive matching AERIS Screen Recording 2026-12-09 172039.mp4
const WALL_SOURCE: SneakerItem[] = [
  WOMEN_SNEAKERS[1], // A-01: Kinetic Bone (Court Line, white/tan)
  MEN_SNEAKERS[5],   // A-02: Titan Obsidian
  MEN_SNEAKERS[1],   // A-03: Halo Pulse (Run Line, volt sole - mirrors Vector Volt!)
  WOMEN_SNEAKERS[0], // A-04: Aura Sculpt
  MEN_SNEAKERS[2],   // A-05: Heritage 85
  WOMEN_SNEAKERS[3], // A-06: Sola Noir
  MEN_SNEAKERS[0],   // A-07: Crimson Apex High
  MEN_SNEAKERS[4],   // A-08: Carbon Stealth
  WOMEN_SNEAKERS[2], // A-09: Vela Aero
  MEN_SNEAKERS[3],   // A-10: Court Nine
  WOMEN_SNEAKERS[4], // A-11: Lyra Mint
  WOMEN_SNEAKERS[5], // A-12: Nova Crimson
  MEN_SNEAKERS[0],   // A-13: Crimson Apex Pro
  MEN_SNEAKERS[2],   // A-14: Heritage 85 Vault
  MEN_SNEAKERS[1],   // A-15: Halo Pulse Pro
];

export const ARCHIVE_RACKS_15: ArchiveCubby[] = WALL_SOURCE.map(
  (sneaker, idx) => ({
    slotIndex: idx,
    rackCode: `A-${String(idx + 1).padStart(2, "0")}`,
    line: idx >= 12 ? `${sneaker.line} PRO` : sneaker.line,
    sneaker:
      idx >= 12
        ? {
            ...sneaker,
            name: `${sneaker.name} Pro`,
            price: sneaker.price + 20,
          }
        : sneaker,
  })
);
