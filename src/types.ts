export interface MenuItem {
  id: string;
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 for visual progress indicators
  iconName: string; // React Lucide icon mapping name
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  skillsUsed: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  highlights: string[];
  achievements?: string;
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badgeAccent: 'cyan' | 'purple' | 'rose';
  date?: string;
}

export interface AchievementItem {
  value: string; // for animated text/counter starting value
  suffix: string; // + or % or unit
  label: string;
  subText: string;
}
