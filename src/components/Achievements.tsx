import { motion } from 'framer-motion';
import { Award, Medal, Palette, PenTool } from 'lucide-react';
import { portfolioData, AchievementItem } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

function getAchievementIcon(id: AchievementItem['id']) {
  switch (id) {
    case 'badminton':
      return Medal;
    case 'byjus-essay':
      return Award;
    case 'arts-winner':
      return Palette;
    case 'hindi-handwriting':
    default:
      return PenTool;
  }
}

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Achievements"
          title="Recognition in sport, writing, and arts."
          description="Milestones across competitive badminton, academic essay writing, and creative expression."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portfolioData.achievements.map((item, index) => {
            const Icon = getAchievementIcon(item.id);
            return (
              <Reveal key={item.id} delay={index * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel group h-full rounded-2xl p-6 sm:p-7 transition-colors duration-300 hover:border-violet-400/35"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-violet-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                      {item.highlight}
                    </span>
                  </div>

                  <p className="mt-5 text-xs uppercase tracking-[0.16em] text-gray-500">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#f4f3ef]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
