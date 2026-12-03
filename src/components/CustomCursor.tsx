import { useEffect, useRef } from 'react';

interface TrailNode {
  x: number;
  y: number;
  life: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

interface HomingSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: 'out' | 'return';
  age: number;
  outDuration: number;
  swirlDir: number;
  alpha: number;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Skip cursor canvas loop on touch-only mobile/tablet devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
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

    let visible = false;
    let pointerX = width / 2;
    let pointerY = height / 2;
    let starX = pointerX;
    let starY = pointerY;
    let prevStarX = starX;
    let prevStarY = starY;
    let isHovering = false;

    let isPointerDown = false;
    let downTimestamp = 0;
    let charge = 0;
    let coreOpacity = 1;

    const ribbon: TrailNode[] = [];
    const dust: SparkParticle[] = [];
    const homingSparks: HomingSpark[] = [];
    const shockwaves: Shockwave[] = [];
    const palette = ['#FFFFFF', '#E6F0FA', '#FFE599', '#FFB703'];

    const spawnHomingBurst = (
      x: number,
      y: number,
      count: number,
      speedMin: number,
      speedMax: number,
      outDuration: number
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        homingSparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 0.75 + Math.random() * 0.7,
          color: palette[i % palette.length],
          phase: 'out',
          age: 0,
          outDuration: outDuration + Math.floor(Math.random() * 6),
          swirlDir: i % 2 === 0 ? 1 : -1,
          alpha: 1,
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!visible) {
        starX = pointerX;
        starY = pointerY;
        prevStarX = pointerX;
        prevStarY = pointerY;
        visible = true;
      }
      const target = e.target as HTMLElement | null;
      isHovering = Boolean(
        target && target.closest('a, button, [role="button"], input, textarea')
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      isPointerDown = true;
      downTimestamp = performance.now();
      charge = 0;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !isPointerDown) return;
      const heldMs = performance.now() - downTimestamp;
      isPointerDown = false;

