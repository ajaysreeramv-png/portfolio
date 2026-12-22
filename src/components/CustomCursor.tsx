import React, { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorOpacity = useMotionValue(0);
  const ringOpacity = useMotionValue(0);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      cursorOpacity.set(1);
      ringOpacity.set(1);
    };

    const isInteractive = (target: EventTarget | null): boolean =>
      target instanceof Element &&
      Boolean(target.closest('a, button, input, textarea, [data-cursor="hover"]'));
    const over = (e: PointerEvent) => {
      if (isInteractive(e.target) !== isInteractive(e.relatedTarget)) {
        setHovering(isInteractive(e.target));
      }
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => {
      cursorOpacity.set(0);
      ringOpacity.set(0);
      setClicking(false);
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('pointerover', over);
    window.addEventListener('blur', leave);
    document.addEventListener('mouseleave', leave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('blur', leave);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorOpacity, cursorX, cursorY, ringOpacity]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)] md:block"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: cursorOpacity,
          scale: clicking ? 0.6 : hovering ? 0.5 : 1,
        }}
        transformTemplate={(_, generatedTransform) => `translate(-50%, -50%) ${generatedTransform}`}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border md:block"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: ringOpacity,
          borderColor: hovering ? 'rgba(139, 92, 246, 0.75)' : 'rgba(148, 163, 184, 0.45)',
          backgroundColor: hovering ? 'rgba(59, 130, 246, 0.08)' : 'transparent',
        }}
        animate={{
          width: hovering ? 46 : clicking ? 22 : 32,
          height: hovering ? 46 : clicking ? 22 : 32,
        }}
        transformTemplate={(_, generatedTransform) => `translate(-50%, -50%) ${generatedTransform}`}
        transition={{ type: 'spring', stiffness: 500, damping: 36, mass: 0.35 }}
      />
    </>
  );
};
