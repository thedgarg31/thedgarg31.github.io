import type { ExternalLink } from "./types";

/**
 * Site-wide identity and links.
 * Update `url` if the site moves to a custom domain — canonical URLs, the sitemap
 * and Open Graph tags are all derived from it.
 */
export const site = {
  url: "https://thedgarg31.github.io",
  name: "Daksh Garg",
  title: "Daksh Garg | Software Engineer, AI & Robotics",
  role: "Software Engineering · Applied AI · Robotics",
  description:
    "Daksh Garg is a Computer Science (Data Science) student at Amity University and IIT Madras building reliable software, LLM agent pipelines and vision-guided robotic systems.",
  headline: "I build intelligent systems that work outside the demo.",
  intro:
    "Computer Science and Data Science student with hands-on experience in **backend engineering**, **LLM agent workflows**, **computer vision** and **robotic manipulation** — from a **164-test FastAPI service** to a **vision-guided 7-DOF arm**.",
  location: "New Delhi, India",
  email: "dgav3105@gmail.com",
  resume: "/resume/Daksh_Garg_Resume.pdf",
  /** One-line positioning used in the footer and contact page. */
  tagline: "Software engineering, applied AI and robotics — built carefully, tested properly.",
  photo: {
    src: "/images/eiu/daksh-eiu-presenting.jpg",
    alt: "Daksh Garg presenting at Eastern International University",
    width: 1000,
    height: 1250,
  },
} as const;

export const socials: ExternalLink[] = [
  { label: "GitHub", href: "https://github.com/thedgarg31", kind: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/daksh-garg-a81a54287/", kind: "linkedin" },
  { label: "LeetCode", href: "https://leetcode.com/u/thedgarg31/", kind: "leetcode" },
  { label: "Email", href: "mailto:dgav3105@gmail.com", kind: "email" },
];

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/research/", label: "Research" },
  { href: "/skills/", label: "Skills" },
  { href: "/certifications/", label: "Certifications" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

/** Headline numbers on the home page. Each must be defensible in an interview. */
export const highlights = [
  { value: "21 → 164", label: "pytest tests", note: "Suite I grew at WINNIIO; 63/63 integration tests passing" },
  { value: "2nd / 32", label: "intern ranking", note: "WINNIIO AB cohort, 9.5/10 review score" },
  { value: "7-DOF", label: "real robot arm (hardware work)", note: "Kassow KR0810 with RealSense D435 at EIU, Vietnam" },
  { value: "2.59 cm", label: "mean reach error (simulation)", note: "SAC policy, 99 randomised goals in MuJoCo simulation" },
] as const;
