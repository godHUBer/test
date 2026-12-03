import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, FileCode2, Terminal } from 'lucide-react';
import { portfolioData, SkillItem } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

type SkillFilter = 'All' | SkillItem['category'];
const FILTERS: SkillFilter[] = ['All', 'Language', 'Web & Markup', 'Database'];

function getSkillIcon(category: SkillItem['category']) {
  switch (category) {
    case 'Database':
      return Database;
    case 'Web & Markup':
      return FileCode2;
    case 'Language':
    default:
      return Code2;
  }
}

export function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('All');

  const visibleSkills =
    filter === 'All'
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9 sm:mb-12 md:mb-16">
          <div className="[&>div]:mb-0">
            <SectionHeader
              eyebrow="Technical Skills"
              title="Languages & core technologies."
              description="Foundational programming languages, markup, and database querying used across academic and personal learning."
            />
          </div>

          {/* Interactive category filter pills */}
          <Reveal direction="right">
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-300/15 bg-[#0D1B2A]/80 backdrop-blur-sm p-1.5">
              {FILTERS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`relative min-h-[40px] sm:min-h-0 rounded-xl px-3.5 py-2 sm:py-1.5 text-xs font-medium transition-colors ${
                      active ? 'text-[#050A14]' : 'text-[#B0C4DE] hover:text-[#F8F9FA]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skill-filter-pill"
                        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#FFB703]"
                      />
                    )}
                    {tab}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleSkills.map((skill, index) => {
            const Icon = getSkillIcon(skill.category);
            const direction = index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'up';
            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Reveal direction={direction} delay={index * 0.05} className="h-full">
                  <TechCard className="h-full p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:text-[#FFB703] group-hover:border-[#FFB703]/45">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-slate-300/10 bg-[#050A14]/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#B0C4DE]/80">
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-[#F8F9FA] transition-colors group-hover:text-[#FFB703]">
                      {skill.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#B0C4DE] leading-relaxed">
                      {skill.focus}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-300/10 flex items-center justify-between text-xs text-[#B0C4DE]/75">
                      <span className="inline-flex items-center gap-2">
                        <Terminal className="h-3.5 w-3.5 text-[#FFB703]/85" />
                        <span>Core familiarity</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703]/80 group-hover:animate-ping" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B0C4DE]/50" />
                      </span>
                    </div>
                  </TechCard>
                </Reveal>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
