import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function Education() {
  const [activeId, setActiveId] = useState<string>(portfolioData.education[0].id);

  return (
    <section id="education" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Education"
          title="Academic & technical foundation."
          description="A progression from CBSE schooling and open secondary education to vocational computing and specialized Artificial Intelligence studies."
        />

        <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-6">
          {portfolioData.education.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <Reveal key={item.id} delay={index * 0.08}>
                <motion.div
                  onClick={() => setActiveId(item.id)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className={`relative cursor-pointer rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                    isActive
                      ? 'glass-panel border-blue-400/35 shadow-[0_0_40px_rgba(59,130,246,0.08)]'
                      : 'border border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] sm:-left-[47px] top-8 flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                      isActive
                        ? 'border-blue-400 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]'
                        : 'border-white/25 bg-[#07080d]'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <GraduationCap className="h-4 w-4 text-blue-400" />
                        <span className="text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
                          {item.status}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#f4f3ef]">
                        {item.program}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-gray-300">
                        {item.institution} ·{' '}
                        <span className="text-gray-400">{item.boardOrDetails}</span>
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-400">
                      {item.timeframePlaceholder}
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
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
