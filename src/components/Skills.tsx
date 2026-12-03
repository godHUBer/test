import { motion } from 'framer-motion';
import { Code2, Database, FileCode2, Terminal } from 'lucide-react';
import { portfolioData, SkillItem } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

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
  return (
    <section id="skills" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages & core technologies."
          description="Foundational programming languages, markup, and database querying used across academic and personal learning."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.skills.map((skill, index) => {
            const Icon = getSkillIcon(skill.category);
            return (
              <Reveal key={skill.name} delay={index * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel group relative h-full rounded-2xl p-6 transition-colors duration-300 hover:border-blue-400/35"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-gray-500">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#f4f3ef]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                    {skill.focus}
                  </p>

                  {/* Subtle indicator bar */}
                  <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
                    <Terminal className="h-3.5 w-3.5 text-blue-400/70" />
                    <span>Core familiarity</span>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
