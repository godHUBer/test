import React, { useEffect, useRef } from 'react';
import { RealisticMoon } from './RealisticMoon';
import { ForestFireflies } from './ForestFireflies';

interface Star {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  isCross?: boolean;
}

const STARS: Star[] = Array.from({ length: 35 }, (_, i) => {
  const top = ((i * 37 + 11) % 58) + 2;
  const left = ((i * 53 + 7) % 96) + 2;
  const size = i % 7 === 0 ? 3 : i % 3 === 0 ? 2.1 : 1.4;
  const duration = (2.2 + ((i * 7) % 24) / 10).toFixed(1) + 's';
  const delay = (((i * 13) % 35) / 10).toFixed(1) + 's';
  const color = i % 9 === 0 ? '#FFB703' : i % 4 === 0 ? '#B0C4DE' : '#F8F9FA';
  return {
    id: i + 1,
    top: `${top}%`,
    left: `${left}%`,
    size,
    duration,
    delay,
    color,
    isCross: i % 8 === 0,
  };
});

// Tiny crystalline ice glints sparkling gently along the Himalayan snow ridges
const SNOW_GLINTS = [
  { id: 1, bottom: '32%', left: '14%', delay: '0.4s', duration: '4.6s' },
  { id: 2, bottom: '36%', left: '29%', delay: '1.8s', duration: '5.4s' },
  { id: 3, bottom: '38%', left: '44%', delay: '0.9s', duration: '4.9s' },
  { id: 4, bottom: '39%', left: '61%', delay: '2.3s', duration: '5.8s' },
  { id: 5, bottom: '35%', left: '78%', delay: '1.2s', duration: '4.5s' },
  { id: 6, bottom: '31%', left: '91%', delay: '2.9s', duration: '5.2s' },
];

// Realistic multi-tiered conifer pine tree generator for crisp forest silhouettes
interface PineSpec {
  x: number;
  height: number;
  width: number;
  tiers: number;
}

const MID_PINES: PineSpec[] = Array.from({ length: 34 }, (_, i) => ({
  x: i * 44 + ((i * 13) % 18) - 10,
  height: 75 + ((i * 29) % 75),
  width: 34 + ((i * 17) % 22),
  tiers: 4 + (i % 3),
}));

const FORE_PINES: PineSpec[] = Array.from({ length: 28 }, (_, i) => ({
  x: i * 54 + ((i * 19) % 22) - 15,
  height: 90 + ((i * 37) % 85),
  width: 44 + ((i * 23) % 26),
  tiers: 5 + (i % 2),
}));

