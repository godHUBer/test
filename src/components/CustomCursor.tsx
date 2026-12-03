import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsPointerDevice(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsPointerDevice(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);

    if (mediaQuery.matches) {
      window.addEventListener('mousemove', move, { passive: true });
      document.addEventListener('mouseleave', leave);
    }

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);

  if (!isPointerDevice || shouldReduceMotion || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-400/40 bg-blue-500/10 backdrop-blur-[1px]"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.4 }}
    />
  );
}
