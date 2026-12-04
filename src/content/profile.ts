import type { Certification, EducationEntry, SkillGroup } from "./types";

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

export const certifications: Certification[] = [
  {
    title: "Amazon ML Summer School 2025",
    issuer: "Amazon",
    date: "Aug 2025",
    description: "Selected participant. Supervised and unsupervised learning, deep neural networks, generative AI and LLMs, sequential models, causal inference and reinforcement learning.",
  },
  {
    title: "Hands-on Workshop on Generative AI Agents & Workflow Automation",
    issuer: "NPTEL+ · IIT Bombay & IIT Madras",
    date: "Jun 2025",
    description: "Practical projects with generative AI agents and workflow automation, conducted by Prof. Ramkumar Rajendran (IIT Bombay).",
  },
  {
    title: "Korea Business Culture (KBC) Training Program",
    issuer: "KOSME (Korea SMEs and Startups Agency) × Amity University",
    date: "Aug 2026",
    description: "16+ hours across four sessions: business Korean and work ethics, AI tools for documentation, presentation and negotiation, and teamwork.",
  },
  {
    title: "Applied Vibe Coding",
    issuer: "IIT Madras — Centre for Outreach and Digital Education",
    date: "Nov 2025",
    description: "Workshop on structured, AI-assisted software development.",
  },
  {
    title: "Data Structures in C++",
    issuer: "Coding Ninjas",
    date: "Oct 2024",
    description: "Arrays to graphs, dynamic programming, hashing, heaps and complexity analysis.",
  },
  {
    title: "Operating Systems",
    issuer: "Coding Ninjas",
    date: "Aug 2024",
    description: "Processes and threads, scheduling, concurrency, deadlocks, memory and file systems.",
  },
  {
    title: "GSSoC 2025 — Tech Contributor",
    issuer: "GirlScript Foundation",
    date: "2025",
    description: "Badge for merged open-source contributions.",
  },
];
