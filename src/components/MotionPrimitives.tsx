import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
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

  const hOffset = isSmallScreen ? 16 : 32;
  const vOffset = isSmallScreen ? 14 : yOffset;

  const hiddenTransform =
    direction === 'left'
      ? `translate3d(-${hOffset}px, 0, 0)`
      : direction === 'right'
        ? `translate3d(${hOffset}px, 0, 0)`
        : direction === 'scale'
          ? 'translate3d(0, 14px, 0) scale(0.96)'
          : `translate3d(0, ${vOffset}px, 0)`;

  return (
    <div
      ref={ref}
      onTransitionEnd={() => setSettled(true)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transitionProperty: 'transform, opacity',
        transitionDuration: isSmallScreen ? '520ms' : '680ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${Math.round((isSmallScreen ? delay * 0.45 : delay * 0.7) * 1000)}ms`,
        willChange: settled ? 'auto' : 'transform, opacity',
      }}
      className={className}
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
        <Reveal direction="left" delay={0.08}>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#FFB703]">
            {eyebrow}
          </span>
        </Reveal>
      </div>
      <Reveal direction="up" delay={0.12}>
        <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#F8F9FA]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal direction="up" delay={0.2}>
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
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const spot = spotlightRef.current;
    if (!spot) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(255, 183, 3, 0.12), rgba(176, 196, 222, 0.06) 45%, transparent 75%)`;
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6, scale: 1.012 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative overflow-hidden rounded-2xl bg-[#0D1B2A]/88 border border-slate-300/15 shadow-[0_8px_30px_rgba(3,7,15,0.45)] transition-colors duration-300 hover:border-[#FFB703]/55 active:border-[#FFB703]/55 ${className}`}
    >
      {/* Interactive pointer-tracking moonlight/amber spotlight (zero re-render) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Top lunar horizon glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F8F9FA]/30 to-transparent opacity-40 group-hover:via-[#FFB703]/70 group-hover:opacity-100 transition-all duration-300"
      />

      {/* Animated light-sweep sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F8F9FA]/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      {/* High-tech corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#FFB703]/0 transition-all duration-300 group-hover:border-[#FFB703]/80"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-[#FFB703]/0 transition-all duration-300 group-hover:border-[#FFB703]/80"
      />

      <div className="relative z-10 h-full">{children}</div>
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
