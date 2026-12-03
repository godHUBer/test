import { User } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="About"
          title={portfolioData.about.headline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Photo Placeholder */}
          <Reveal className="lg:col-span-5">
            <div className="glass-panel relative aspect-[4/5] w-full overflow-hidden rounded-2xl p-6 flex flex-col items-center justify-center text-center group">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-violet-500/10 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-blue-400 mb-5">
                <User className="h-9 w-9" />
              </div>
              <p className="relative z-10 font-display text-sm font-medium text-gray-200">
                Manav Kale
              </p>
              <p className="relative z-10 mt-1.5 max-w-xs text-xs text-gray-400 leading-relaxed">
                {portfolioData.about.photoPlaceholderLabel}
              </p>
            </div>
          </Reveal>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 0.08}>
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-light">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.28}>
              <div className="pt-6 mt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="text-xs uppercase tracking-[0.18em] text-gray-500">
                    Current Focus
                  </span>
                  <p className="mt-1.5 font-display text-base font-medium text-[#f4f3ef]">
                    Diploma in Artificial Intelligence
                  </p>
                  <p className="text-sm text-gray-400">Raisoni</p>
                </div>
                <div>
                  <span className="text-xs uppercase tracking-[0.18em] text-gray-500">
                    Athletics & Discipline
                  </span>
                  <p className="mt-1.5 font-display text-base font-medium text-[#f4f3ef]">
                    Competitive Badminton
                  </p>
                  <p className="text-sm text-gray-400">Near state-level competition</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
