import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layout, Smartphone, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  smartphone: Smartphone,
  cpu: Cpu,
  wrench: Wrench,
};

const ACCENT_MAP: Record<
  SkillCategory['accent'],
  { iconBg: string; iconText: string; badgeBorder: string; glow: string }
> = {
  blue: {
    iconBg: 'bg-blue-500/15 border-blue-400/25',
    iconText: 'text-blue-300',
    badgeBorder: 'hover:border-blue-400/40 hover:bg-blue-500/[0.08]',
    glow: 'rgba(59, 130, 246, 0.16)',
  },
  sky: {
    iconBg: 'bg-sky-500/15 border-sky-400/25',
    iconText: 'text-sky-300',
    badgeBorder: 'hover:border-sky-400/40 hover:bg-sky-500/[0.08]',
    glow: 'rgba(56, 189, 248, 0.15)',
  },
  violet: {
    iconBg: 'bg-violet-500/15 border-violet-400/25',
    iconText: 'text-violet-300',
    badgeBorder: 'hover:border-violet-400/40 hover:bg-violet-500/[0.08]',
    glow: 'rgba(139, 92, 246, 0.16)',
  },
  indigo: {
    iconBg: 'bg-indigo-500/15 border-indigo-400/25',
    iconText: 'text-indigo-300',
    badgeBorder: 'hover:border-indigo-400/40 hover:bg-indigo-500/[0.08]',
    glow: 'rgba(99, 102, 241, 0.16)',
  },
  cyan: {
    iconBg: 'bg-cyan-500/15 border-cyan-400/25',
    iconText: 'text-cyan-300',
    badgeBorder: 'hover:border-cyan-400/40 hover:bg-cyan-500/[0.08]',
    glow: 'rgba(34, 211, 238, 0.14)',
  },
};

const SkillCard: React.FC<{ category: SkillCategory; index: number }> = ({ category, index }) => {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const Icon = ICON_MAP[category.icon];
  const accent = ACCENT_MAP[category.accent];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.58, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6 ${
        index === 0 ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      {/* Interactive mouse-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${accent.glow}, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBg} ${accent.iconText}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">{category.title}</h3>
              <p className="mt-0.5 text-xs text-slate-400">{category.subtitle}</p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            0{index + 1}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {category.items.map((skill) => (
            <div
              key={skill.name}
              className={`group/chip flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 transition-all duration-200 ${accent.badgeBorder}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500 transition-colors group-hover/chip:bg-blue-400" />
              <span className="text-sm font-medium text-slate-100">{skill.name}</span>
              {skill.note && (
                <span className="hidden text-[11px] text-slate-500 sm:inline">· {skill.note}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools I build"
          accentWord="with daily."
          description="Curated strictly from technologies verified across my original public GitHub repositories."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
