import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText, Mail } from 'lucide-react';
import profilePhoto from '../assets/images/ajay-profile.jpg';
import { SITE_CONFIG, buildGmailComposeLink } from '../data/profile';
import { Magnetic } from './MagneticButton';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface HeroProps {
  ready: boolean;
}

const ORBIT_PARTICLES = [
  { angle: 18, radius: 52, size: 4, color: 'bg-blue-400', duration: 3.8, delay: 0 },
  { angle: 112, radius: 55, size: 3.5, color: 'bg-violet-400', duration: 4.4, delay: 0.6 },
  { angle: 204, radius: 53, size: 3, color: 'bg-sky-300', duration: 3.5, delay: 1.1 },
  { angle: 278, radius: 56, size: 4.5, color: 'bg-indigo-400', duration: 4.9, delay: 0.3 },
  { angle: 332, radius: 51, size: 3, color: 'bg-blue-300', duration: 3.2, delay: 1.4 },
];

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const photoShiftX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const photoShiftY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const badgeShiftX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const badgeShiftY = useTransform(springY, [-0.5, 0.5], [10, -10]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = portraitWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const nameWords = ['Ajay', 'Sreeram', 'V.'];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            {/* Intro Label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs tracking-wide text-slate-300">
                {SITE_CONFIG.roleLabel}
              </span>
            </motion.div>

            {/* Staggered Name Reveal */}
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]">
              {nameWords.map((word, index) => (
                <span key={word} className="mr-3 inline-block overflow-hidden align-top sm:mr-4">
                  <motion.span
                    className={`inline-block ${index === 1 ? 'text-gradient' : 'text-white'}`}
                    initial={{ y: '108%', opacity: 0 }}
                    animate={ready ? { y: '0%', opacity: 1 } : {}}
                    transition={{
                      duration: 0.72,
                      delay: 0.14 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Headline Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-xl font-medium tracking-tight text-slate-200 sm:text-2xl lg:text-[1.7rem]"
            >
              {SITE_CONFIG.headline}
            </motion.p>

            {/* Authentic Intro */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[17px]"
            >
              {SITE_CONFIG.heroIntro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.64, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(59,130,246,0.55)] transition-all duration-300 hover:shadow-[0_18px_50px_-8px_rgba(139,92,246,0.6)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">View My Projects</span>
                  <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open and view Ajay Sreeram V.'s resume PDF"
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-blue-400/45 hover:bg-white/[0.08]"
                >
                  <FileText className="h-4 w-4 text-blue-400 transition-transform duration-300 group-hover:scale-110" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex items-center gap-3"
            >
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                Connect
              </span>

              <Magnetic strength={0.35}>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ajay Sreeram V. on LinkedIn"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0A66C2]/60 hover:bg-[#0A66C2]/15 hover:text-[#60A5FA] hover:shadow-[0_10px_25px_-8px_rgba(10,102,194,0.55)]"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </a>
              </Magnetic>

              <Magnetic strength={0.35}>
                <a
                  href={SITE_CONFIG.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ajay Sreeram V. on GitHub"
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.1] hover:text-white hover:shadow-[0_10px_25px_-8px_rgba(255,255,255,0.2)]"
                >
                  <GitHubIcon className="h-[19px] w-[19px]" />
                </a>
              </Magnetic>

              <Magnetic strength={0.35}>
                <a
                  href={buildGmailComposeLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send an email to Ajay Sreeram V."
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/55 hover:bg-violet-500/15 hover:text-violet-300 hover:shadow-[0_10px_25px_-8px_rgba(139,92,246,0.5)]"
                >
                  <Mail className="h-[18px] w-[18px]" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Right Profile Photograph Column */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <motion.div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={ready ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ perspective: 1000 }}
              className="group relative flex h-[320px] w-[320px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:h-[420px] lg:w-[420px]"
            >
              {/* Soft radial backdrop bloom */}
              <div
                aria-hidden="true"
                className="animate-pulse-glow pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-600/30 via-indigo-500/20 to-violet-600/30 blur-3xl"
              />

              {/* Floating container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative flex h-full w-full items-center justify-center"
              >
                {/* Ring 1: Outer faint dashed orbital ring */}
                <div
                  aria-hidden="true"
                  className="animate-spin-slower pointer-events-none absolute inset-0 rounded-full border border-dashed border-blue-400/25"
                />

                {/* Ring 2: Counter-rotating sweeping gradient arc */}
                <div
                  aria-hidden="true"
                  className="hero-arc-ring animate-spin-reverse pointer-events-none absolute inset-4 rounded-full opacity-85"
                />

                {/* Ring 3: Subtle inner hairline ring with ticks */}
                <svg
                  aria-hidden="true"
                  className="animate-spin-slow pointer-events-none absolute inset-7 h-[calc(100%-3.5rem)] w-[calc(100%-3.5rem)] opacity-45"
                  viewBox="0 0 200 200"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="98"
                    fill="none"
                    stroke="url(#heroTickGrad)"
                    strokeWidth="0.9"
                    strokeDasharray="2 10"
                  />
                  <defs>
                    <linearGradient id="heroTickGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="50%" stopColor="#A78BFA" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Ambient orbiting particles around photo */}
                {ORBIT_PARTICLES.map((p, idx) => {
                  const rad = (p.angle * Math.PI) / 180;
                  const left = 50 + Math.cos(rad) * (p.radius - 7);
                  const top = 50 + Math.sin(rad) * (p.radius - 7);
                  return (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      style={{
                        left: `${left}%`,
                        top: `${top}%`,
                        width: p.size,
                        height: p.size,
                      }}
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [0.85, 1.35, 0.85],
                        y: [0, -6, 0],
                      }}
                      transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${p.color} shadow-[0_0_12px_rgba(96,165,250,0.9)]`}
                    />
                  );
                })}

                {/* Glowing Animated Outer Border + Photo */}
                <div className="relative h-[74%] w-[74%] rounded-full p-[3px] shadow-[0_24px_80px_-16px_rgba(59,130,246,0.45)] transition-transform duration-500 ease-out group-hover:scale-[1.025]">
                  {/* Spinning conic luminous border */}
                  <div
                    aria-hidden="true"
                    className="hero-ring-conic animate-spin-slow absolute inset-0 rounded-full opacity-90"
                  />
                  {/* Soft border glow */}
                  <div
                    aria-hidden="true"
                    className="hero-ring-conic animate-spin-slow absolute -inset-1 rounded-full opacity-30 blur-md transition-opacity duration-500 group-hover:opacity-55"
                  />

                  {/* Dark frame gap + actual untouched photograph */}
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#090D16] p-1.5">
                    <motion.div
                      style={{ x: photoShiftX, y: photoShiftY }}
                      className="h-full w-full overflow-hidden rounded-full"
                    >
                      <img
                        src={profilePhoto}
                        alt="Portrait photograph of Ajay Sreeram V."
                        loading="eager"
                        className="h-full w-full scale-[1.04] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.09]"
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Minimal subtle glass chip (verified role) */}
                <motion.div
                  style={{ x: badgeShiftX, y: badgeShiftY }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="pointer-events-none absolute -right-1 top-[16%] hidden items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0B1020]/80 px-4 py-2.5 shadow-xl backdrop-blur-md sm:flex"
                >
                  <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.9)]" />
                  <p className="text-xs font-semibold tracking-wide text-white">
                    Software Developer
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.05, duration: 0.6 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-slate-300 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] group-hover:border-blue-400/40"
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
};
