import { BrainCircuit, Code2, Palette, Sparkles, Trophy } from 'lucide-react';
import { portfolioData, InterestItem } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

const iconMap: Record<InterestItem['iconName'], typeof BrainCircuit> = {
  BrainCircuit,
  Code2,
  Sparkles,
  Trophy,
  Palette,
};

export function Interests() {
  return (
    <section id="interests" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Interests"
          title="What drives my curiosity."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {portfolioData.interests.map((interest, index) => {
            const Icon = iconMap[interest.iconName];
            const direction = index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'up';
            return (
              <Reveal key={interest.title} direction={direction} delay={index * 0.07}>
                <TechCard className="h-full p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFB703] group-hover:border-[#FFB703]/45">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#B0C4DE]/70">
                          {interest.subtitle}
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#F8F9FA] transition-colors group-hover:text-[#FFB703]">
                          {interest.title}
                        </h3>
                      </div>
                    </div>

                    <span className="font-display text-xs text-[#B0C4DE]/35 group-hover:text-[#FFB703]/70 transition-colors">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[#B0C4DE] leading-relaxed">
                    {interest.description}
                  </p>
                </TechCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
