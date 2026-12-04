import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import LiquidGlass from 'liquid-glass-react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  direction?: 'up' | 'left' | 'right' | 'scale' | 'roll';
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  yOffset = 24,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (direction === 'roll') {
    return (
      <div
        ref={ref}
        className={`text-roll ${className}`}
        data-revealed={visible}
        style={{ transitionDelay: `${delay * 1000}ms` }}
      >
        <div className="text-roll-content">{children}</div>
      </div>
    );
  }

  const hOffset = isSmallScreen ? 16 : 32;
  const vOffset = isSmallScreen ? 14 : yOffset;

  const hiddenTransform =
    direction === 'left'
      ? `translate3d(-${hOffset}px, 0, 0)`
      : direction === 'right'
        ? `translate3d(${hOffset}px, 0, 0)`
        : direction === 'scale'
          ? 'perspective(1000px) translate3d(0, 22px, -32px) rotateX(9deg)'
          : `translate3d(0, ${vOffset}px, 0)`;

  return (
    <div
      ref={ref}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'transform') setSettled(true);
      }}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'perspective(1000px) translate3d(0, 0, 0) rotateX(0deg)' : hiddenTransform,
        transitionProperty: 'transform, opacity',
        transitionDuration: isSmallScreen ? '520ms' : '680ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${Math.round((isSmallScreen ? delay * 0.45 : delay * 0.7) * 1000)}ms`,
        willChange: settled ? 'auto' : 'transform, opacity',
      }}
      className={`depth-reveal ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={lineRef} className="mb-9 sm:mb-12 md:mb-16 max-w-2xl">
      <div className="inline-flex items-center gap-3 mb-2.5 sm:mb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] shadow-[0_0_8px_rgba(255,183,3,0.9)]" />
        <span
          style={{
            transform: inView ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="h-px w-8 sm:w-10 bg-gradient-to-r from-[#FFB703] to-[#B0C4DE]/60"
        />
        <Reveal direction="roll" delay={0.02}>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#FFB703]">
            {eyebrow}
          </span>
        </Reveal>
      </div>
      <Reveal direction="roll" delay={0.11}>
        <h2 className="heading-sheen font-display text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F8F9FA]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal direction="roll" delay={0.21}>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-[#B0C4DE] leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

interface TechCardProps {
  children: React.ReactNode;
  className?: string;
}

export function TechCard({ children, className = '' }: TechCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 20, mass: 0.6 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 20, mass: 0.6 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    const spot = spotlightRef.current;
    if (spot) {
      spot.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(255, 183, 3, 0.07), rgba(120, 140, 170, 0.04) 45%, transparent 75%)`;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rotateY.set(((x / rect.width) - 0.5) * 7);
    rotateX.set((0.5 - (y / rect.height)) * 7);
  };

  const resetTilt = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -6, scale: 1.012 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`tech-card group relative overflow-hidden rounded-2xl bg-[#02040A]/78 border border-slate-400/10 shadow-[0_18px_45px_rgba(0,0,0,0.72)] transition-[border-color,box-shadow] duration-300 hover:border-[#FFB703]/28 hover:shadow-[0_26px_60px_rgba(0,0,0,0.85)] active:border-[#FFB703]/55 ${className}`}
    >
      {/* Unmodified liquid-glass-react rendering the card's glass surface */}
      <div className="liquid-glass-layer" aria-hidden="true">
        <LiquidGlass
          displacementScale={20}
          blurAmount={0.05}
          saturation={104}
          aberrationIntensity={0.6}
          elasticity={0.04}
          cornerRadius={16}
          padding="0px"
          mode="standard"
          mouseContainer={cardRef}
          style={{ position: 'absolute', inset: 0 }}
        >
          <span className="block h-full w-full" />
        </LiquidGlass>
      </div>

      {/* Pointer-tracking spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top horizon glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F8F9FA]/30 to-transparent opacity-40 group-hover:via-[#FFB703]/70 group-hover:opacity-100 transition-all duration-300"
      />

      {/* Light-sweep sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F8F9FA]/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      {/* Corner brackets */}
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#FFB703]/0 transition-all duration-300 group-hover:border-[#FFB703]/80" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#FFB703]/0 transition-all duration-300 group-hover:border-[#FFB703]/80" />

      <div className="relative z-10 h-full" style={{ transform: 'translateZ(24px)' }}>{children}</div>
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.24;
    const y = (e.clientY - (top + height / 2)) * 0.24;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#F8F9FA] text-[#050A14] hover:bg-white hover:shadow-[0_0_24px_rgba(255,183,3,0.34)]'
      : 'bg-[#0D1B2A]/88 border border-slate-300/15 text-[#F8F9FA] hover:border-[#FFB703]/55 hover:bg-[#13263B]/95';

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.5 }}
      className={`inline-flex min-h-[48px] sm:min-h-0 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703] ${baseStyles} ${className}`}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block w-full sm:w-auto focus:outline-none">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block w-full sm:w-auto focus:outline-none">
      {content}
    </button>
  );
}
