import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

export function Education() {
  const [activeId, setActiveId] = useState<string>(portfolioData.education[0].id);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });
  const cometTop = useTransform(scrollYProgress, [0, 1], ['1%', '97%']);
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="education" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Education"
          title="Academic & technical foundation."
          description="A progression from CBSE schooling and open secondary education to vocational computing and specialized Artificial Intelligence studies."
        />

        <div ref={timelineRef} className="relative pl-7 sm:pl-10 space-y-5 sm:space-y-6">
          {/* Static dim track */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-slate-300/15"
          />

          {/* Scroll-driven animated timeline laser */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-0 top-2 bottom-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#FFB703] via-[#B0C4DE] to-[#FFB703]/40 shadow-[0_0_12px_rgba(255,183,3,0.6)]"
          />

          {/* Travelling comet head riding the timeline as you scroll */}
          <motion.span aria-hidden="true" style={{ top: cometTop }} className="absolute -left-[7px] z-10 h-3.5 w-3.5 rounded-full bg-[#FFE27A] shadow-[0_0_16px_4px_rgba(255,183,3,0.65)]" />

          {portfolioData.education.map((item, index) => {
            const isActive = activeId === item.id;
            const isCurrent = item.status === 'Current';
            return (
              <Reveal key={item.id} direction="right" delay={index * 0.08}>
                <div className="edu-swing relative" onClick={() => setActiveId(item.id)}>
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[35px] sm:-left-[47px] top-7 sm:top-8 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'border-[#FFB703] bg-[#FFB703] scale-110 shadow-[0_0_14px_rgba(255,183,3,0.85)]'
                        : 'border-slate-300/40 bg-[#050A14]'
                    }`}
                  >
                    {isCurrent && (
                      <span className="absolute inset-0 rounded-full bg-[#FFB703]/60 animate-ping" />
                    )}
                  </span>

                  <TechCard
                    className={`cursor-pointer p-5 sm:p-7 ${
                      isActive ? 'border-[#FFB703]/50' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <GraduationCap className="h-4 w-4 text-[#FFB703]" />
                          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#FFB703]">
                            {item.status}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#F8F9FA]">
                          {item.program}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base text-[#F8F9FA]/90">
                          {item.institution} ·{' '}
                          <span className="text-[#B0C4DE]">{item.boardOrDetails}</span>
                        </p>
                      </div>

                      <span className="rounded-full border border-slate-300/15 bg-[#050A14]/60 px-3 py-1 text-xs text-[#B0C4DE]">
                        {item.timeframePlaceholder}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-[#B0C4DE] leading-relaxed">
                      {item.description}
                    </p>
                  </TechCard>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
