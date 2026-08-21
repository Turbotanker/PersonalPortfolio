import fs from "fs";
import path from "path";

const contentRoot = path.join(process.cwd(), "content");

export type Project = {
  slug: string;
  title: string;
  summary: string;
  tech: string[];
  links: { label: string; href: string }[];
  bullets: string[];
};

export type Experience = {
  organization: string;
  role: string;
  location?: string;
  start: string;
  end?: string | null;
  bullets: string[];
};

export type Education = {
  institution: string;
  degree: string;
  location?: string;
  start: string;
  end?: string | null;
  highlights: string[];
};

export type InterestGalleryImage = {
  src: string;
  alt: string;
};

export type Interest = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  highlights: string[];
  links?: { label: string; href: string }[];
  gallery?: InterestGalleryImage[];
};

export type InterestsContent = {
  intro: string;
  items: Interest[];
};

export type SiteConfig = {
  displayName: string;
  tagline: string;
  contactLinks: { label: string; href: string }[];
};

export type Certification = {
  name: string;
  issuer?: string;
  status: "earned" | "in-progress";
  period?: string;
  note?: string;
};

export type SecurityResearchFocus = {
  title: string;
  period: string;
  bullets: string[];
};

export type SecurityResearchLink = {
  label: string;
  description: string;
  href: string;
};

export type SecurityResearchContent = {
  intro: string;
  certifications: Certification[];
  focus: SecurityResearchFocus;
  toolkit: string[];
  relatedWork: SecurityResearchLink[];
};

function readJson<T>(filename: string): T {
  const full = path.join(contentRoot, filename);
  const raw = fs.readFileSync(full, "utf8");
  return JSON.parse(raw) as T;
}

export function getProjects(): Project[] {
  return readJson<Project[]>("projects.json");
}

export function getExperience(): Experience[] {
  return readJson<Experience[]>("experience.json");
}

export function getEducation(): Education[] {
  return readJson<Education[]>("education.json");
}

export function getInterests(): InterestsContent {
  return readJson<InterestsContent>("interests.json");
}

export function getSiteConfig(): SiteConfig {
  return readJson<SiteConfig>("site.json");
}

export function getSecurityResearch(): SecurityResearchContent {
  return readJson<SecurityResearchContent>("security-research.json");
}

export function getProfileMarkdown(limitChars = 32_000): string {
  const full = path.join(contentRoot, "PROFILE.md");
  const text = fs.readFileSync(full, "utf8");
  return text.length > limitChars ? text.slice(0, limitChars) : text;
}
