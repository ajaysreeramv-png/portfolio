import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/profile';
import { SectionHeader } from './SectionHeader';

/**
 * Renders verified certifications and achievements from src/data/profile.ts.
 * Hidden automatically if the list is empty.
 */
export const Achievements: React.FC = () => {
  if (SITE_CONFIG.achievements.length === 0) return null;

  return (
    <section id="certificates" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Certificates"
          title="Certifications &"
          accentWord="Credentials."
          description="Verified certifications and job simulations from my LinkedIn profile."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.achievements.map((item, idx) => {
            const Icon = item.category === 'Certification' ? BadgeCheck : Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-2xl p-6"
              >
                {/* Subtle corner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-blue-500/15 to-violet-500/20 text-violet-300 transition-colors group-hover:border-blue-400/40 group-hover:text-blue-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {item.category ?? 'Certification'}
                  </span>
                </div>

                <div className="relative z-10 mt-5 flex-1">
                  <h3 className="font-display text-base font-bold leading-snug text-white transition-colors group-hover:text-blue-200 sm:text-[17px]">
                    {item.title}
                  </h3>

                  {item.organization && (
                    <p className="mt-2 font-mono text-xs text-blue-300">{item.organization}</p>
                  )}

                  {item.date && (
                    <p className="mt-1 font-mono text-[11px] text-slate-500">{item.date}</p>
                  )}

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  )}
                </div>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
