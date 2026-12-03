import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Palette, Sparkles, Trophy } from 'lucide-react';
import { portfolioData, InterestItem } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

const iconMap: Record<InterestItem['iconName'], typeof BrainCircuit> = {
  BrainCircuit,
  Code2,
  Sparkles,
  Trophy,
  Palette,
};

export function Interests() {
  return (
    <section id="interests" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Interests"
          title="What drives my curiosity."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.interests.map((interest, index) => {
            const Icon = iconMap[interest.iconName];
            return (
              <Reveal key={interest.title} delay={index * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel group h-full rounded-2xl p-6 transition-colors duration-300 hover:border-blue-400/35"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-400 group-hover:text-violet-400 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-gray-500">
                        {interest.subtitle}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#f4f3ef]">
                        {interest.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                    {interest.description}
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
