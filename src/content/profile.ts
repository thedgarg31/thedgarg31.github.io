import type { Achievement, Certification, EducationEntry, SkillGroup } from "./types";

/**
 * Skills, education and certifications.
 * Skill notes say where a skill was actually used, so every entry is backed by work on this site.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    description: "Python is my daily driver; C++ is where I practise data structures and performance.",
    items: [
      { name: "Python", note: "FastAPI services, ML pipelines, ROS2 nodes" },
      { name: "C++", note: "Low-latency order-book engine, DSA, CI work on a C++ graph library" },
      { name: "TypeScript / JavaScript", note: "Next.js and React frontends" },
      { name: "SQL", note: "PostgreSQL, SQLite, schema design" },
      { name: "Java" },
      { name: "Rust", note: "Open-source exploration" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Applied ML with an emphasis on evaluation and failure handling, plus LLM agents.",
    items: [
      { name: "LLM agents & LangGraph", note: "7-node orchestration pipeline at WINNIIO" },
      { name: "LangChain" },
      { name: "Classical ML (scikit-learn)", note: "EssayLens, traffic classifier" },
      { name: "Deep learning (PyTorch, TensorFlow)", note: "GPT-2 perplexity features, TFLite export" },
      { name: "Computer vision (OpenCV, YOLO)", note: "YOLO11s object detection at EIU" },
      { name: "Reinforcement learning (SAC, PPO)", note: "MuJoCo reaching and viewpoint search" },
      { name: "NLP", note: "Stylometric features, text classification" },
      { name: "Evolutionary optimisation (NSGA-II)", note: "PaperDoc Pareto search" },
    ],
  },
  {
    id: "robotics",
    title: "Robotics & Simulation",
    description: "Hands-on with real hardware, not only simulation.",
    items: [
      { name: "ROS2 Humble", note: "Perception ↔ control integration" },
      { name: "MuJoCo + Gymnasium", note: "Custom 7-DOF reaching environment" },
      { name: "Intel RealSense D435", note: "RGB-D streaming and depth deprojection" },
      { name: "Hand–eye calibration", note: "Tsai method, eye-in-hand" },
      { name: "Kassow KR0810 cobot", note: "7-DOF collaborative arm" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs that fail predictably and are covered by tests.",
    items: [
      { name: "FastAPI", note: "LPI platform" },
      { name: "REST API design" },
      { name: "Webhooks & HMAC verification", note: "ZeroClaw integration" },
      { name: "Node.js / Express", note: "PaperDoc API, earlier full-stack apps" },
      { name: "Flask / Django" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Accessible, tested interfaces.",
    items: [
      { name: "React", note: "Most projects on this site" },
      { name: "Next.js", note: "ONE FOR ALL, Coy Discover, this website" },
      { name: "Tailwind CSS" },
      { name: "React Native" },
    ],
  },
  {
    id: "data",
    title: "Databases",
    description: "",
    items: [
      { name: "PostgreSQL / Supabase", note: "LPI platform" },
      { name: "MongoDB", note: "PaperDoc" },
      { name: "SQLite + Prisma", note: "Coy Discover" },
    ],
  },
  {
    id: "devops",
    title: "Testing, DevOps & Tools",
    description: "",
    items: [
      { name: "pytest", note: "21 → 164 tests at WINNIIO" },
      { name: "Playwright & Vitest", note: "E2E and component tests" },
      { name: "GitHub Actions", note: "CI pipelines in several repos" },
      { name: "Git & GitHub", note: "PR-based workflow, code review" },
      { name: "Docker" },
      { name: "Linux (Ubuntu)", note: "ROS2 development" },
      { name: "AWS" },
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Amity University, Noida",
    programme: "B.Tech, Computer Science and Engineering (Data Science)",
    period: "2023 – 2027",
    status: "Final year · CGPA 8.2 / 10",
    details: ["Coursework in data structures, operating systems, DBMS, machine learning and data science."],
  },
  {
    institution: "Indian Institute of Technology Madras",
    programme: "BS in Data Science and Applications",
    period: "2023 – present",
    status: "Diploma level · Foundation level completed",
    details: ["Pursued in parallel with the B.Tech — IIT Madras's online degree in programming and data science."],
    href: "https://study.iitm.ac.in/ds/",
  },
];

/**
 * Certifications, newest first. Sources: LinkedIn "Licenses & certifications" and the résumé (Dec 2026).
 * Entries without a known issue date leave `date` out rather than guessing.
 */
