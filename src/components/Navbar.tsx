import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Interests', href: '#interests', id: 'interests' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D1B2A]/80 backdrop-blur-sm border-b border-slate-300/15 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          className="group flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-[#F8F9FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703] rounded"
        >
          <span className="h-2 w-2 rounded-full bg-[#FFB703] transition-transform duration-300 group-hover:scale-125" />
          <span>
            MK<span className="text-[#FFB703]">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-sm transition-colors rounded-full focus:outline-none focus-visible:text-[#F8F9FA] ${
                  isActive ? 'text-[#F8F9FA]' : 'text-[#B0C4DE] hover:text-[#FFB703]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#FFB703]/40 bg-[#FFB703]/10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300/15 bg-[#0D1B2A]/80 backdrop-blur-sm text-[#F8F9FA] active:scale-95 hover:border-[#FFB703]/45 transition-transform"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile Navigation"
            className="md:hidden overflow-hidden border-b border-slate-300/15 bg-[#0D1B2A]/95 backdrop-blur-sm"
          >
            <div className="flex flex-col px-4 py-4 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center px-4 rounded-xl text-base transition-colors ${
                    activeId === link.id
                      ? 'bg-[#FFB703]/15 text-[#FFB703] border border-[#FFB703]/30'
                      : 'text-[#B0C4DE] hover:text-[#FFB703] active:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
