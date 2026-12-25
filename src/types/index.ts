export type ThemeMode = 'gotham-night' | 'iron-man' | 'spider-verse' | 'gotham-day' | 'batcomputer';

export interface Project {
  id: string;
  caseFileNumber: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  isHighlight?: boolean;
  description: string;
  fullDescription: string;
  problemStatement?: string;
  proposedSolution?: string;
  technologies: string[];
  features: string[];
  architectureDetails?: string;
  myContribution?: string;
  githubUrl?: string;
  liveUrl?: string;
  badgeText?: string;
  iconName?: string;
  screenshotUrl?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  tagline: string;
  skills: { name: string; level?: string; description?: string; highlight?: boolean }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  scoreLabel: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  duration?: string;
  date?: string;
  skillsCovered: string[];
  category: string;
  verified: boolean;
  driveLink?: string;
  imageUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string[];
  technologies: string[];
  type: 'internship' | 'hackathon' | 'achievement' | 'milestone';
  badge: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'myself' | 'beach' | 'trips' | 'friends';
  categoryLabel: string;
  location: string;
  caption: string;
  imageUrl: string;
  featured?: boolean;
}

export interface ProfileData {
  name: string;
  heroHeadline: string;
  title: string;
  tagline: string;
  objective: string;
  aboutText: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  leetcode: string;
  linkedin: string;
  resumeDriveUrl: string;
  certificatesDriveUrl: string;
  cgpa: string;
  leetcodeSolvedCount: string;
  targetRoles: string[];
}
