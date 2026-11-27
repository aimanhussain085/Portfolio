export type ProjectCategory = 'Branding' | 'Web Dev' | 'IT';

export type ThemeMode = 'light' | 'dark';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  imageUrl: string;
  tags: string[];
  description: string;
  liveLink: string;
  featured?: boolean;
}

export interface ProfileData {
  name: string;
  kicker: string;
  headline: string;
  subheadline: string;
  aboutHeading: string;
  aboutBio: string;
  aboutSecondaryBio: string;
  location: string;
  email: string;
  availability: string;
  githubUrl: string;
  linkedinUrl: string;
  behanceUrl: string;
  heroImageUrl: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface ServicePillar {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}
