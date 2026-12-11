import type { IconType } from "react-icons/lib";

// ========== Navigation ==========
export interface NavLink {
  label: string;
  href: string;
}

// ========== Projects ==========
export interface Project {
  id: number;
  title: string;
  description: string;
  image?: string;
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
  category: 'devops' | 'ai-ml' | 'fullstack' | 'frontend' | 'backend';
}

// ========== Experience ==========
export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  employmentType?: string;
  highlights: string[];
  techStack?: string[];
}

// ========== Skills ==========

export interface Skill {
  name: string;
  icon: IconType;
}

export interface SkillCategory {
  title: string;
  icon: IconType;
  skills: Skill[];
  color: string;
}

// ========== Education ==========
export interface Education {
  id: number;
  institution: string;
  degree: string;
  specialization: string;
  duration: string;
  grade?: string;
  description: string;
}

// ========== Certificates ==========
export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
  documentUrl?: string;
  documentFileName?: string;
  image?: string;
  category: "Cloud & DevOps" | "Frontend Development" | "Backend Development" | "Programming" | "Innovation" | "Web Development" | "Course";
}

// ========== Social Links ==========
export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  username: string;
}
