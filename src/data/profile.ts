export interface EducationItem {
  institution: string;
  degree: string;
  department: string;
  period?: string;
  location?: string;
  details?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization?: string;
  date?: string;
  description?: string;
  credentialUrl?: string;
  category?: 'Achievement' | 'Certification' | 'Hackathon' | 'Award';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  isCurrent?: boolean;
  description?: string;
  highlights?: string[];
}

export const SITE_CONFIG = {
  fullName: 'Ajay Sreeram V.',
  shortName: 'Ajay Sreeram',
  initials: 'ASV',
  email: 'ajaysreeramv@gmail.com',
  mailSubject: 'Portfolio Contact',
  resumeUrl: '/Ajay-Sreeram-V-Resume.pdf',
  roleLabel: 'CSE Student · SRMIST · Chennai, India',
  headline: 'Software Developer.',
  heroIntro:
    'Computer Science and Engineering student at SRM Institute of Science and Technology (SRMIST). Passionate about full-stack web development, mobile app development, and AI/ML.',
  aboutSummary: [
    'I am Ajay Sreeram V., a Computer Science and Engineering (CSE) undergraduate at SRM Institute of Science and Technology (SRMIST), Chennai, India (2024 – 2028).',
    'My work spans full-stack web development, cross-platform mobile application development, and practical AI/ML exploration — with hands-on internship experience in software Development.',
    'I care about clean interfaces, reliable engineering fundamentals, and shipping projects that solve real user problems without unnecessary complexity.',
  ],
  interests: [
    {
      title: 'Full-Stack Web Development',
      description: 'Building fast, responsive interfaces with javascript , react , CSS , java and serverless APIs.',
    },
    {
      title: 'Mobile App Development',
      description: 'Designing structured cross-platform apps in Flutter and Dart with API intrgration.',
    },
    {
      title: 'AI / ML & API Integration',
      description: 'Building practical applications by integrating AI APIs and LLM-powered solutions into web and mobile apps.',
    },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/ajay-sreeram-a094a9363/',
    github: 'https://github.com/ajaysreeramv-png',
  },
  education: [
    {
      institution: 'SRM Institute of Science and Technology (SRMIST)',
      degree: 'Bachelor of Technology — BTech, Computer Engineering',
      department: 'Department of Computer Science and Engineering (CSE)',
      period: '2024 – 2028',
      location: 'Chennai, Tamil Nadu, India',
      details: [
        'Actively building full-stack web applications, Flutter mobile apps, and AI/ML projects.',
        'Publishing original source code and experiments on GitHub.',
      ],
    },
  ] as EducationItem[],

  /**
   * Verified Certifications from LinkedIn profile PDF export.
   */
  achievements: [
    {
      id: 'aws-solutions-arch-sim',
      title: 'AWS - Solutions Architecture Job Simulation',
      organization: 'AWS',
      category: 'Certification',
    },
    {
      id: 'genai-analytics-sim',
      title: 'Tata - GenAI Powered Data Analytics Job Simulation',
      organization: 'Tata',
      category: 'Certification',
    },
    {
      id: 'java-beginners',
      title: 'Fundamentals of operating Systems',
      organization: 'Udemy',
      category: 'Certification',
    },
    {
      id: 'certificate-of-excellence',
      title: 'Certificate of excellence',
      category: 'Certification',
       organization: 'Unstop',
    },
    {
      id: 'data-science-cert',
      title: 'Data science',
      category: 'Certification',
      organization: 'Opporative',
    },
    {
      id: 'java',
      title: 'Full Stack with Java',
      category: 'Certification',
      organization: 'Besant Technologies',
    },
  ] as AchievementItem[],

  /**
   * Verified Experience from LinkedIn profile PDF export.
   */
  experience: [
    {
      id: 'smarther-mobile-intern',
      role: 'Mobile App Development Intern',
      organization: 'Smarther Technologies',
      period: 'December 2026 – Present',
      location: 'Chennai, Tamil Nadu, India',
      isCurrent: true,
    },
    {
      id: 'campuscrew-ambassador',
      role: 'Ambassador',
      organization: 'CampusCrew',
      period: 'December 2026 – Present',
      location: 'India',
      isCurrent: true,
    },
    {
      id: 'opportive-data-science-intern',
      role: 'Data Science Intern',
      organization: 'Opportive',
      period: 'May 2025 – July 2025 (3 months)',
      location: 'Chennai, Tamil Nadu, India',
      isCurrent: false,
    },
  ] as ExperienceItem[],
  leadershipAchievements: [
    {
      id: 'threx-hackathon',
      title: 'Top 20 Finish',
      organization: 'THREX Hackathon at SRMSIT',
      description: 'Demonstrated strong competitive technical execution.',
      category: 'Hackathon',
    },
    {
      id: 'defy-hackathon',
      title: 'Solution Design & Team Coordination',
      organization: 'Defy Hackathon at VIT',
      description:
        'Directed solution design and cross-functional team coordination for a national-level competition.',
      category: 'Hackathon',
    },
    {
      id: 'hackathon-2k26',
      title: 'Team Lead',
      organization: "Hackathon 2K26 at St. Joseph's",
      description: 'Received a Certificate of Appreciation.',
      category: 'Hackathon',
    },
    {
      id: 'logic-play-co-lead',
      title: 'Co-Lead, Logic Play Technical Club',
      description: 'Mentored 60+ students; organized technical workshops and coding events.',
      category: 'Achievement',
    },
    {
      id: 'tcc-head',
      title: 'Head, TCC Technical Club',
      description: 'Mentored 15+ students; organized technical events.',
      category: 'Achievement',
    },
  ] as AchievementItem[],
} as const;

export function buildGmailComposeLink(
  subject: string = SITE_CONFIG.mailSubject,
  body?: string,
): string {
  const params = new URLSearchParams();
  params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE_CONFIG.email}&${params
    .toString()
    .replace(/\+/g, '%20')}`;
}