      if (heldMs >= 200 || charge > 0.15) {
        // Hold Release BLAST -> sparkles scatter and smoothly follow & regain to moving star
        const power = 0.55 + charge * 0.95;
        shockwaves.push({
          x: starX,
          y: starY,
          r: 6,
          maxR: 105 + charge * 135,
          alpha: 0.9,
        });
        spawnHomingBurst(starX, starY, 32, 4.2 * power, 11.5 * power, 26);
        coreOpacity = 0.25;
      } else {
        // Quick Click -> gentle spread and smooth homing regain following cursor
        shockwaves.push({
          x: starX,
          y: starY,
          r: 4,
          maxR: 46,
          alpha: 0.55,
        });
        spawnHomingBurst(starX, starY, 14, 2.4, 4.8, 14);
        coreOpacity = 0.5;
      }
      charge = 0;
    };

    const handleLeave = () => {
      visible = false;
      isPointerDown = false;
      charge = 0;
      ctx.clearRect(0, 0, width, height);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    let rafId = 0;
    let running = false;
    let time = 0;
    let idleTicks = 0;

    const ensureRunning = () => {
      idleTicks = 0;
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMoveWake = (e: PointerEvent) => {
      handlePointerMove(e);
      ensureRunning();
    };
    const onDownWake = (e: PointerEvent) => {
      handlePointerDown(e);
      ensureRunning();
    };
    const onUpWake = (e: PointerEvent) => {
      handlePointerUp(e);
      ensureRunning();
    };

    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', onMoveWake, { passive: true });
    window.addEventListener('pointerdown', onDownWake, { passive: true });
    window.addEventListener('pointerup', onUpWake, { passive: true });

    const drawLightStar = (
      x: number,
      y: number,
      outerR: number,
      innerR: number,
      rotation: number,
      fill: string,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      time += 0.045;
      ctx.clearRect(0, 0, width, height);

      // Additive blending makes the shooting star & sparkles look genuinely luminous and lighty
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      if (visible) {
        prevStarX = starX;
        prevStarY = starY;
        starX += (pointerX - starX) * 0.28;
        starY += (pointerY - starY) * 0.28;

        const vx = starX - prevStarX;
        const vy = starY - prevStarY;
        const speed = Math.hypot(vx, vy);

        if (isPointerDown) {
          const heldMs = performance.now() - downTimestamp;
          if (heldMs > 120) {
            charge = Math.min(1, (heldMs - 120) / 1000);
          }
        }

        // Smoothly regain core glow as sparkles return
        coreOpacity += (1 - coreOpacity) * 0.065;

        // Record ribbon nodes for continuous shooting-star light streak
        ribbon.push({ x: starX, y: starY, life: 1 });
        if (ribbon.length > 22) ribbon.shift();
        for (let i = 0; i < ribbon.length; i++) {
          ribbon[i].life -= 0.055;
        }
        while (ribbon.length > 0 && ribbon[0].life <= 0) {
          ribbon.shift();
        }

        // Draw continuous feathery shooting-star light tail
        if (ribbon.length > 2 && !isPointerDown) {
          for (let i = 1; i < ribbon.length; i++) {
            const p0 = ribbon[i - 1];
            const p1 = ribbon[i];
            const progress = i / ribbon.length;
            const alpha = Math.max(0, p1.life * progress * 0.55 * coreOpacity);
            if (alpha <= 0.01) continue;

            ctx.strokeStyle =
              progress > 0.72
                ? `rgba(255, 255, 255, ${alpha})`
                : progress > 0.35
                  ? `rgba(220, 233, 248, ${alpha * 0.85})`
                  : `rgba(255, 183, 3, ${alpha * 0.7})`;
            ctx.lineWidth = Math.max(0.6, progress * 4.2);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
          }
        }

        // Spawn tiny shiny micro-sparkles along the shooting star wake
        if (speed > 0.5 && !isPointerDown) {
          const count = speed > 12 ? 3 : 2;
          for (let i = 0; i < count; i++) {
            dust.push({
              x: starX + (Math.random() - 0.5) * 3,
              y: starY + (Math.random() - 0.5) * 3,
              vx: -vx * 0.1 + (Math.random() - 0.5) * 0.45,
              vy: -vy * 0.1 + (Math.random() - 0.5) * 0.45,
              life: 1,
              size: 0.5 + Math.random() * 0.65,
              color: Math.random() > 0.3 ? '#FFFFFF' : '#FFE599',
            });
          }
        } else if (isPointerDown && charge > 0.05) {
          // Charging inward tiny light wisps while holding
          if (Math.random() < 0.8) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 24 + charge * 26;
            dust.push({
              x: starX + Math.cos(angle) * dist,
              y: starY + Math.sin(angle) * dist,
              vx: -Math.cos(angle) * (2.0 + charge * 2.4),
              vy: -Math.sin(angle) * (2.0 + charge * 2.4),
              life: 1,
              size: 0.65 + charge * 0.6,
              color: Math.random() > 0.35 ? '#FFE599' : '#FFFFFF',
            });
          }
        }

        // Render tiny shiny micro-sparkles
        for (let i = dust.length - 1; i >= 0; i--) {
          const p = dust[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= isPointerDown ? 0.065 : 0.038;
          if (p.life <= 0) {
            dust.splice(i, 1);
            continue;
          }
          const twinkle = 0.65 + 0.35 * Math.sin(time * 8 + i * 1.7);
          ctx.globalAlpha = p.life * 0.9 * twinkle;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = p.life * 0.35 * twinkle;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2 * p.life, 0, Math.PI * 2);
          ctx.fill();
        }

        // Charge glow & ring when holding ("ready to blast")
        const jitterX = isPointerDown ? (Math.random() - 0.5) * charge * 3.0 : 0;
        const jitterY = isPointerDown ? (Math.random() - 0.5) * charge * 3.0 : 0;
        const headX = starX + jitterX;
        const headY = starY + jitterY;

        if (isPointerDown && charge > 0.02) {
          const ringR = 14 + (1 - charge) * 18 + Math.sin(time * 4) * 1.8;
          ctx.globalAlpha = 0.45 + charge * 0.5;
          ctx.strokeStyle = '#FFE599';
          ctx.lineWidth = 1.2 + charge * 1.5;
          ctx.beginPath();
          ctx.arc(headX, headY, ringR, 0, Math.PI * 2 * charge);
          ctx.stroke();

          const chargeGrad = ctx.createRadialGradient(
            headX,
            headY,
            1,
            headX,
            headY,
            22 + charge * 22
          );
          chargeGrad.addColorStop(0, `rgba(255, 255, 255, ${0.55 + charge * 0.4})`);
          chargeGrad.addColorStop(0.4, `rgba(255, 229, 153, ${0.28 + charge * 0.4})`);
          chargeGrad.addColorStop(1, 'rgba(255, 183, 3, 0)');
          ctx.fillStyle = chargeGrad;
          ctx.beginPath();
          ctx.arc(headX, headY, 22 + charge * 22, 0, Math.PI * 2);
          ctx.fill();
        }

        // Luminous ethereal shooting-star core
        const baseScale = isPointerDown
          ? 1 + charge * 0.6
          : isHovering
            ? 1.22
            : 1;

        const coreGlow = ctx.createRadialGradient(
          headX,
          headY,
          0.5,
          headX,
          headY,
          20 * baseScale
        );
        coreGlow.addColorStop(0, `rgba(255, 255, 255, ${0.85 * coreOpacity})`);
        coreGlow.addColorStop(0.28, `rgba(220, 235, 250, ${0.42 * coreOpacity})`);
        coreGlow.addColorStop(0.6, `rgba(255, 183, 3, ${0.14 * coreOpacity})`);
        coreGlow.addColorStop(1, 'rgba(255, 183, 3, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(headX, headY, 20 * baseScale, 0, Math.PI * 2);
        ctx.fill();

        const rot = speed > 1.5 && !isPointerDown ? Math.atan2(vy, vx) : time * 0.45;
        drawLightStar(
          headX,
          headY,
          10.5 * baseScale,
          1.8 * baseScale,
          rot,
          '#FFFFFF',
          0.95 * coreOpacity
        );
        drawLightStar(
          headX,
          headY,
          5.5 * baseScale,
          1.2 * baseScale,
          rot + Math.PI / 4,
          '#FFE599',
          0.8 * coreOpacity
        );
      }

      // Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += (sw.maxR - sw.r) * 0.14;
        sw.alpha *= 0.89;
        if (sw.alpha < 0.025) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sw.alpha;
        ctx.strokeStyle = '#FFE599';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Click / Blast Sparkles: spread outward, then follow moving cursor & swirl smoothly back into star
      for (let i = homingSparks.length - 1; i >= 0; i--) {
        const s = homingSparks[i];
        s.age++;

        if (s.phase === 'out') {
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.9;
          s.vy *= 0.9;
          if (s.age >= s.outDuration) {
            s.phase = 'return';
          }
        } else {
          // Critically damped homing + gentle tangential swirl following live (starX, starY)
          const dx = starX - s.x;
          const dy = starY - s.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 4.5) {
            homingSparks.splice(i, 1);
            coreOpacity = Math.min(1, coreOpacity + 0.04);
            continue;
          }

          const nx = dx / dist;
          const ny = dy / dist;
          // Tangential swirl weakens smoothly as sparkle nears the star
          const swirlFactor = Math.min(1, dist / 60) * 1.4 * s.swirlDir;
          const tx = -ny * swirlFactor;
          const ty = nx * swirlFactor;

          // Pull speed adapts smoothly to distance so sparkles keep up even when cursor moves fast
          const pull = Math.min(14, 1.4 + dist * 0.12);
          const targetVx = nx * pull + tx;
          const targetVy = ny * pull + ty;

          s.vx += (targetVx - s.vx) * 0.16;
          s.vy += (targetVy - s.vy) * 0.16;
          s.x += s.vx;
          s.y += s.vy;
          s.alpha = Math.min(1, dist / 14 + 0.25);
        }

        // Draw tiny, crisp shiny sparkle with bright core glint
        const glint = 0.7 + 0.3 * Math.sin(time * 9 + i * 2.1);
        ctx.globalAlpha = s.alpha * 0.95 * glint;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = s.alpha * 0.42 * glint;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      const hasActiveFx =
        dust.length > 0 ||
        homingSparks.length > 0 ||
        shockwaves.length > 0 ||
        isPointerDown ||
        ribbon.length > 2 ||
        Math.abs(pointerX - starX) > 0.3 ||
        Math.abs(pointerY - starY) > 0.3;

      if (hasActiveFx) {
        idleTicks = 0;
      } else {
        idleTicks++;
      }

      if (visible && idleTicks < 24) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMoveWake);
      window.removeEventListener('pointerdown', onDownWake);
      window.removeEventListener('pointerup', onUpWake);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
