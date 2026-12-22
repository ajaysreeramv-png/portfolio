import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const orbY1 = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const orbY2 = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const count = isMobile ? 22 : 46;

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.35,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.38 + 0.12,
      hue: Math.random() > 0.45 ? '96, 165, 250' : '167, 139, 250',
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05060A]">
      {/* Architectural grid with radial fade */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-70"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 25%, #000 10%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 25%, #000 10%, transparent 80%)',
        }}
      />

      {/* Ambient moving orbs */}
      <motion.div
        style={{ y: orbY1 }}
        animate={{ x: [0, 42, -18, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 -top-28 h-[34rem] w-[34rem] rounded-full bg-blue-600/[0.14] blur-[130px]"
      />
      <motion.div
        style={{ y: orbY2 }}
        animate={{ x: [0, -36, 20, 0], scale: [1, 0.94, 1.06, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-1/4 h-[30rem] w-[30rem] rounded-full bg-violet-600/[0.13] blur-[135px]"
      />
      <motion.div
        animate={{ x: [0, 28, -28, 0], y: [0, -24, 18, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-8rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-indigo-600/[0.09] blur-[140px]"
      />

      {/* Floating ambient particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />

      {/* Subtle vignette + grain */}
      <div className="noise-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgba(5,6,10,0.68)_100%)]" />
    </div>
  );
};
