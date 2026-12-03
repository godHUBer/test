import { ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work."
          description="A dedicated space for upcoming Artificial Intelligence and software engineering builds."
        />

        {projects.length === 0 ? (
          <Reveal>
            <div className="glass-panel rounded-2xl p-10 sm:p-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-blue-400 mb-5">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#f4f3ef]">
                Projects coming soon
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-gray-400 leading-relaxed">
                Real projects will be showcased here as they are completed. Add entries to{' '}
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-blue-300">
                  portfolioData.projects
                </code>{' '}
                in{' '}
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs text-blue-300">
                  src/data/portfolio.ts
                </code>{' '}
                to populate this section automatically.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08}>
                <div className="glass-panel h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <FolderGit2 className="h-5 w-5 text-blue-400" />
                      <div className="flex items-center gap-3">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-gray-400 hover:text-white inline-flex items-center gap-1"
                          >
                            Code <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                          >
                            Live <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#f4f3ef]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
