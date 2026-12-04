import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work."
          description="A dedicated space for upcoming Artificial Intelligence and software engineering builds."
        />

        {projects.length === 0 ? (
          <Reveal direction="scale">
           <div className="deck-stage relative">
            <span className="deck-ghost deck-ghost-l" aria-hidden="true" />
            <span className="deck-ghost deck-ghost-r" aria-hidden="true" />
            <TechCard className="relative p-8 sm:p-14 text-center">
              {/* Animated celestial radar / orbital beacon */}
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [0.9, 1.35], opacity: [0.5, 0] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-[#FFB703]/50"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
                  className="absolute inset-1 rounded-full border border-dashed border-[#B0C4DE]/35"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFB703]" />
                </motion.div>

                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-300/20 bg-[#050A14]/70 text-[#FFB703] transition-transform duration-300 group-hover:scale-110">
                  <Layers className="h-6 w-6" />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFB703]/30 bg-[#FFB703]/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#FFB703] mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703] animate-pulse" />
                <span>In Development</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F9FA]">
                Projects coming soon
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#B0C4DE] leading-relaxed">
                Real projects will be showcased here as they are completed. Add entries to{' '}
                <code className="rounded bg-[#050A14]/70 px-1.5 py-0.5 text-xs text-[#FFB703]">
                  portfolioData.projects
                </code>{' '}
                in{' '}
                <code className="rounded bg-[#050A14]/70 px-1.5 py-0.5 text-xs text-[#FFB703]">
                  src/data/portfolio.ts
                </code>{' '}
                to populate this section automatically.
              </p>
            </TechCard>
           </div>
          </Reveal>
        ) : (
          <div className="project-deck grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Reveal
                key={project.id}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 0.08}
              >
                <div className="deck-card" style={{ '--deck-rot': `${(index % 2 === 0 ? -1 : 1) * 1.6}deg` } as CSSProperties}>
                <TechCard className="h-full p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <FolderGit2 className="h-5 w-5 text-[#FFB703]" />
                      <div className="flex items-center gap-3">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-[#B0C4DE] hover:text-[#F8F9FA] inline-flex items-center gap-1"
                          >
                            Code <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-[#FFB703] hover:text-[#F8F9FA] inline-flex items-center gap-1"
                          >
                            Live <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F8F9FA]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#B0C4DE] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-300/15 bg-[#050A14]/50 px-3 py-1 text-xs text-[#B0C4DE]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TechCard>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
