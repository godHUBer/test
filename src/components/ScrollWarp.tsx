import { useEffect } from 'react';

/** #7 Scroll-velocity warp: writes --warp-skew / --warp-stretch on <html>.
 *  Headings skew and tiles stretch with scroll speed, then settle.
 *  One rAF loop that only runs while there is velocity to decay. */
export function ScrollWarp() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let raf = 0, running = false;
    let lastY = window.scrollY, lastT = performance.now();
    let targetSkew = 0, skew = 0, stretch = 1;

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const tick = () => {
      skew += (targetSkew - skew) * 0.14;
      targetSkew *= 0.9;
      const targetStretch = 1 + Math.min(Math.abs(skew) * 0.006, 0.03);
      stretch += (targetStretch - stretch) * 0.14;
      root.style.setProperty('--warp-skew', `${skew.toFixed(3)}deg`);
      root.style.setProperty('--warp-stretch', stretch.toFixed(4));
      if (Math.abs(skew) > 0.01 || Math.abs(targetSkew) > 0.01) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        root.style.removeProperty('--warp-skew');
        root.style.removeProperty('--warp-stretch');
      }
    };
    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };
    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastT, 1);
      const v = (window.scrollY - lastY) / dt; // px per ms
      lastY = window.scrollY; lastT = now;
      targetSkew = clamp(v * 2.4, -3.6, 3.6);
      start();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
  }, []);
  return null;
}
