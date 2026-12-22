import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/profile';
import { SectionHeader } from './SectionHeader';

/**
 * Renders verified experience entries from src/data/profile.ts in an animated timeline.
 * Hidden automatically if the list is empty.
 */
export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 55%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (SITE_CONFIG.experience.length === 0) return null;

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional"
          accentWord="Journey."
          description="Internships and leadership roles verified from my LinkedIn profile."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Base timeline line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
          />
          {/* Animated scroll-linked glowing spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-violet-400 via-indigo-400 to-blue-500 shadow-[0_0_16px_rgba(139,92,246,0.65)] sm:left-[15px]"
          />

          <div className="space-y-6">
            {SITE_CONFIG.experience.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Glowing node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border bg-[#05060A] sm:-left-[41px] sm:h-6 sm:w-6 ${
                    exp.isCurrent
                      ? 'border-emerald-400/70 shadow-[0_0_18px_rgba(52,211,153,0.6)]'
                      : 'border-violet-400/60 shadow-[0_0_18px_rgba(139,92,246,0.55)]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      exp.isCurrent ? 'animate-pulse bg-emerald-400' : 'bg-violet-400'
                    }`}
                  />
                </span>

                <div className="glass-panel glass-panel-hover relative rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-500/20 to-violet-500/15 text-blue-300">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                            {exp.role}
                          </h3>
                          {exp.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-blue-300">
                          {exp.organization}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-violet-400" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {exp.location && (
                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-400 sm:text-sm">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {exp.location}
                    </p>
                  )}

                  {exp.description && (
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {exp.description}
                    </p>
                  )}

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                          <span>{item}</span>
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
