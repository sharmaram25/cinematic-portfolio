/** Type definitions for `portfolio.ts`. You normally don't need to edit this. */

export type Link = { label: string; href: string };

export type ProjectVisual = "ai" | "saas" | "mobile" | "data" | "code";

export interface Project {
  title: string;
  category: string;
  year: string;
  description: string;
  tags?: string[];
  image?: string | null;
  visual?: ProjectVisual;
  links?: { live?: string | null; source?: string | null };
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  skills?: string[];
}

export interface PortfolioConfig {
  site: {
    name: string;
    title: string;
    description: string;
    url: string;
    ogImage?: string | null;
    locale?: string;
  };
  theme: {
    accent: string;
    accentSecondary: string;
    background: string;
  };
  motion: {
    respectReducedMotion: boolean;
  };
  nav: Link[];
  hero: {
    firstName: string;
    lastName: string;
    roles: string[];
    image: string | null;
    imageAlt: string;
    tag: string | null;
  };
  about: {
    eyebrow: string;
    lines: string[];
    signature?: string | null;
  };
  skills: {
    eyebrow: string;
    heading: string;
    categories: { title: string; items: string[] }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    items: Project[];
  };
  experience: {
    eyebrow: string;
    heading?: string;
    items: ExperienceItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    blurb: string;
    email: string;
    socials: { label: string; handle: string; href: string }[];
  };
  footer: {
    note: string;
  };
}
