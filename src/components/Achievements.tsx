import { Award, Medal, Palette, PenTool } from 'lucide-react';
import { portfolioData, AchievementItem } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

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
    <section id="achievements" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Achievements"
          title="Recognition in sport, writing, and arts."
          description="Milestones across competitive badminton, academic essay writing, and creative expression."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {portfolioData.achievements.map((item, index) => {
            const Icon = getAchievementIcon(item.id);
            const direction = index % 2 === 0 ? 'left' : 'right';
            return (
              <Reveal key={item.id} direction={direction} delay={index * 0.08}>
                <TechCard className="h-full p-5 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:text-[#FFB703] group-hover:border-[#FFB703]/45">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-xs text-[#B0C4DE]/45">
                        0{index + 1}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB703]/35 bg-[#FFB703]/10 px-3 py-1 text-xs font-medium text-[#FFB703]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] group-hover:animate-ping" />
                        {item.highlight}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-xs uppercase tracking-[0.16em] text-[#B0C4DE]/70">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F8F9FA] transition-colors group-hover:text-[#FFB703]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#B0C4DE] leading-relaxed">
                    {item.description}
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
