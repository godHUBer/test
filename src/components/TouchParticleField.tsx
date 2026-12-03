import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  homeVx: number;
  homeVy: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

interface TouchRipple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

export function TouchParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isTouchDevice =
      window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    if (!isTouchDevice) return;

    const isMobile = window.innerWidth < 768;
    const dpr = 1;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = isMobile ? 38 : 42;
    const palette = ['#F8F9FA', '#B0C4DE', '#FFB703'];
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const homeVx = (Math.random() - 0.5) * 0.28;
      const homeVy = (Math.random() - 0.5) * 0.24;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        homeVx,
        homeVy,
        vx: homeVx,
        vy: homeVy,
        size: 1.0 + Math.random() * 1.4,
        color: palette[i % 5 === 0 ? 2 : i % 2],
        alpha: 0.28 + Math.random() * 0.45,
      };
    });

    const ripples: TouchRipple[] = [];
    const pointers: Array<{ x: number; y: number }> = [];
    let pointerActive = false;
    let lastRippleTime = 0;

    const spawnRipple = (x: number, y: number, maxR = 95) => {
      const now = performance.now();
      if (now - lastRippleTime < 85) return;
      lastRippleTime = now;
      ripples.push({ x, y, r: 8, maxR, alpha: 0.65 });
    };

    const handleTouchStart = (e: TouchEvent) => {
      pointerActive = true;
      pointers.length = 0;
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        pointers.push({ x: t.clientX, y: t.clientY });
        ripples.push({ x: t.clientX, y: t.clientY, r: 6, maxR: 115, alpha: 0.75 });
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      pointerActive = true;
      pointers.length = 0;
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        pointers.push({ x: t.clientX, y: t.clientY });
        spawnRipple(t.clientX, t.clientY, 80);
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      pointers.length = 0;
      for (let i = 0; i < e.touches.length; i++) {
        pointers.push({ x: e.touches[i].clientX, y: e.touches[i].clientY });
      }
      pointerActive = pointers.length > 0;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    let rafId = 0;
    const repelRadius = isMobile ? 145 : 165;
    const linkDist = isMobile ? 95 : 115;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Update particle positions with smooth radial parting force away from touches
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointerActive) {
          for (let j = 0; j < pointers.length; j++) {
            const pt = pointers[j];
            const dx = p.x - pt.x;
            const dy = p.y - pt.y;
            const dist = Math.hypot(dx, dy);

            if (dist > 0.5 && dist < repelRadius) {
              const strength = Math.pow(1 - dist / repelRadius, 1.5) * 4.4;
              p.vx += (dx / dist) * strength;
              p.vy += (dy / dist) * strength;
            }
          }
        }

        // Gently relax velocity back to serene ambient drift
        p.vx += (p.homeVx - p.vx) * 0.045;
        p.vy += (p.homeVy - p.vy) * 0.045;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;
      }

      // Draw faint cosmic constellation links between nearby particles
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * 0.14;
            ctx.strokeStyle = `rgba(176, 196, 222, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw parting particles & touch glow boost when disturbed
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const speedBoost = Math.min(1, Math.hypot(p.vx - p.homeVx, p.vy - p.homeVy) / 3);

        ctx.globalAlpha = Math.min(1, p.alpha + speedBoost * 0.45);
        ctx.fillStyle = speedBoost > 0.35 ? '#FFB703' : p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + speedBoost * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw expanding touch ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += (rp.maxR - rp.r) * 0.12;
        rp.alpha *= 0.9;
        if (rp.alpha < 0.03) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = rp.alpha;
        ctx.strokeStyle = '#FFB703';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ contain: 'layout paint' }}
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
}
