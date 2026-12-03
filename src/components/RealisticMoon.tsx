import { useEffect, useRef } from 'react';

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, octaves = 5): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * smoothNoise(x * freq, y * freq);
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

interface Crater {
  x: number;
  y: number;
  r: number;
  bright: number;
}

function generateCraters(count: number): Crater[] {
  const craters: Crater[] = [];
  for (let i = 0; i < count; i++) {
    const angle = hash2D(i, 1.3) * Math.PI * 2;
    const dist = Math.sqrt(hash2D(i, 4.7)) * 0.88;
    const r = 0.015 + Math.pow(hash2D(i, 9.1), 3.2) * 0.095;
    craters.push({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      r,
      bright: hash2D(i, 13.7),
    });
  }
  // Prominent Tycho & Copernicus ray craters
  craters.push({ x: 0.08, y: 0.54, r: 0.055, bright: 1.0 });
  craters.push({ x: -0.34, y: -0.06, r: 0.048, bright: 0.95 });
  return craters;
}

export function RealisticMoon() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = 260;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    const data = img.data;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.46;
    const craters = generateCraters(68);

    // Subtle light direction for spherical shading (full moon with gentle 3D relief)
    const lx = -0.22;
    const ly = -0.25;
    const lz = 0.94;

    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const dx = (px - cx) / radius;
        const dy = (py - cy) / radius;
        const r2 = dx * dx + dy * dy;
        const idx = (py * size + px) * 4;

        if (r2 > 1) {
          data[idx + 3] = 0;
          continue;
        }

        const z = Math.sqrt(1 - r2);

        // Spherical UV distortion so texture wraps naturally around the globe
        const u = dx / (0.65 + 0.35 * z);
        const v = dy / (0.65 + 0.35 * z);

        // Large-scale lunar maria (dark basaltic plains)
        const mariaNoise = fbm(u * 2.1 + 4.2, v * 2.1 + 1.7, 5);
        const detailNoise = fbm(u * 10.5 + 12.1, v * 10.5 + 8.4, 4);
        const microGrain = hash2D(px * 0.7, py * 0.7) * 0.04;

        // Bias maria slightly toward top-left & upper-right like Earth's real full moon
        const mariaBias =
          Math.exp(-((dx + 0.25) ** 2 + (dy + 0.15) ** 2) * 2.6) * 0.18 +
          Math.exp(-((dx - 0.26) ** 2 + (dy + 0.08) ** 2) * 3.8) * 0.16 +
          Math.exp(-((dx - 0.05) ** 2 + (dy + 0.32) ** 2) * 5.0) * 0.12;

        const mariaMask = Math.max(0, Math.min(1, (mariaNoise - mariaBias - 0.34) * 2.8));

        // Base lunar albedo (bright highlands vs darker maria)
        let albedo = 0.56 + mariaMask * 0.31 + (detailNoise - 0.5) * 0.14 + microGrain;

        // Add realistic craters & sunlit rims
        for (let c = 0; c < craters.length; c++) {
          const cr = craters[c];
          const cdx = dx - cr.x;
          const cdy = dy - cr.y;
          const dist = Math.sqrt(cdx * cdx + cdy * cdy);
          if (dist < cr.r * 1.45) {
            const norm = dist / cr.r;
            if (norm < 0.78) {
              // Subtle shaded crater floor
              albedo -= (1 - norm / 0.78) * 0.07;
            } else if (norm < 1.1) {
              // Bright ejecta rim
              const rim = 1 - Math.abs(norm - 0.94) / 0.16;
              albedo += Math.max(0, rim) * (0.08 + cr.bright * 0.09);
            }
          }
        }

        // Tycho bright ejecta ray burst near bottom-center
        const tychoDx = dx - 0.08;
        const tychoDy = dy - 0.54;
        const tychoDist = Math.sqrt(tychoDx * tychoDx + tychoDy * tychoDy);
        if (tychoDist > 0.03 && tychoDist < 0.72) {
          const angle = Math.atan2(tychoDy, tychoDx);
          const rays = Math.pow(Math.max(0, Math.sin(angle * 7 + 0.8)), 6);
          const falloff = Math.max(0, 1 - tychoDist / 0.72);
          albedo += rays * falloff * 0.14;
        }

        albedo = Math.max(0.28, Math.min(1.0, albedo));

        // Soft full-moon Lommel-Seeliger + limb darkening illumination
        const ndotl = Math.max(0.25, dx * lx + dy * ly + z * lz);
        const limb = Math.pow(z, 0.28);
        const light = (0.72 + 0.28 * ndotl) * limb;

        // Warm pearlescent-silver lunar tint
        const lum = Math.min(255, albedo * light * 265);
        const r = Math.min(255, lum * 1.01);
        const g = Math.min(255, lum * 1.0);
        const b = Math.min(255, lum * 0.96);

        // Anti-aliased soft edge
        const edgeAlpha =
          r2 > 0.97 ? Math.max(0, Math.min(255, ((1 - r2) / 0.03) * 255)) : 255;

        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = edgeAlpha;
      }
    }

    ctx.putImageData(img, 0, 0);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="relative h-full w-full rounded-full"
    />
  );
}
