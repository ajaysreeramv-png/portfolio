export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'violet' | 'sky' | 'indigo' | 'cyan';
  icon: 'code' | 'layout' | 'smartphone' | 'cpu' | 'wrench';
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Languages for software, web, and database development',
    accent: 'blue',
    icon: 'code',
    items: [
      { name: 'Java' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'Dart' },
      { name: 'Python' },
    ],
  },
  {
    id: 'frameworks-libraries',
    title: 'Frameworks & Libraries',
    subtitle: 'Frameworks and libraries for web and mobile applications',
    accent: 'sky',
    icon: 'layout',
    items: [{ name: 'Spring Boot' }, { name: 'Flutter' }, { name: 'React.js' }],
  },
  {
    id: 'apis-backend',
    title: 'APIs & Backend',
    subtitle: 'API development, data exchange, and AI integration',
    accent: 'indigo',
    icon: 'cpu',
    items: [
      { name: 'REST APIs' },
      { name: 'JSON' },
      { name: 'Google Gemini API integration' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    subtitle: 'Tools for development, testing, collaboration, and deployment',
    accent: 'cyan',
    icon: 'wrench',
    items: [
      { name: 'VS Code' },
      { name: 'IntelliJ IDEA' },
      { name: 'Postman' },
      { name: 'GitHub' },
      { name: 'Vercel' },
      { name: 'Render' },
    ],
  },
];
