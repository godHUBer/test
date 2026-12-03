import { ArrowUpRight, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { portfolioData, SocialLink } from '../data/portfolio';
import { Reveal, SectionHeader } from './MotionPrimitives';

function getSocialIcon(platform: SocialLink['platform']) {
  switch (platform) {
    case 'email':
      return Mail;
    case 'github':
      return Github;
    case 'linkedin':
      return Linkedin;
    case 'other':
    default:
      return Globe;
  }
}

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="relative py-24 md:py-32 px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Contact"
            title={portfolioData.contact.heading}
            description={portfolioData.contact.subheading}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolioData.contact.links.map((link, index) => {
              const Icon = getSocialIcon(link.platform);
              const isExternal = link.href.startsWith('http');
              return (
                <Reveal key={link.label} delay={index * 0.06}>
                  <a
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-gray-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" />
                    </div>

                    <div className="mt-6">
                      <p className="font-display text-base font-semibold text-[#f4f3ef]">
                        {link.label}
                      </p>
                      <p className="mt-1 text-xs text-gray-400 truncate">
                        {link.handlePlaceholder}
                      </p>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8 px-6">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} {portfolioData.identity.name}. All rights reserved.
          </p>
          <p>{portfolioData.identity.availabilityNote}</p>
        </div>
      </footer>
    </>
  );
}
