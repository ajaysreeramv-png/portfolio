import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { SITE_CONFIG } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export const LeadershipAchievements: React.FC = () => {
  if (SITE_CONFIG.leadershipAchievements.length === 0) return null;

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Achievements"
          title="Competition &"
          accentWord="Leadership."
          description="Hackathon results and technical club leadership."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.leadershipAchievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-panel-hover group relative flex flex-col overflow-hidden rounded-2xl p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-blue-500/15 to-violet-500/20 text-violet-300 transition-colors group-hover:border-blue-400/40 group-hover:text-blue-300">
                <Award className="h-5 w-5" />
              </span>

              <div className="mt-5 flex-1">
                <h3 className="font-display text-base font-bold leading-snug text-white transition-colors group-hover:text-blue-200 sm:text-[17px]">
                  {item.title}
                </h3>
                {item.organization && (
                  <p className="mt-2 font-mono text-xs text-blue-300">{item.organization}</p>
                )}
                {item.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
