import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function CinematicIntro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShow(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.9 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050A14] px-6"
        >
          {/* Glowing mini lunar orb */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-5 h-10 w-10 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFFFFF_0%,#DCE8F5_55%,#6D839E_100%)] shadow-[0_0_28px_rgba(248,249,250,0.45)]"
          />

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.45em' }}
            animate={{ opacity: 1, letterSpacing: '0.28em' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-sm sm:text-base font-semibold uppercase text-[#F8F9FA]"
          >
            MANAV KALE
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 h-px w-36 origin-center bg-gradient-to-r from-transparent via-[#FFB703] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
