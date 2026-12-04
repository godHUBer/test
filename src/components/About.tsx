import { motion } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About"
          title={portfolioData.about.headline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* High-Tech Lunar Portrait Frame */}
          <Reveal direction="left" className="lg:col-span-5">
            <TechCard className="aspect-[4/3] sm:aspect-[4/5] max-w-sm mx-auto sm:max-w-none w-full p-6 flex flex-col items-center justify-center text-center">
              {/* Gentle animated vertical lunar scan beam */}
              <motion.div
                aria-hidden="true"
                animate={{ y: ['-100%', '220%'] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut', repeatDelay: 1.5 }}
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#FFB703]/10 to-transparent"
              />

              {/* Orbiting ring around avatar placeholder */}
              <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
                <span className="holo-ring" aria-hidden="true" />
                <span className="holo-ring holo-ring-rev" aria-hidden="true" />
                <span className="holo-scan" aria-hidden="true" />
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-dashed border-[#FFB703]/45"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFB703]" />
                </motion.div>

                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-slate-300/20 bg-[#050A14]/70 text-[#FFB703]">
                  <User className="h-9 w-9" />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/15 bg-[#050A14]/60 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#FFB703] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] animate-pulse" />
                <span>AI Student</span>
              </div>

              <p className="font-display text-lg font-semibold text-[#F8F9FA]">
                Manav Kale
              </p>
              <p className="mt-2 max-w-xs text-xs text-[#B0C4DE] leading-relaxed">
                {portfolioData.about.photoPlaceholderLabel}
              </p>
            </TechCard>
          </Reveal>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} direction="roll" delay={index * 0.1}>
                <p className="text-[15px] sm:text-lg text-[#B0C4DE] leading-relaxed font-light">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal direction="up" delay={0.3}>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TechCard className="p-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FFB703]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Current Focus</span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-[#F8F9FA]">
                    Diploma in Artificial Intelligence
                  </p>
                  <p className="mt-0.5 text-sm text-[#B0C4DE]">Raisoni</p>
                </TechCard>

                <TechCard className="p-5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FFB703]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703]" />
                    <span>Athletics & Discipline</span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-[#F8F9FA]">
                    Competitive Badminton
                  </p>
                  <p className="mt-0.5 text-sm text-[#B0C4DE]">Near state-level competition</p>
                </TechCard>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
