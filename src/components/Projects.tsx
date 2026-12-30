import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SITE_CONFIG } from '../data/profile';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeader } from './SectionHeader';
import { GitHubIcon } from './SocialIcons';

const ACCENT_RING: Record<ProjectItem['accent'], string> = {
  blue: 'group-hover:border-blue-400/40',
  violet: 'group-hover:border-violet-400/40',
  sky: 'group-hover:border-sky-400/40',
  indigo: 'group-hover:border-indigo-400/40',
};

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({ project, index }) => {
  const cardRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  if (project.isPlaceholder) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.62, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-white/[0.14] bg-[#080C18]/50 backdrop-blur-md transition-all duration-300 hover:border-violet-400/40 hover:bg-[#0B1020]/65">
          <div className="relative h-52 w-full overflow-hidden border-b border-dashed border-white/[0.1] sm:h-56">
            <ProjectVisual kind="placeholder" />
            <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-[#05060A]/75 px-3 py-1 font-mono text-[10px] font-medium text-violet-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
              {project.statusLabel}
            </div>
            <span className="absolute right-3.5 top-3.5 font-mono text-[11px] font-semibold text-white/30">
              0{index + 1}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center p-6 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300/80">
              {project.category}
            </span>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-200">
              {project.title}
            </h3>
            <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
              {project.summary}
            </p>
          </div>
        </article>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.62, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        data-cursor="hover"
        className={`glass-panel group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-[0_30px_80px_-24px_rgba(37,99,235,0.28)] ${ACCENT_RING[project.accent]}`}
      >
        {/* Visual Preview Area */}
        <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.07] sm:h-56">
          <ProjectVisual kind={project.preview} />

          {/* Status Pill */}
          <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#05060A]/75 px-3 py-1 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.liveUrl ? 'bg-emerald-400' : 'bg-blue-400'
              }`}
            />
            {project.statusLabel}
          </div>

          <span className="absolute right-3.5 top-3.5 font-mono text-[11px] font-semibold text-white/40">
            0{index + 1}
          </span>
        </div>

        {/* Content Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-blue-300">
              {project.category}
            </span>
            {project.updatedLabel && (
              <span className="font-mono text-[11px] text-slate-500">{project.updatedLabel}</span>
            )}
          </div>

          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-blue-200">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{project.summary}</p>

          {/* Verified key highlights */}
          {project.highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5">
              {project.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2 text-xs text-slate-300">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Tech badges */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action footer */}
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-100 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.09]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.title}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_24px_-8px_rgba(59,130,246,0.6)] transition-all duration-200 hover:brightness-110"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Selected Projects"
            title="Featured work &"
            accentWord="upcoming builds."
            description="Live deployed applications alongside reserved slots for future projects."
          />

          <motion.a
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            href={`${SITE_CONFIG.social.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-blue-400/40 hover:text-white sm:self-auto"
          >
            <FolderGit2 className="h-4 w-4 text-blue-400" />
            <span>View All on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>
        </div>

        {/* Display every configured project card in a balanced responsive grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
