import { useEffect, useRef, type CSSProperties } from 'react';

/* ------------------------------------------------------------------ */
/*  Pure-SVG animated background.                                      */
/*  One inline SVG, zero canvas, zero requestAnimationFrame loops,     */
/*  zero scroll listeners. All motion is CSS opacity/transform on      */
/*  grouped layers, which the browser composites cheaply.              */
/* ------------------------------------------------------------------ */

const STARS = Array.from({ length: 26 }, (_, i) => ({
  id: i + 1,
  x: ((i * 53 + 7) % 96 + 2) * 14.4,
  y: (((i * 37 + 11) % 58) + 2) * 9,
  r: i % 7 === 0 ? 2.4 : i % 3 === 0 ? 1.7 : 1.1,
  duration: `${(2.2 + ((i * 7) % 24) / 10).toFixed(1)}s`,
  delay: `${(((i * 13) % 35) / 10).toFixed(1)}s`,
  color: i % 9 === 0 ? '#FFB703' : i % 4 === 0 ? '#B0C4DE' : '#F8F9FA',
  cross: i % 8 === 0,
}));

const SNOW_GLINTS = [
  { id: 1, x: 205, y: 118, delay: '0.4s', duration: '4.6s' },
  { id: 2, x: 420, y: 96, delay: '1.8s', duration: '5.4s' },
  { id: 3, x: 635, y: 82, delay: '0.9s', duration: '4.9s' },
  { id: 4, x: 880, y: 88, delay: '2.3s', duration: '5.8s' },
  { id: 5, x: 1125, y: 104, delay: '1.2s', duration: '4.5s' },
  { id: 6, x: 1310, y: 126, delay: '2.9s', duration: '5.2s' },
];

const CRATERS = [
  { cx: -22, cy: -14, r: 13 }, { cx: 18, cy: 8, r: 9 }, { cx: -6, cy: 24, r: 7 },
  { cx: 30, cy: -22, r: 6 }, { cx: -34, cy: 16, r: 6 }, { cx: 8, cy: -32, r: 5 },
  { cx: 26, cy: 30, r: 4.5 }, { cx: -16, cy: -34, r: 4 },
];

/* Tiered pine silhouettes, generated once at module load (not per frame). */
interface PineSpec { x: number; height: number; width: number; tiers: number }

