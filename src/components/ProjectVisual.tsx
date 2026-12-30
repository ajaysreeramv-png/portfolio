import React from 'react';
import { Code2, Compass, FileCheck2, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import type { ProjectPreviewKind } from '../data/projects';

interface ProjectVisualProps {
  kind: ProjectPreviewKind;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ kind }) => {
  if (kind === 'resumeiq') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1124] via-[#0B1633] to-[#111530] p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-500/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-indigo-500/20 blur-2xl" />

        {/* Stylized ATS Dashboard Preview */}
        <div className="relative w-full max-w-[330px] rounded-xl border border-white/[0.1] bg-[#060B18]/85 p-4 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
            <div className="flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 text-blue-400" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-300">
                ResumeIQ · ATS Analyzer
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
              PDF.js
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="url(#resumeRing)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="74 100"
                />
                <defs>
                  <linearGradient id="resumeRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-display text-[11px] font-bold text-white">ATS</span>
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Skills Match</span>
                <span className="font-mono text-blue-300">Rubric</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-blue-500 to-sky-400" />
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[9px] text-blue-300">Matched</span>
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] text-amber-300">Partial</span>
                <span className="rounded bg-violet-500/15 px-1.5 py-0.5 text-[9px] text-violet-300">Gaps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'routemind') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#120D24] via-[#0F1028] to-[#0B162C] p-5">
        <div className="pointer-events-none absolute left-8 top-4 h-36 w-36 rounded-full bg-violet-500/25 blur-2xl" />
        <div className="pointer-events-none absolute bottom-4 right-8 h-32 w-32 rounded-full bg-sky-500/20 blur-2xl" />

        {/* Stylized Mobile Travel Cards Preview */}
        <div className="relative flex w-full max-w-[330px] items-center justify-center gap-3 transition-transform duration-500 group-hover:-translate-y-1">
          <div className="w-[155px] rounded-2xl border border-white/[0.12] bg-[#0B0F1F]/90 p-3.5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-violet-300">
                Flutter
              </span>
            </div>
            <p className="mt-3 font-display text-sm font-semibold text-white">RouteMind</p>
            <p className="mt-0.5 text-[10px] text-slate-400">AI Journey Composer</p>
            <div className="mt-3 flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1.5 text-[9px] text-slate-300">
              <Sparkles className="h-3 w-3 text-sky-400" />
              <span>Riverpod · GoRouter</span>
            </div>
          </div>

          <div className="flex w-[142px] flex-col gap-2">
            {['Mahabalipuram', 'Pondicherry', 'Kodaikanal'].map((place, idx) => (
              <div
                key={place}
                className={`flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B0F1F]/80 px-2.5 py-2 backdrop-blur-md transition-transform duration-500 ${
                  idx === 1 ? 'translate-x-1.5 border-violet-400/25' : ''
                }`}
              >
                <MapPin className="h-3 w-3 shrink-0 text-violet-400" />
                <span className="truncate text-[10px] font-medium text-slate-200">{place}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'scalein') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071124] via-[#0B1732] to-[#081226] p-5">
        <div className="pointer-events-none absolute -left-8 -top-8 h-36 w-36 rounded-full bg-sky-500/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 -right-8 h-36 w-36 rounded-full bg-blue-600/25 blur-2xl" />

        {/* Stylized Landing Page Preview */}
        <div className="relative w-full max-w-[330px] rounded-xl border border-white/[0.1] bg-[#0B1326]/90 p-4 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-sky-300">
              ScaleIn Growth
            </span>
          </div>

          <div className="mt-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-blue-300">
              LinkedIn Authority Partner
            </p>
            <p className="mt-1 font-display text-sm font-semibold leading-snug text-white">
              From Invisible to Influential
            </p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {['Hero', 'Audit', 'FAQ'].map((block, i) => (
              <div
                key={block}
                className="flex flex-col items-center rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-2"
              >
                {i === 1 ? (
                  <TrendingUp className="mb-1 h-3.5 w-3.5 text-sky-400" />
                ) : (
                  <span className="mb-1.5 h-1.5 w-6 rounded-full bg-blue-400/50" />
                )}
                <span className="font-mono text-[9px] text-slate-300">{block}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
if (kind === 'deepfake') {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#080C17]">
      <img
        src="/images/deepfake-preview.png"
        alt="Deepfake Detector Preview"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

  if (kind === 'cineverse') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#080C17]">
        <img
          src="/images/cineverse-preview.svg"
          alt="CineVerse movie discovery website preview"
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  if (kind === 'placeholder') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#080C17] via-[#0B1020] to-[#0D0B1D] p-5">
        {/* Subtle blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-violet-500/15 blur-2xl" />
        <div className="relative flex flex-col items-center gap-3 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-violet-400/40 bg-violet-500/[0.08] text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.18)] transition-transform duration-500 group-hover:scale-105">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-slate-300">
            Coming Soon
          </span>
        </div>
      </div>
    );
  }

  // NeoBank or clean minimal repository visual
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0E1E] via-[#0F132A] to-[#0B1120] p-5">
      <div className="pointer-events-none absolute right-6 top-6 h-32 w-32 rounded-full bg-indigo-500/20 blur-2xl" />
      <div className="pointer-events-none absolute bottom-6 left-6 h-28 w-28 rounded-full bg-blue-500/15 blur-2xl" />

      <div className="relative w-full max-w-[320px] rounded-xl border border-white/[0.09] bg-[#070A14]/85 p-4 font-mono shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
          <div className="flex items-center gap-2 text-indigo-300">
            <Code2 className="h-3.5 w-3.5" />
            <span className="text-[10px]">NeoBank / index.html</span>
          </div>
          <span className="rounded bg-indigo-500/15 px-1.5 py-0.5 text-[9px] text-indigo-300">
            HTML
          </span>
        </div>

        <div className="mt-3.5 space-y-1.5 text-[10px] leading-relaxed text-slate-400">
          <p>
            <span className="text-indigo-400">&lt;!DOCTYPE</span>{' '}
            <span className="text-sky-300">html</span>
            <span className="text-indigo-400">&gt;</span>
          </p>
          <p className="pl-2">
            <span className="text-violet-400">&lt;section</span>{' '}
            <span className="text-slate-300">id=</span>
            <span className="text-emerald-300">&quot;neobank&quot;</span>
            <span className="text-violet-400">&gt;</span>
          </p>
          <p className="pl-4 text-slate-500">/* Public GitHub repository */</p>
          <p className="pl-2">
            <span className="text-violet-400">&lt;/section&gt;</span>
          </p>
        </div>
      </div>
    </div>
  );
};
