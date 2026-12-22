import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { LeadershipAchievements } from './components/LeadershipAchievements';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type NavItem } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { SITE_CONFIG } from './data/profile';

gsap.registerPlugin(ScrollTrigger);

export function App(): React.ReactElement {
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  );
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handlePreloaderDone = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Build navigation dynamically so hidden empty sections never leave dead links
  const navItems = useMemo<NavItem[]>(() => {
    const items: NavItem[] = [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'education', label: 'Education' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
    ];
    if (SITE_CONFIG.experience.length > 0) {
      items.push({ id: 'experience', label: 'Experience' });
    }
    if (SITE_CONFIG.leadershipAchievements.length > 0) {
      items.push({ id: 'achievements', label: 'Achievements' });
    }
    if (SITE_CONFIG.achievements.length > 0) {
      items.push({ id: 'certificates', label: 'Certifications' });
    }
    items.push({ id: 'contact', label: 'Contact' });
    return items;
  }, []);

  // GSAP scroll-linked top reading progress bar
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={theme}
        className="relative min-h-screen overflow-x-clip bg-[#05060A] text-slate-100"
      >
        {/* Scroll progress hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-blue-500 via-sky-400 to-violet-500"
        />

        <Preloader onComplete={handlePreloaderDone} />
        <CustomCursor />
        <AnimatedBackground />
        <Navbar
          items={navItems}
          theme={theme}
          onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        />

        <main>
          <Hero ready={ready} />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Experience />
          <LeadershipAchievements />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
