export interface SocialLink {
  label: string;
  url: string;
  icon: "github" | "linkedin" | "email";
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  problem?: string;
  solution?: string;
  stack: string[];
  features?: string[];
  github?: string;
  demo?: string;
  /** Screenshot path under /public, e.g. "/images/projects/rag-system.png". */
  image?: string;
  featured: boolean;
  accent: "violet" | "cyan" | "amber";
}

export interface ExperienceEntry {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  campus?: string;
  status: string;
}

export interface Certification {
  name: string;
  organization: string;
  date?: string;
  credentialUrl?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}
