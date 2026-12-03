import { useEffect } from 'react';
import Lenis from 'lenis';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { HighTechHUD } from './components/HighTechHUD';
import { MobileDock } from './components/MobileDock';
import { NightSkyBackground } from './components/NightSkyBackground';
import { TouchParticleField } from './components/TouchParticleField';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Interests } from './components/Interests';
import { Projects } from './components/Projects';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth anchor link navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (targetEl instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { duration: 1.25 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050A14] text-[#B0C4DE] overflow-x-hidden">
      <CinematicIntro />
      <NightSkyBackground />
      <TouchParticleField />
      <HighTechHUD />
      <CustomCursor />
      <Navbar />
      <MobileDock />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Achievements />
        <Interests />
        <Projects />
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
