import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, Smartphone } from 'lucide-react';
import profilePhoto from '../assets/images/ajay-profile.jpg';
import { SITE_CONFIG } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const INTEREST_ICONS = [Code2, Smartphone, Cpu];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Thoughtful engineering,"
          accentWord="clean interfaces."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Secondary framed visual treatment */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-sm lg:mx-0">
              {/* Decorative corner brackets */}
              <span className="pointer-events-none absolute -left-2.5 -top-2.5 h-6 w-6 rounded-tl-md border-l-2 border-t-2 border-blue-400/60" />
              <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-6 w-6 rounded-br-md border-b-2 border-r-2 border-violet-400/60" />

              <div className="glass-panel relative overflow-hidden rounded-2xl p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#090D16]">
                  <img
                    src={profilePhoto}
                    alt="Ajay Sreeram V. — Computer Science and Engineering student"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05060A]/90 via-[#05060A]/35 to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#070B14]/75 px-3.5 py-2.5 backdrop-blur-md">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                      <GraduationCap className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        {SITE_CONFIG.fullName}
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        CSE · SRM Institute of Science and Technology
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio + Genuine Technical Focus */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-[15.5px] leading-[1.78] text-slate-300 sm:text-base"
            >
              {SITE_CONFIG.aboutSummary.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Technical Focus Pillars */}
            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {SITE_CONFIG.interests.map((item, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="glass-panel glass-panel-hover group rounded-xl p-4"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-blue-300 transition-colors group-hover:border-violet-400/35 group-hover:bg-violet-500/15 group-hover:text-violet-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