function buildPinePath(p: PineSpec, baseY: number): string {
  const topY = baseY - p.height;
  const halfW = p.width / 2;
  const parts: string[] = [`M ${p.x} ${topY}`];
  for (let t = 1; t <= p.tiers; t++) {
    const ratio = t / p.tiers;
    const outerY = topY + p.height * ratio * 0.88;
    parts.push(`L ${(p.x - halfW * (0.35 + ratio * 0.65)).toFixed(1)} ${outerY.toFixed(1)}`);
    if (t < p.tiers) parts.push(`L ${(p.x - halfW * (0.16 + ratio * 0.34)).toFixed(1)} ${(outerY - p.height * 0.055).toFixed(1)}`);
  }
  parts.push(`L ${(p.x - halfW * 0.28).toFixed(1)} ${baseY}`, `L ${(p.x + halfW * 0.28).toFixed(1)} ${baseY}`);
  for (let t = p.tiers; t >= 1; t--) {
    const ratio = t / p.tiers;
    const outerY = topY + p.height * ratio * 0.88;
    if (t < p.tiers) parts.push(`L ${(p.x + halfW * (0.16 + ratio * 0.34)).toFixed(1)} ${(outerY - p.height * 0.055).toFixed(1)}`);
    parts.push(`L ${(p.x + halfW * (0.35 + ratio * 0.65)).toFixed(1)} ${outerY.toFixed(1)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

const MID_PINES_PATH = Array.from({ length: 30 }, (_, i) => ({
  x: i * 50 + ((i * 13) % 18) - 10, height: 70 + ((i * 29) % 70), width: 34 + ((i * 17) % 22), tiers: 4 + (i % 3),
})).map((p) => buildPinePath(p, 250)).join(' ');

const FORE_PINES_PATH = Array.from({ length: 24 }, (_, i) => ({
  x: i * 62 + ((i * 19) % 22) - 15, height: 88 + ((i * 37) % 80), width: 44 + ((i * 23) % 26), tiers: 5 + (i % 2),
})).map((p) => buildPinePath(p, 238)).join(' ');

export function NightSkyBackground() {
  const layerRefs = useRef<Array<SVGGElement | null>>([]);
  const moonRef = useRef<SVGGElement | null>(null);

  /* Moon-gravity parallax: nearer star layers travel further with the
     pointer; the moon counter-drifts slightly. Direct style writes with
     a CSS transition do the easing — no continuous rAF loop. */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let raf = 0;
    const factors = [5, 11, 19];
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layerRefs.current.forEach((g, i) => {
          if (g) g.style.transform = `translate3d(${(-nx * factors[i]).toFixed(1)}px, ${(-ny * factors[i]).toFixed(1)}px, 0)`;
        });
        if (moonRef.current) moonRef.current.style.transform = `translate3d(${(nx * 7).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050A14]" style={{ contain: 'layout paint' }}>
      <svg className="svg-bg h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="presentation">
        <defs>
          <radialGradient id="sky-glow" cx="78%" cy="14%" r="75%">
            <stop offset="0%" stopColor="#1B2D48" stopOpacity="0.55" />
            <stop offset="38%" stopColor="#0D1B2A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#050A14" stopOpacity="0.98" />
          </radialGradient>
          <radialGradient id="moon-glow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F8F9FA" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#D6E6F8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#D6E6F8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="moon-face" cx="36%" cy="32%" r="80%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#E6EFF8" />
            <stop offset="82%" stopColor="#9DB4CE" />
            <stop offset="100%" stopColor="#6D839E" />
          </radialGradient>
          <linearGradient id="rock-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162B45" /><stop offset="100%" stopColor="#07101D" />
          </linearGradient>
          <linearGradient id="rock-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1D31" /><stop offset="100%" stopColor="#050A14" />
          </linearGradient>
          <linearGradient id="snow-bright" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="35%" stopColor="#E1ECF7" stopOpacity="0.82" />
            <stop offset="75%" stopColor="#8CA4C2" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#13263E" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="snow-mid" x1="0.85" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#F1F6FC" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#A6BDD6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#102034" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="valley-haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#778DA9" stopOpacity="0" />
            <stop offset="55%" stopColor="#778DA9" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#07111F" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="shoot-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F8F9FA" /><stop offset="55%" stopColor="#FFB703" stopOpacity="0.7" /><stop offset="100%" stopColor="#FFB703" stopOpacity="0" />
          </linearGradient>
          <clipPath id="moon-clip"><circle cx="0" cy="0" r="52" /></clipPath>
        </defs>

        <rect width="1440" height="900" fill="#050A14" />
        <rect width="1440" height="900" fill="url(#sky-glow)" />

        {/* Twinkling stars in 3 depth layers (mouse-gravity parallax) + shooting star */}
        <g className="bg-drift-slow">
          {[0, 1, 2].map((layer) => (
            <g key={layer} className="star-layer" ref={(el) => { layerRefs.current[layer] = el; }}>
              {STARS.filter((_, i) => i % 3 === layer).map((s) => s.cross ? (
                <path key={s.id} className="animate-twinkle" style={{ '--twinkle-duration': s.duration, '--twinkle-delay': s.delay } as CSSProperties}
                  transform={`translate(${s.x} ${s.y}) scale(${s.r / 4})`} fill={s.color}
                  d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8Z" />
              ) : (
                <circle key={s.id} className="animate-twinkle" style={{ '--twinkle-duration': s.duration, '--twinkle-delay': s.delay } as CSSProperties}
                  cx={s.x} cy={s.y} r={s.r} fill={s.color} />
              ))}
              {layer === 2 && (
                <g className="animate-shooting-star" style={{ '--shoot-duration': '9s', '--shoot-delay': '2s' } as CSSProperties}>
                  <rect x="1066" y="126" width="96" height="1.6" rx="0.8" fill="url(#shoot-grad)" transform="rotate(-25 1066 126)" />
                </g>
              )}
            </g>
          ))}
        </g>

        {/* SVG moon: gradients + crater circles (replaces 280x280 per-pixel canvas) */}
        <g transform="translate(1185 138)">
         <g ref={moonRef} className="moon-parallax">
          <g className="animate-moon-float">
            <circle r="150" fill="url(#moon-glow-grad)" className="animate-moon-glow" />
            <circle r="54" fill="url(#moon-face)" />
            <g clipPath="url(#moon-clip)">
              {CRATERS.map((c, i) => (
                <g key={i}>
                  <circle cx={c.cx} cy={c.cy} r={c.r} fill="#8CA4C2" opacity="0.35" />
                  <circle cx={c.cx - c.r * 0.25} cy={c.cy - c.r * 0.25} r={c.r * 0.72} fill="#F4F8FC" opacity="0.28" />
                </g>
              ))}
              <ellipse cx="-14" cy="-8" rx="34" ry="22" fill="#7E97B5" opacity="0.18" />
              <ellipse cx="20" cy="18" rx="26" ry="17" fill="#7E97B5" opacity="0.14" />
            </g>
            <circle r="54" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" />
            <ellipse cx="0" cy="-18" rx="74" ry="12" fill="#B0C4DE" opacity="0.12" className="animate-moon-wisp" />
          </g>
         </g>
        </g>

        {/* Drifting mist */}
        <ellipse className="animate-mist-slow" cx="720" cy="180" rx="620" ry="70" fill="#778DA9" opacity="0.07" />

        {/* Mountains */}
        <g transform="translate(0 470)">
          <path fill="url(#rock-far)" d="M0,420 L0,275 L48,238 L88,246 L142,188 L178,205 L218,154 L264,195 L312,118 L346,148 L385,134 L438,204 L486,162 L528,176 L588,92 L624,126 L662,110 L718,186 L765,148 L820,174 L884,74 L924,114 L962,98 L1018,178 L1076,138 L1128,162 L1196,86 L1244,128 L1288,116 L1346,184 L1396,152 L1440,178 L1440,420 Z" />
          <polygon fill="url(#snow-mid)" points="218,154 264,195 242,208 220,176 196,204 205,172" />
          <polygon fill="url(#snow-bright)" points="312,118 368,168 348,180 318,144 294,186 286,156" />
          <polygon fill="url(#snow-bright)" points="588,92 652,152 628,168 594,128 564,174 552,140" />
          <polygon fill="url(#snow-mid)" points="662,110 718,186 686,192 656,142 638,166" />
          <polygon fill="url(#snow-bright)" points="884,74 956,142 924,162 886,112 856,168 840,132" />
          <polygon fill="url(#snow-bright)" points="1196,86 1268,154 1236,168 1198,122 1168,170 1152,138" />
          <rect x="0" y="170" width="1440" height="140" fill="url(#valley-haze)" />
          <path fill="url(#rock-near)" d="M0,420 L0,305 L65,260 L118,274 L176,202 L222,232 L274,192 L344,258 L412,212 L478,244 L548,168 L602,216 L660,188 L732,254 L806,214 L872,248 L952,156 L1006,208 L1068,178 L1144,250 L1218,202 L1286,238 L1356,174 L1412,218 L1440,206 L1440,420 Z" />
          <polygon fill="url(#snow-bright)" points="176,202 232,248 206,258 178,226 154,258 142,238" />
          <polygon fill="url(#snow-mid)" points="274,192 344,258 312,262 276,222 252,252" />
          <polygon fill="url(#snow-bright)" points="548,168 622,232 592,244 552,198 522,242 504,216" />
          <polygon fill="url(#snow-bright)" points="952,156 1028,224 994,238 954,188 920,236 902,206" />
          <polygon fill="url(#snow-mid)" points="1068,178 1144,250 1106,254 1066,212 1038,238" />
          <polygon fill="url(#snow-bright)" points="1356,174 1422,228 1392,240 1358,202 1326,240 1310,214" />
          <path fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" d="M176,202 L222,232 M548,168 L602,216 M952,156 L1006,208 M1356,174 L1412,218" />
          {SNOW_GLINTS.map((g) => (
            <circle key={g.id} className="animate-twinkle" style={{ '--twinkle-duration': g.duration, '--twinkle-delay': g.delay } as CSSProperties} cx={g.x} cy={g.y} r="1.8" fill="#FFFFFF" />
          ))}
        </g>

        <ellipse className="animate-mist" cx="720" cy="760" rx="700" ry="60" fill="#778DA9" opacity="0.08" />

        {/* Pine forests */}
        <g transform="translate(0 648)">
          <rect x="0" y="218" width="1440" height="45" fill="#06101E" />
          <path d={MID_PINES_PATH} fill="#06101E" stroke="rgba(176,196,222,0.2)" strokeWidth="0.8" />
        </g>
        <g transform="translate(0 676)">
          <rect x="0" y="205" width="1440" height="40" fill="#030710" />
          <path d={FORE_PINES_PATH} fill="#030710" stroke="rgba(220,232,245,0.16)" strokeWidth="0.9" />
        </g>
      </svg>
    </div>
  );
}
