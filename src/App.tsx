import { useEffect } from 'react';
import Lenis from 'lenis';
import { CinematicIntro } from './components/CinematicIntro';
import { HighTechHUD } from './components/HighTechHUD';
import { MobileDock } from './components/MobileDock';
import { NightSkyBackground } from './components/NightSkyBackground';
import { ScrollWarp } from './components/ScrollWarp';
import { Constellation } from './components/Constellation';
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
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    let rafRunning = false;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    const startRaf = () => {
      if (rafRunning || document.hidden) return;
      rafRunning = true;
      rafId = requestAnimationFrame(raf);
    };
    const stopRaf = () => { cancelAnimationFrame(rafId); rafRunning = false; };
    const onVisibility = () => (document.hidden ? stopRaf() : startRaf());
    document.addEventListener('visibilitychange', onVisibility);
    startRaf();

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
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050A14] text-[#B0C4DE] overflow-x-hidden">
      <CinematicIntro />
      <NightSkyBackground />
      <Constellation />
      <ScrollWarp />
      <HighTechHUD />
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
