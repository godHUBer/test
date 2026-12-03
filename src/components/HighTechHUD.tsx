import { motion, useScroll, useSpring } from 'framer-motion';

export function HighTechHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top high-tech scroll progress laser */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#B0C4DE] via-[#FFB703] to-[#F8F9FA] shadow-[0_0_10px_rgba(255,183,3,0.6)]"
      />
    </>
  );
}
