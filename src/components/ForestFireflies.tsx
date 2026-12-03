import { useEffect, useRef } from 'react';

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  turnSpeed: number;
  speed: number;
  size: number;
  phase: number;
  pulseRate: number;
  color: string;
}

export function ForestFireflies() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = Math.max(180, Math.floor(window.innerHeight * 0.28));

    const resize = () => {
      width = window.innerWidth;
      height = Math.max(180, Math.floor(window.innerHeight * 0.28));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = ['#FFB703', '#FFE27A', '#F8F9FA', '#FFD166'];
    const count = width < 640 ? 14 : 26;
    const fireflies: Firefly[] = Array.from({ length: count }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.22 + Math.random() * 0.38;
      return {
        x: Math.random() * width,
        y: height * (0.2 + Math.random() * 0.72),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        angle,
        turnSpeed: (Math.random() - 0.5) * 0.04,
        speed,
        size: 0.75 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        pulseRate: 0.015 + Math.random() * 0.02,
        color: palette[i % palette.length],
      };
    });

    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];

        // Organic insect-like meandering flight path
        f.turnSpeed += (Math.random() - 0.5) * 0.012;
        f.turnSpeed = Math.max(-0.06, Math.min(0.06, f.turnSpeed));
        f.angle += f.turnSpeed;

        // Slight vertical flutter like hovering insects around pine boughs
        const flutterY = Math.sin(f.phase * 2.3) * 0.14;
        f.vx = Math.cos(f.angle) * f.speed;
        f.vy = Math.sin(f.angle) * f.speed * 0.65 + flutterY;

        f.x += f.vx;
        f.y += f.vy;

        // Gentle boundary wrap / turn inside tree canopy zone
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;
        if (f.y < height * 0.12) {
          f.y = height * 0.12;
          f.angle = Math.abs(f.angle);
        }
        if (f.y > height * 0.94) {
          f.y = height * 0.94;
          f.angle = -Math.abs(f.angle);
        }

        // Slow, peaceful bioluminescent twinkle cycle
        f.phase += f.pulseRate;
        const glow = Math.pow(0.5 + 0.5 * Math.sin(f.phase), 2.2);
        const alpha = 0.08 + glow * 0.85;

        // Tiny bright insect core
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();

        // Soft warm golden-amber halo around roaming insect
        ctx.globalAlpha = alpha * 0.36;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0"
    />
  );
}
