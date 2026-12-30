export type ProjectPreviewKind =
  | 'resumeiq'
  | 'routemind'
  | 'scalein'
  | 'neobank'
  | 'placeholder'
  | 'deepfake'
  | 'cineverse';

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
 * Exactly FOUR project slots in a balanced 2x2 grid.
 * Update a slot here when a project is ready to be featured.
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
    id: 'deepfake-detector',
    title: 'Deepfake Detector',
    category: 'Web App · AI Detection',
    summary:
      'An AI-powered platform designed to analyze digital images and identify potentially AI-generated or manipulated content, providing confidence scores to help verify image authenticity.',
    highlights: [
      'AI-powered deepfake image analysis',
      'Confidence score for authenticity detection',
      'Responsive interface with a modern user experience',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    repoUrl: 'https://github.com/ajaysreeramv-png/deepfake',
    liveUrl: 'https://deepfake-nine-iota.vercel.app',
    preview: 'deepfake',
    accent: 'violet',
    statusLabel: 'Live · Original Repo',
    updatedLabel: '2026',
  },
  {
    id: 'cineverse',
    title: 'CineVerse — Movie Discovery Platform',
    category: 'Web App · Entertainment',
    summary:
      'A movie discovery experience powered by the TMDB API. Explore movies, search titles, view detailed movie information, and organize favorites and watchlists.',
    highlights: [
      'TMDB API integration for movie discovery and details',
      'Search, favorites, and personal watchlist features',
      'Animated, responsive interface built with React',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'TMDB API', 'React Router', 'TanStack Query'],
    repoUrl: 'https://github.com/ajaysreeramv-png/cineverse',
    liveUrl: 'https://cineverse-ruby-seven.vercel.app',
    preview: 'cineverse',
    accent: 'indigo',
    statusLabel: 'Live · Original Repo',
    updatedLabel: '2026',
  },
];
