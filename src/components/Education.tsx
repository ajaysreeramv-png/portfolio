import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Building2, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export const Education: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic"
          accentWord="Foundation."
          description="Grounded in computer science fundamentals and hands-on software engineering."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Base timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
          />
          {/* Animated glowing progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-blue-400 via-indigo-400 to-violet-500 shadow-[0_0_16px_rgba(96,165,250,0.65)] sm:left-[15px]"
          />

          <div className="space-y-8">
            {SITE_CONFIG.education.map((edu, idx) => (
              <motion.article
                key={`${edu.institution}-${idx}`}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Glowing node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-blue-400/60 bg-[#05060A] shadow-[0_0_18px_rgba(59,130,246,0.6)] sm:-left-[41px] sm:h-6 sm:w-6"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
                </span>

                <div className="glass-panel glass-panel-hover shimmer-border relative rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/20 to-violet-500/15 text-blue-300">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-blue-300 sm:text-[15px]">
                          {edu.degree}
                        </p>
                      </div>
                    </div>

                    {edu.period && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-xs text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-blue-400" />
                        {edu.period}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-violet-400" />
                      {edu.department}
                    </span>
                    {edu.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-sky-400" />
                        {edu.location}
                      </span>
                    )}
                  </div>

                  {edu.details && edu.details.length > 0 && (
                    <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                      {edu.details.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
