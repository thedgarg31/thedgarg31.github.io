/**
 * Content types for the portfolio.
 *
 * Every piece of professional information on the site lives in `src/content/*.ts`
 * and is typed here. Components never hard-code facts — they read from these files.
 */

export type LinkKind = "github" | "linkedin" | "email" | "leetcode" | "website" | "demo" | "pr";

export interface ExternalLink {
  label: string;
  href: string;
  kind?: LinkKind;
}

export interface Metric {
  value: string;
  label: string;
  /** Optional one-line explanation shown under the metric. */
  note?: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export type ProjectCategory =
  | "AI/ML"
  | "Software Engineering"
  | "Backend"
  | "Robotics"
  | "Research"
  | "Web Development";

export interface CaseStudySection {
  heading: string;
  /** Short paragraphs. Keep each under ~60 words. */
  body?: string[];
  bullets?: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** One-line summary for cards. */
  tagline: string;
  categories: ProjectCategory[];
  stack: string[];
  /** Context label, e.g. "Internship · WINNIIO AB" or "Team hackathon project". */
  context: string;
  period?: string;
  featured?: boolean;
  /** Whether the work was solo or as part of a team. */
  team: "solo" | "team";
  /** What Daksh personally did — always distinguished from team work. */
  myContribution: string[];
  metrics?: Metric[];
  links: ExternalLink[];
  /** One line shown on team-project cards: what I personally did. */
  contributionSummary?: string;
  cover?: ImageAsset;
  gallery?: ImageAsset[];
  /** Ordered case-study sections: problem, architecture, implementation, testing, results, learnings. */
  sections: CaseStudySection[];
}

export interface Experience {
  id: string;
  role: string;
  organisation: string;
  organisationNote?: string;
  location: string;
  mode: "Remote" | "On-site" | "Hybrid";
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics?: Metric[];
  links?: ExternalLink[];
  /** Internal link to a deeper page (case study or research page). */
  detailHref?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: { name: string; note?: string }[];
}

export interface EducationEntry {
  institution: string;
  programme: string;
  period: string;
  status: string;
  details: string[];
  href?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  /** Omit when the issue date is not known — never guess one. */
  date?: string;
  description: string;
  /** Shown in the short list on the home page. */
  highlight?: boolean;
  /** Only set when a real verification URL exists. */
  verifyUrl?: string;
}

export interface OpenSourceContribution {
  repo: string;
  repoUrl: string;
  title: string;
  prUrl: string;
  status: "merged";
  summary: string;
}

export interface Achievement {
  title: string;
  detail: string;
  year: string;
}
