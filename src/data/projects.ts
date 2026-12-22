export type ProjectPreviewKind = 'resumeiq' | 'routemind' | 'scalein' | 'neobank' | 'placeholder';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  preview: ProjectPreviewKind;
  accent: 'blue' | 'violet' | 'sky' | 'indigo';
  statusLabel: string;
  updatedLabel?: string;
  isPlaceholder?: boolean;
}

/**
 * Exactly FOUR project slots in a balanced 2x2 grid:
 * two live featured builds + two Coming Soon slots ready for future projects.
 * Update any slot in this single file to populate future projects.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'resumeiq',
    title: 'ResumeIQ — AI ATS Resume Analyzer',
    category: 'Web App · AI Tooling',
    summary:
      'Compares a PDF resume against a job description to generate an ATS-style score (0–100), skill match breakdown, keyword gaps, section-by-section ratings, and prioritized recommendations.',
    highlights: [
      'Client-side PDF text extraction via PDF.js without uploading files',
      'Server-side Vercel API handler querying OpenRouter securely',
    ],
    technologies: ['React 18', 'Vite', 'Tailwind CSS', 'JavaScript', 'PDF.js', 'Vercel Serverless', 'OpenRouter API'],
    repoUrl: 'https://github.com/ajaysreeramv-png/ai-ats-resume',
    liveUrl: 'https://ai-ats-resume-ruby.vercel.app',
    preview: 'resumeiq',
    accent: 'blue',
    statusLabel: 'Live · Original Repo',
    updatedLabel: '2026',
  },
  {
    id: 'scalein-growth',
    title: 'ScaleIn Growth',
    category: 'Web Design · Landing Page',
    summary:
      'Dark-themed responsive landing page built for a LinkedIn growth and personal branding partner, showcasing hero positioning, audit CTA, growth highlights, client testimonials, and FAQ sections.',
    highlights: [
      'Layered dark glassmorphic aesthetic with ambient glow accents',
      'Typography pairing of Space Grotesk, Hanken Grotesk, and JetBrains Mono',
    ],
    technologies: ['HTML5', 'CSS3', 'Google Fonts', 'Responsive Design', 'Vercel'],
    repoUrl: 'https://github.com/ajaysreeramv-png/Linkdin-grow',
    liveUrl: 'https://linkdin-grow.vercel.app',
    preview: 'scalein',
    accent: 'sky',
    statusLabel: 'Live · Original Repo',
    updatedLabel: '2026',
  },
  {
    id: 'coming-soon-1',
    title: 'Coming Soon',
    category: 'Upcoming Project',
    summary:
      'A new project slot reserved for upcoming work. Stay tuned — details, source code, and live links will be added here once released.',
    highlights: [],
    technologies: [],
    preview: 'placeholder',
    accent: 'violet',
    statusLabel: 'In Progress',
    isPlaceholder: true,
  },
  {
    id: 'coming-soon-2',
    title: 'Coming Soon',
    category: 'Future Release',
    summary:
      'Reserved space for a future software build. More projects are currently being planned and engineered.',
    highlights: [],
    technologies: [],
    preview: 'placeholder',
    accent: 'indigo',
    statusLabel: 'Coming Soon',
    isPlaceholder: true,
  },
];
