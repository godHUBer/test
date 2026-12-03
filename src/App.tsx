import { CustomCursor } from './components/CustomCursor';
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
  return (
    <div className="relative min-h-screen bg-[#07080d] text-[#f4f3ef] overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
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
