import * as THREE from "three";

/**
 * Creates a WebGLRenderer configured with ACES Filmic tone mapping and capped DPR.
 */
export function createConfiguredRenderer(
  canvas: HTMLCanvasElement,
  alpha = true
): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  return renderer;
}

/**
 * Generates a soft radial canvas texture for contact shadows, mist puffs, and floor glows.
 */
export function createRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor = "rgba(0,0,0,0)",
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, outerColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds an angular volcanic basalt rock mesh using seeded vertex displacement.
 */
export function createBasaltRock(
  radius: number,
  seed: number,
  material: THREE.Material
): THREE.Mesh {
  const geo = new THREE.DodecahedronGeometry(radius, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const n =
      Math.sin(vx * 3.1 + seed) *
      Math.cos(vy * 2.7 - seed * 0.5) *
      Math.sin(vz * 3.5 + seed * 1.3);
    const scale = 1 + n * 0.28;
    pos.setXYZ(i, vx * scale, vy * scale * 0.78, vz * scale);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

/**
 * Creates a volumetric multi-layer sneaker rig with curved 3D relief and depth silhouette
 * so real studio sneaker PNG renders interact naturally with 3D lighting and camera tilt.
 */
export function createVolumetricSneakerRig(
  texture: THREE.Texture,
  targetWidth: number,
  tintHex = "#ffffff"
): THREE.Group {
  const group = new THREE.Group();

  const img = texture.image as { width?: number; height?: number } | undefined;
  const aspect =
    img && img.width && img.height ? img.height / img.width : 0.72;
  const width = targetWidth;
  const height = targetWidth * aspect;

  // Subdivided plane with subtle convex bulge for 3D depth response under rim lights
  const frontGeo = new THREE.PlaneGeometry(width, height, 20, 14);
  const pos = frontGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i) / (width * 0.5);
    const ny = pos.getY(i) / (height * 0.5);
    const radial = Math.max(0, 1 - (nx * nx * 0.65 + ny * ny * 0.85));
    pos.setZ(i, radial * targetWidth * 0.085);
  }
  frontGeo.computeVertexNormals();

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const frontMat = new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.08,
    roughness: 0.42,
    metalness: 0.08,
    emissive: new THREE.Color(tintHex),
    emissiveMap: texture,
    emissiveIntensity: 0.22,
    side: THREE.DoubleSide,
  });

  const frontMesh = new THREE.Mesh(frontGeo, frontMat);
  group.add(frontMesh);

  // Subtle dark depth-backing silhouette to give physical thickness during parallax & orbit
  const backGeo = frontGeo.clone();
  const backMat = new THREE.MeshBasicMaterial({
    map: texture,
    color: 0x0e1015,
    transparent: true,
    alphaTest: 0.12,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });
  const backMesh = new THREE.Mesh(backGeo, backMat);
  backMesh.position.z = -targetWidth * 0.032;
  backMesh.scale.set(0.995, 0.995, 1);
  group.add(backMesh);

  return group;
}
