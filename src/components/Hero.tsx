import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './MotionPrimitives';

import { OrbitalScene } from './OrbitalScene';

export function Hero() {
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const magnetRaf = useRef(0);
  const repelLetters = (clientX: number, clientY: number) => {
    cancelAnimationFrame(magnetRaf.current);
    magnetRaf.current = requestAnimationFrame(() => {
      letterRefs.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = r.left + r.width / 2 - clientX;
        const dy = r.top + r.height / 2 - clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 0.01) {
          const f = (1 - dist / 110) * 16;
          el.style.transform = `translate(${(dx / dist * f).toFixed(1)}px, ${(dy / dist * f).toFixed(1)}px) rotate(${(dx * 0.12).toFixed(1)}deg) scale(1.08)`;
        } else {
          el.style.transform = '';
        }
      });
    });
  };
  const resetLetters = () => letterRefs.current.forEach((el) => { if (el) el.style.transform = ''; });
  const scene = useRef<HTMLElement>(null);
  const center = () => {
    scene.current?.style.removeProperty('--pitch');
    scene.current?.style.removeProperty('--yaw');
  };
  return (
    <section
      id="hero"
      ref={scene}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        event.currentTarget.style.setProperty('--pitch', `${y * -44}deg`);
        event.currentTarget.style.setProperty('--yaw', `${x * 60}deg`);
      }}
      onPointerLeave={center}
      onPointerCancel={center}
      className="relative flex min-h-[100dvh] sm:min-h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pt-24 pb-20 sm:pb-16"
    >
      <OrbitalScene />

      {/* Soft moonlight halo directly behind MANAV */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-[radial-gradient(circle,rgba(248,249,250,0.12)_0%,rgba(176,196,222,0.06)_42%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Lunar Interface Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-slate-300/20 bg-[#0D1B2A]/88 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#B0C4DE] uppercase"
        >
          {/* Mini glowing full-moon phase indicator */}
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[#F8F9FA]/40 animate-ping" />
            <span className="h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFFFFF_0%,#B0C4DE_75%,#6D839E_100%)]" />
          </span>
          <span>{portfolioData.identity.role}</span>
          <span className="hidden sm:inline text-[#FFB703]/80">·</span>
          <span className="hidden sm:inline text-[10px] tracking-[0.2em] text-[#FFB703]">
            LUNAR SYS
          </span>
        </motion.div>

        {/* Moon-Interface Centerpiece Heading */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block"
        >
          {/* Subtle HUD brackets framing MANAV KALE */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -left-3 sm:-top-3 sm:-left-7 h-4 w-4 sm:h-5 sm:w-5 border-t border-l border-[#B0C4DE]/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -right-3 sm:-top-3 sm:-right-7 h-4 w-4 sm:h-5 sm:w-5 border-t border-r border-[#B0C4DE]/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-3 sm:-bottom-3 sm:-left-7 h-4 w-4 sm:h-5 sm:w-5 border-b border-l border-[#FFB703]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -right-3 sm:-bottom-3 sm:-right-7 h-4 w-4 sm:h-5 sm:w-5 border-b border-r border-[#FFB703]/45"
          />

          <h1 className="font-display text-[2.65rem] sm:text-7xl md:text-8xl lg:text-[7.5rem] font-bold tracking-[-0.04em] leading-[0.98]">
            <span className="hero-word" role="text" aria-label="Manav Kale" onPointerMove={(e) => repelLetters(e.clientX, e.clientY)} onPointerLeave={resetLetters}>
              {'MANAV'.split('').map((ch, i) => (
                <span key={i} ref={(el) => { letterRefs.current[i] = el; }} aria-hidden="true" className="hero-letter hero-letter-light" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{ch}</span>
              ))}
              <span className="inline-block w-[0.35em]" aria-hidden="true" />
              {'KALE'.split('').map((ch, i) => (
                <span key={i} ref={(el) => { letterRefs.current[5 + i] = el; }} aria-hidden="true" className="hero-letter text-gradient-moon" style={{ animationDelay: `${0.55 + i * 0.07}s` }}>{ch}</span>
              ))}
            </span>
          </h1>

          {/* Moon-interface subtle degree / phase arc bar */}
          <div className="mx-auto mt-4 flex max-w-xs items-center justify-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#B0C4DE]/65">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B0C4DE]/40" />
            <span className="text-[#FFB703]/90">00° FULL MOON</span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B0C4DE]/40" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 sm:mt-7 max-w-2xl text-sm sm:text-lg md:text-xl text-[#B0C4DE] leading-relaxed font-light px-1"
        >
          {portfolioData.identity.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 sm:mt-10 flex w-full max-w-xs sm:max-w-none flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          <MagneticButton href="#about" variant="primary">
            <span>Explore Portfolio</span>
            <ArrowDown className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#contact" variant="secondary">
            <span>Contact Me</span>
            <ArrowUpRight className="h-4 w-4 text-[#FFB703]" />
          </MagneticButton>
        </motion.div>
      </div>

      {/* Animated scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B0C4DE]/70 hover:text-[#FFB703] transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="h-6 w-px bg-gradient-to-b from-[#FFB703] to-transparent"
        />
      </motion.a>
    </section>
  );
}
