import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/profile';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setShow(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setShow(false);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-6%', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060A]"
          aria-label="Loading portfolio"
        >
          {/* Ambient center glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-blue-600/20 via-indigo-500/15 to-violet-600/20 blur-3xl" />

          <div className="relative flex flex-col items-center">
            {/* Animated monogram ring */}
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#preloaderGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                />
                <defs>
                  <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
              </svg>

              <motion.span
                initial={{ opacity: 0, scale: 0.85, letterSpacing: '0.35em' }}
                animate={{ opacity: 1, scale: 1, letterSpacing: '0.12em' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-2xl font-bold text-slate-100"
              >
                {SITE_CONFIG.initials}
              </motion.span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="mt-5 font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400"
            >
              {SITE_CONFIG.fullName}
            </motion.p>

            {/* Minimal progress hairline */}
            <div className="mt-5 h-[1.5px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-blue-500 via-sky-400 to-violet-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
