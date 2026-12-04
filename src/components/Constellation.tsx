import { useEffect, useRef, useState } from 'react';

/** #3 Interactive constellation: SVG stars link to the cursor when close. */
const NODES = Array.from({ length: 16 }, (_, i) => ({
  x: 4 + ((i * 37 + 9) % 92),
  y: 5 + ((i * 23 + 7) % 55),
  r: i % 4 === 0 ? 2.2 : 1.3,
}));

export function Constellation() {
  const [dims, setDims] = useState({ w: 1200, h: 800 });
  const [enabled, setEnabled] = useState(false);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);
  const nodeRefs = useRef<Array<SVGCircleElement | null>>([]);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine && !reduced);
    const onResize = () => setDims({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        NODES.forEach((n, i) => {
          const px = (n.x / 100) * window.innerWidth;
          const py = (n.y / 100) * window.innerHeight;
          const d = Math.hypot(e.clientX - px, e.clientY - py);
          const line = lineRefs.current[i];
          const node = nodeRefs.current[i];
          if (line) {
            line.setAttribute('x2', String(e.clientX));
            line.setAttribute('y2', String(e.clientY));
            line.style.opacity = d < 250 ? String((1 - d / 250) * 0.55) : '0';
          }
          if (node) node.setAttribute('r', String(d < 250 ? n.r + (1 - d / 250) * 1.6 : n.r));
        });
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, [enabled]);

  if (!enabled) return null;
  const pts = NODES.map((n) => ({ x: (n.x / 100) * dims.w, y: (n.y / 100) * dims.h }));

  return (
    <svg aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1]" width={dims.w} height={dims.h}>
      {pts.slice(0, -1).map((p, i) => (
        <line key={`p${i}`} x1={p.x} y1={p.y} x2={pts[i + 1].x} y2={pts[i + 1].y} stroke="#B0C4DE" strokeOpacity="0.07" strokeWidth="1" />
      ))}
      {pts.map((p, i) => (
        <line key={`c${i}`} ref={(el) => { lineRefs.current[i] = el; }} x1={p.x} y1={p.y} x2={p.x} y2={p.y} stroke="#FFB703" strokeWidth="1" style={{ opacity: 0 }} />
      ))}
      {pts.map((p, i) => (
        <circle key={`n${i}`} ref={(el) => { nodeRefs.current[i] = el; }} cx={p.x} cy={p.y} r={NODES[i].r} fill="#E6EFF8" fillOpacity="0.75" />
      ))}
    </svg>
  );
}