export const certifications: Certification[] = [
  {
    title: "Korea Business Culture (KBC) Training Program",
    issuer: "KOSME (Korea SMEs and Startups Agency) × Amity University",
    date: "Aug 2026",
    description:
      "Certified — one of 51 certified out of 200 participants. 16+ hours on business Korean and workplace ethics, AI tools for documentation, presentation and negotiation, and cross-cultural teamwork.",
    highlight: true,
  },
  {
    title: "Applied Vibe Coding",
    issuer: "IIT Madras — Centre for Outreach and Digital Education",
    date: "Nov 2025",
    description: "Workshop on structured, AI-assisted software development, clean code and maintainable design.",
  },
  {
    title: "Amazon ML Summer School 2025",
    issuer: "Amazon",
    date: "Aug 2025",
    description:
      "Selected participant. Supervised and unsupervised learning, deep neural networks, generative AI and LLMs, sequential models, causal inference and reinforcement learning.",
    highlight: true,
  },
  {
    title: "Hands-on Workshop on Generative AI Agents & Workflow Automation",
    issuer: "NPTEL+ · IIT Bombay & IIT Madras",
    date: "Jun 2025",
    description: "Practical projects with generative AI agents and workflow automation, conducted by Prof. Ramkumar Rajendran (IIT Bombay).",
    highlight: true,
  },
  {
    title: "GSSoC 2025 — Tech Contributor",
    issuer: "GirlScript Foundation",
    date: "Jun 2025",
    description: "Badge for merged open-source contributions.",
  },
  {
    title: "Hands-on AI for Real-World Applications",
    issuer: "IIT Kharagpur",
    description: "Three-month course on applying AI to practical problems.",
    highlight: true,
  },
  {
    title: "Python for Data Science",
    issuer: "NPTEL · IIT Madras",
    description: "NPTEL online course on Python for data science, offered by IIT Madras.",
  },
  {
    title: "Unboxing Generative AI with LLMs",
    issuer: "NPTEL",
    description: "NPTEL online course on large language models and generative AI.",
  },
  {
    title: "Data Structures in C++",
    issuer: "Coding Ninjas",
    date: "Oct 2024",
    description: "Arrays to graphs, dynamic programming, hashing, heaps and complexity analysis.",
    highlight: true,
  },
  {
    title: "Operating Systems",
    issuer: "Coding Ninjas",
    date: "Aug 2024",
    description: "Processes and threads, scheduling, concurrency, deadlocks, memory and file systems.",
  },
  {
    title: "Introduction to C++",
    issuer: "Coding Ninjas",
    date: "Jul 2024",
    description: "C++ syntax, object-oriented programming, pointers and memory.",
  },
];

/** Recognition — each item is backed by the résumé, a certificate or a public record. */
export const achievements: Achievement[] = [
  { title: "2nd of 32 interns", detail: "WINNIIO AB internship cohort, with a 9.5 / 10 review evaluation.", year: "2026" },
  { title: "1 of 51 certified out of 200", detail: "KOSME Korea Business Culture programme.", year: "2026" },
  { title: "Selected participant", detail: "Amazon ML Summer School 2025.", year: "2025" },
  { title: "Merged open-source pull requests", detail: "namel3ss, CinderPeak and LifeAtlas, plus the GSSoC 2025 Tech Contributor badge.", year: "2025–26" },
  { title: "Punjab & Sind Bank Hackathon", detail: "Designed a cybersecurity-focused banking app for PSB.", year: "Hackathon" },
  { title: "Samsung EnnovateX · CyberCup", detail: "Hackathon participant.", year: "Hackathons" },
];

/** Spoken languages. */
export const languages = [
  { name: "English", level: "Full professional proficiency" },
  { name: "Hindi", level: "Native or bilingual" },
  { name: "Korean", level: "Elementary" },
  { name: "French", level: "Elementary" },
  { name: "Sanskrit", level: "Elementary" },
] as const;
