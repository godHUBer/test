import { useEffect, useState } from 'react';
import { Award, Code2, GraduationCap, Home, Mail, User } from 'lucide-react';

const dockItems = [
  { id: 'hero', href: '#hero', label: 'Home', icon: Home },
  { id: 'about', href: '#about', label: 'About', icon: User },
  { id: 'education', href: '#education', label: 'Education', icon: GraduationCap },
  { id: 'skills', href: '#skills', label: 'Skills', icon: Code2 },
  { id: 'achievements', href: '#achievements', label: 'Awards', icon: Award },
  { id: 'contact', href: '#contact', label: 'Contact', icon: Mail },
];

export function MobileDock() {
  const [activeId, setActiveId] = useState('hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = dockItems
      .map((item) => document.getElementById(item.id))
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

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }
  };

  return (
    <nav
      aria-label="Mobile quick navigation dock"
      className={`md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-1 rounded-full border border-slate-300/20 bg-[#0D1B2A]/95 px-2.5 py-1.5 shadow-[0_8px_32px_rgba(5,10,20,0.75)]">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              onClick={triggerHaptic}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
                active
                  ? 'bg-[#FFB703] text-[#050A14] shadow-[0_0_12px_rgba(255,183,3,0.5)]'
                  : 'text-[#B0C4DE] hover:text-[#F8F9FA]'
              }`}
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>
    </nav>
  );
}
