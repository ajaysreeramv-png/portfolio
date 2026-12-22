import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { SITE_CONFIG, buildGmailComposeLink } from '../data/profile';
import { Magnetic } from './MagneticButton';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#040509]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-tight text-white">
            {SITE_CONFIG.fullName}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            © {year} {SITE_CONFIG.fullName} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-400 transition hover:border-[#0A66C2]/55 hover:bg-[#0A66C2]/15 hover:text-[#60A5FA]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-400 transition hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={buildGmailComposeLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email Ajay Sreeram V."
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-slate-400 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-violet-300"
          >
            <Mail className="h-4 w-4" />
          </a>

          <div className="mx-1 h-5 w-[1px] bg-white/10" aria-hidden="true" />

          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300 transition hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
};
