export interface SocialLink {
  name: string;
  url: string;
  icon: "linkedin" | "github" | "leetcode" | "mail" | "twitter";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  category: string;
  icon: "code" | "database" | "chart" | "cloud" | "layers";
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  features: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  featured: boolean;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  duration: string;
  score: string;
  scoreLabel: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface PortfolioData {
  name: string;
  initials: string;
  role: string;
  headline: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  resumeUrl: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  about: {
    summary: string;
    paragraphs: string[];
    stats: Stat[];
  };
  skills: SkillCategory[];
  projects: Project[];
  certificates: Certificate[];
  education: EducationItem[];
  experience: ExperienceItem[];
  siteUrl: string;
  seoKeywords: string[];
}
