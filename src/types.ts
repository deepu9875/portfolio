export interface Project {
  id: string;
  title: string;
  category: 'ai' | 'web';
  categoryLabel: string;
  description: string;
  techStack: string[];
  features: string[];
  github?: string;
  liveDemo?: string;
  image?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  field?: string;
  period: string;
  score: string;
  scoreType: 'CGPA' | 'Marks';
}

export interface Skill {
  name: string;
  category: 'programming' | 'ai_ds' | 'web_dev' | 'concepts' | 'soft_skills';
  level: number; // 0 to 100 for animating progress bars
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  year?: string;
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  iconType: 'trophy' | 'award' | 'star' | 'rocket' | 'heart' | 'zap';
}