function buildPinePath(p: PineSpec, baseY: number): string {
  const topY = baseY - p.height;
  const parts: string[] = [];
  const halfW = p.width / 2;

  // Build left side from peak down through layered pine boughs
  parts.push(`M ${p.x} ${topY}`);
  for (let t = 1; t <= p.tiers; t++) {
    const ratio = t / p.tiers;
    const outerY = topY + p.height * ratio * 0.88;
    const outerX = p.x - halfW * (0.35 + ratio * 0.65);
    const notchY = outerY - p.height * 0.055;
    const notchX = p.x - halfW * (0.16 + ratio * 0.34);
    parts.push(`L ${outerX.toFixed(1)} ${outerY.toFixed(1)}`);
    if (t < p.tiers) {
      parts.push(`L ${notchX.toFixed(1)} ${notchY.toFixed(1)}`);
    }
  }
  parts.push(`L ${(p.x - halfW * 0.28).toFixed(1)} ${baseY}`);
  parts.push(`L ${(p.x + halfW * 0.28).toFixed(1)} ${baseY}`);

  // Build right side back up through layered boughs (moonlit edge)
  for (let t = p.tiers; t >= 1; t--) {
    const ratio = t / p.tiers;
    const outerY = topY + p.height * ratio * 0.88;
    const outerX = p.x + halfW * (0.35 + ratio * 0.65);
    const notchY = outerY - p.height * 0.055;
    const notchX = p.x + halfW * (0.16 + ratio * 0.34);
    if (t < p.tiers) {
      parts.push(`L ${notchX.toFixed(1)} ${notchY.toFixed(1)}`);
    }
    parts.push(`L ${outerX.toFixed(1)} ${outerY.toFixed(1)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

const MID_PINES_PATH = MID_PINES.map((p) => buildPinePath(p, 240)).join(' ');
const FORE_PINES_PATH = FORE_PINES.map((p) => buildPinePath(p, 228)).join(' ');

export function NightSkyBackground() {
  const starLayerRef = useRef<HTMLDivElement>(null);
  const moonLayerRef = useRef<HTMLDivElement>(null);
  const mountainLayerRef = useRef<HTMLDivElement>(null);
  const midTreeLayerRef = useRef<HTMLDivElement>(null);
  const foreTreeLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateParallax = () => {
      const scrollY = window.scrollY || 0;
      const starOffset = Math.min(scrollY * 0.04, 80);
      const moonOffset = Math.min(scrollY * 0.025, 50);
      const mountainOffset = Math.min(scrollY * 0.02, 42);
      const midTreeOffset = Math.min(scrollY * 0.035, 68);
      const foreTreeOffset = Math.min(scrollY * 0.055, 100);

      if (starLayerRef.current) {
        starLayerRef.current.style.transform = `translate3d(0, -${starOffset}px, 0)`;
      }
      if (moonLayerRef.current) {
        moonLayerRef.current.style.transform = `translate3d(0, -${moonOffset}px, 0)`;
      }
      if (mountainLayerRef.current) {
        mountainLayerRef.current.style.transform = `translate3d(0, ${mountainOffset}px, 0)`;
      }
      if (midTreeLayerRef.current) {
        midTreeLayerRef.current.style.transform = `translate3d(0, ${midTreeOffset}px, 0)`;
      }
      if (foreTreeLayerRef.current) {
        foreTreeLayerRef.current.style.transform = `translate3d(0, ${foreTreeOffset}px, 0)`;
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ contain: 'layout paint' }}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050A14]"
    >
      {/* Deep celestial sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 78% 14%, rgba(27, 45, 72, 0.52) 0%, rgba(13, 27, 42, 0.38) 38%, rgba(5, 10, 20, 0.96) 100%)',
        }}
      />

      {/* Twinkling starfield (~35 lightweight stars) */}
      <div ref={starLayerRef} className="absolute inset-0 will-change-transform">
        {STARS.map((star) =>
          star.isCross ? (
            <span
              key={star.id}
              className="animate-twinkle absolute flex items-center justify-center"
              style={
                {
                  top: star.top,
                  left: star.left,
                  width: `${star.size * 3.5}px`,
                  height: `${star.size * 3.5}px`,
                  '--twinkle-duration': star.duration,
                  '--twinkle-delay': star.delay,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 16 16" className="h-full w-full">
                <path
                  d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8Z"
                  fill={star.color}
                />
              </svg>
            </span>
          ) : (
            <span
              key={star.id}
              className="animate-twinkle absolute rounded-full"
              style={
                {
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: star.color,
                  '--twinkle-duration': star.duration,
                  '--twinkle-delay': star.delay,
                } as React.CSSProperties
              }
            />
          )
        )}

        {/* Distant shooting star */}
        <span
          className="animate-shooting-star absolute top-[14%] left-[74%] h-[1.5px] w-24 rounded-full bg-gradient-to-r from-[#F8F9FA] via-[#FFB703]/70 to-transparent"
          style={
            {
              '--shoot-duration': '9s',
              '--shoot-delay': '2s',
            } as React.CSSProperties
          }
        />
      </div>

      {/* Realistic, Glossy Shining Full Moon in upper-right sky */}
      <div
        ref={moonLayerRef}
        className="absolute right-[5%] top-[6%] sm:right-[10%] sm:top-[8%] will-change-transform"
      >
        <div className="animate-moon-float relative h-20 w-20 sm:h-36 sm:w-36">
          {/* Vast atmospheric night-sky scattering bloom (zero blur filter) */}
          <div className="animate-moon-glow absolute -inset-40 sm:-inset-56 rounded-full bg-[radial-gradient(circle,rgba(248,249,250,0.22)_0%,rgba(214,230,248,0.12)_24%,rgba(148,176,212,0.05)_46%,transparent_72%)]" />

          {/* Subtle breathing atmospheric ice-crystal lunar corona ring */}
          <div
            className="animate-moon-corona absolute -inset-24 sm:-inset-32 rounded-full"
            style={{
              background:
                'radial-gradient(circle, transparent 42%, rgba(226,238,252,0.09) 56%, rgba(176,196,222,0.12) 64%, rgba(255,215,130,0.04) 70%, transparent 78%)',
            }}
          />

          {/* Glossy tight pearlescent bloom hugging the lunar rim */}
          <div className="absolute -inset-8 sm:-inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.45)_38%,rgba(235,244,255,0.22)_54%,rgba(176,196,222,0.06)_68%,transparent_76%)]" />

          <RealisticMoon />

          {/* Delicate glossy specular rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-white/35"
            style={{
              background:
                'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 38%, transparent 65%)',
            }}
          />

          {/* Soft translucent cloud veil gliding calmly across the moon */}
          <div className="animate-moon-wisp pointer-events-none absolute -inset-x-10 top-[36%] h-10 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(176,196,222,0.16)_0%,transparent_72%)]" />
        </div>
      </div>

      {/* Soft drifting cloud wisps */}
      <div className="animate-mist-slow absolute -left-1/4 top-[8%] h-52 w-[150%] bg-[radial-gradient(ellipse_45%_50%_at_70%_50%,rgba(119,141,169,0.12)_0%,transparent_70%)]" />

      {/* Static subtle volumetric light rays */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            'conic-gradient(from 195deg at 82% 10%, transparent 0deg, rgba(176, 196, 222, 0.16) 14deg, transparent 30deg, rgba(119, 141, 169, 0.12) 44deg, transparent 62deg)',
        }}
      />

      {/* Sculpted 3D Himalayan Mountain Ranges with Shiny Moonlit Snow Slopes & Couloirs */}
      <div
        ref={mountainLayerRef}
        className="absolute inset-x-0 bottom-0 h-[32vh] min-h-[200px] sm:h-[48vh] sm:min-h-[290px] will-change-transform"
      >
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            {/* Dark rock shadow slope */}
            <linearGradient id="himalaya-rock-far" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#162B45" />
              <stop offset="100%" stopColor="#07101D" />
            </linearGradient>
            <linearGradient id="himalaya-rock-near" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0E1D31" />
              <stop offset="100%" stopColor="#050A14" />
            </linearGradient>
            {/* Shiny moonlit snow face (illuminated from upper-right moon) */}
            <linearGradient id="himalaya-snow-bright" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="35%" stopColor="#E1ECF7" stopOpacity="0.82" />
              <stop offset="75%" stopColor="#8CA4C2" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#13263E" stopOpacity="0" />
            </linearGradient>
            {/* Secondary glacial ice sheen */}
            <linearGradient id="himalaya-snow-mid" x1="85%" y1="0%" x2="15%" y2="100%">
              <stop offset="0%" stopColor="#F1F6FC" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#A6BDD6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#102034" stopOpacity="0.04" />
            </linearGradient>
            {/* Alpine valley atmospheric haze */}
            <linearGradient id="valley-haze" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#778DA9" stopOpacity="0" />
              <stop offset="55%" stopColor="#778DA9" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#07111F" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Far 8000m Himalayan Massif Silhouette */}
          <path
            fill="url(#himalaya-rock-far)"
            d="M0,420 L0,275 L48,238 L88,246 L142,188 L178,205 L218,154 L264,195 L312,118 L346,148 L385,134 L438,204 L486,162 L528,176 L588,92 L624,126 L662,110 L718,186 L765,148 L820,174 L884,74 L924,114 L962,98 L1018,178 L1076,138 L1128,162 L1196,86 L1244,128 L1288,116 L1346,184 L1396,152 L1440,178 L1440,420 Z"
          />

          {/* Moonlit right snow faces & sharp ridge ribs on far massif */}
          <polygon
            fill="url(#himalaya-snow-mid)"
            points="218,154 264,195 242,208 220,176 196,204 205,172"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="312,118 368,168 348,180 318,144 294,186 286,156"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="588,92 652,152 628,168 594,128 564,174 552,140"
          />
          <polygon
            fill="url(#himalaya-snow-mid)"
            points="662,110 718,186 686,192 656,142 638,166"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="884,74 956,142 924,162 886,112 856,168 840,132"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="962,98 1018,178 984,182 954,134 934,158"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="1196,86 1268,154 1236,168 1198,122 1168,170 1152,138"
          />

          {/* Subtle valley mist separating far massif from foreground ridge */}
          <rect x="0" y="170" width="1440" height="140" fill="url(#valley-haze)" />

          {/* Foreground Sculpted Himalayan Ridge */}
          <path
            fill="url(#himalaya-rock-near)"
            d="M0,420 L0,305 L65,260 L118,274 L176,202 L222,232 L274,192 L344,258 L412,212 L478,244 L548,168 L602,216 L660,188 L732,254 L806,214 L872,248 L952,156 L1006,208 L1068,178 L1144,250 L1218,202 L1286,238 L1356,174 L1412,218 L1440,206 L1440,420 Z"
          />

          {/* Shiny moonlit snow cornices & steep sunlit ridges on foreground peaks */}
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="176,202 232,248 206,258 178,226 154,258 142,238"
          />
          <polygon
            fill="url(#himalaya-snow-mid)"
            points="274,192 344,258 312,262 276,222 252,252"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="548,168 622,232 592,244 552,198 522,242 504,216"
          />
          <polygon
            fill="url(#himalaya-snow-mid)"
            points="660,188 732,254 696,258 658,218 632,244"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="952,156 1028,224 994,238 954,188 920,236 902,206"
          />
          <polygon
            fill="url(#himalaya-snow-mid)"
            points="1068,178 1144,250 1106,254 1066,212 1038,238"
          />
          <polygon
            fill="url(#himalaya-snow-bright)"
            points="1356,174 1422,228 1392,240 1358,202 1326,240 1310,214"
          />

          {/* Fine shimmering ridge highlight lines */}
          <path
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.2"
            d="M176,202 L222,232 M548,168 L602,216 M952,156 L1006,208 M1356,174 L1412,218"
          />
        </svg>

        {/* Tiny crystalline ice glints along snow peaks */}
        {SNOW_GLINTS.map((g) => (
          <span
            key={g.id}
            className="animate-twinkle absolute h-[2px] w-[2px] rounded-full bg-white"
            style={
              {
                bottom: g.bottom,
                left: g.left,
                '--twinkle-duration': g.duration,
                '--twinkle-delay': g.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Low-lying drifting mist layer */}
      <div className="animate-mist absolute -left-1/4 bottom-[7vh] h-48 w-[150%] bg-[radial-gradient(ellipse_60%_55%_at_50%_60%,rgba(119,141,169,0.14)_0%,transparent_72%)]" />

      {/* Midground Multi-Tiered Pine Forest with Moonlit Silver Rim */}
      <div
        ref={midTreeLayerRef}
        className="absolute inset-x-0 bottom-0 h-[21vh] min-h-[140px] sm:h-[28vh] sm:min-h-[190px] will-change-transform"
      >
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="h-full w-full">
          <rect x="0" y="218" width="1440" height="45" fill="#06101E" />
          <path
            d={MID_PINES_PATH}
            fill="#06101E"
            stroke="rgba(176, 196, 222, 0.2)"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      {/* Foreground Tall Tiered Pines with Subtle Amber/Silver Sheen & Roaming Fireflies */}
      <div
        ref={foreTreeLayerRef}
        className="absolute inset-x-0 -bottom-4 h-[19vh] min-h-[125px] sm:h-[25vh] sm:min-h-[165px] will-change-transform"
      >
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="h-full w-full">
          <rect x="0" y="205" width="1440" height="40" fill="#030710" />
          <path
            d={FORE_PINES_PATH}
            fill="#030710"
            stroke="rgba(220, 232, 245, 0.16)"
            strokeWidth="0.9"
          />
        </svg>

        {/* Roaming glowing forest insects / fireflies drifting organically around trees */}
        <ForestFireflies />
      </div>
    </div>
  );
}
