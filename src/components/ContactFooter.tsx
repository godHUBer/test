import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { portfolioData, SocialLink } from '../data/portfolio';
import { Reveal, SectionHeader, TechCard } from './MotionPrimitives';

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
  const { scrollYProgress } = useScroll();
  const portalRotate = useTransform(scrollYProgress, [0.82, 1], [0, 170]);
  const portalOpacity = useTransform(scrollYProgress, [0.82, 0.95, 1], [0.25, 0.8, 1]);
  return (
    <>
      <section id="contact" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6">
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
              const direction = index % 2 === 0 ? 'left' : 'right';
              return (
                <Reveal key={link.label} direction={direction} delay={index * 0.07}>
                  <TechCard className="h-full">
                    <a
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="flex min-h-[120px] sm:min-h-0 h-full flex-col justify-between p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703]"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/15 bg-[#050A14]/60 text-[#B0C4DE] transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFB703] group-hover:border-[#FFB703]/45">
                          <Icon className="h-5 w-5" />
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#B0C4DE]/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FFB703]" />
                      </div>

                      <div className="mt-6">
                        <p className="font-display text-base font-semibold text-[#F8F9FA] transition-colors group-hover:text-[#FFB703]">
                          {link.label}
                        </p>
                        <p className="mt-1 text-xs text-[#B0C4DE] truncate">
                          {link.handlePlaceholder}
                        </p>
                      </div>
                    </a>
                  </TechCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-slate-300/15 bg-[#050A14]/90 pt-8 pb-24 md:pb-8 px-4 sm:px-6">
        {/* Footer portal: horizon ring that spins up as you reach the page end */}
        <motion.div aria-hidden="true" style={{ rotate: portalRotate, opacity: portalOpacity }} className="portal-orbit pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2">
          <div className="portal-ring"><span /><span /><span /></div>
        </motion.div>
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left text-xs text-[#B0C4DE]/80">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFB703]" />
            <span>
              © {new Date().getFullYear()} {portfolioData.identity.name}. All rights reserved.
            </span>
          </p>
          <p>{portfolioData.identity.availabilityNote}</p>
        </div>
      </footer>
    </>
  );
}
