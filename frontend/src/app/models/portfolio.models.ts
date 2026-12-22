export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  accentColor: string;
}

export interface Profile {
  name: string;
  shortName: string;
  headline: string;
  subtitle: string;
  bio: string;
  location: string;
  statusEmoji: string;
  avatarUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  socials: SocialLink[];
  highlights: ExperienceItem[];
}

export interface IslandCoord {
  x: number;
  z: number;
  color: string;
  roofColor: string;
  style: string;
}

export interface Project {
  slug: string;
  islandNumber: number;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  location: string;
  year: number;
  role: string;
  category: string;
  primaryLanguage: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string | null;
  coverImage: string;
  badgeColor: string;
  monogram: string;
  highlights: string[];
  island: IslandCoord;
}

export interface SkillItem {
  name: string;
  category: string;
  level: string;
  color: string;
  icon: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  color: string;
  skills: SkillItem[];
}

export interface SkillsPayload {
  plaques: ExperienceItem[];
  categories: SkillCategory[];
}

export interface HobbyStop {
  id: string;
  title: string;
  badge: string;
  description: string;
  color: string;
  x: number;
  z: number;
}

export interface TechSpec {
  name: string;
  role: string;
  category: string;
  detail: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  id: string;
  message: string;
  timestamp: string;
}

export type WorldMode = 'works' | 'skills' | 'hobbies';
export type QualityTier = 'high' | 'medium' | 'low';
