import type { Experience } from "./types";

/**
 * Work and research experience, newest first.
 * Sources: resume (Dec 2026), LinkedIn, merged PRs on LifeAtlas/lpi-platform, EIU internship report.
 */
export const experience: Experience[] = [
  {
    id: "eiu",
    role: "Research Intern — Robotics & AI",
    organisation: "Eastern International University (EIU)",
    organisationNote: "International research internship, in collaboration with Amity University",
    location: "Binh Duong, Vietnam",
    mode: "On-site",
    start: "May 2026",
    end: "Jul 2026",
    summary:
      "Worked on a vision-guided robotic grasping framework for a Kassow KR0810 7-DOF collaborative arm, combining RGB-D perception, ROS2 and reinforcement learning. Co-authored the internship research report; a manuscript is in preparation.",
    highlights: [
      "Built the perception loop: **YOLO11s detection on Intel RealSense D435** colour frames, with object centres passed to **ROS2 Humble** control nodes.",
      "Converted **2D detections to 3D (X, Y, Z) camera coordinates** using the pinhole model, a 5×5 depth region-of-interest median and a 20-frame deque average to suppress noisy depth.",
      "Ran Soft Actor-Critic reaching experiments in MuJoCo: after 300k timesteps the policy reached **all 99 randomised test goals** in simulation with a **mean position error of 2.59 cm**.",
      "Studied eye-in-hand (Tsai) calibration, Modbus TCP vs PROFINET vs ROS2 trade-offs, and an occlusion-recovery search behaviour.",
    ],
    stack: ["Python", "ROS2 Humble", "YOLO11s", "Intel RealSense D435", "OpenCV", "MuJoCo", "Stable-Baselines3 (SAC)", "Ubuntu 22.04"],
    metrics: [
      { value: "300k", label: "SAC training timesteps" },
      { value: "99 / 99", label: "simulated goals reached" },
      { value: "2.59 cm", label: "mean position error (sim)" },
    ],
    links: [{ label: "Code (team fork)", href: "https://github.com/thedgarg31/KASSOW", kind: "github" }],
    detailHref: "/research/",
  },
  {
    id: "winniio",
    role: "Software Engineering Intern",
    organisation: "WINNIIO AB",
    organisationNote: "LifeAtlas platform — Life Programmable Interface (LPI)",
    location: "Sweden",
    mode: "Remote",
    start: "May 2026",
    end: "Jul 2026",
    summary:
      "Contributed to the LPI backend — a FastAPI + Supabase service that turns a user's goals and activity signals into AI recommendations — working through pull requests and code review in a 32-intern cohort.",
    highlights: [
      "Built a **7-node LangGraph orchestration pipeline** (fetch → classify → reason → validate → enrich → fallback → finalise) that **always returns three recommendation cards**, even when the LLM or Supabase fails.",
      "Expanded the pytest suite **from 21 to 164 passing tests**, with **63/63 integration tests** across Goals, Signals, Recommendations and Webhooks.",
      "Found and fixed a wrong HTTP 422 constant that surfaced as 500 errors, and a rate-limit state leak that caused 429s midway through the suite.",
      "Implemented an **HMAC-SHA256 verified webhook** for ZeroClaw security-scan events with constant-time signature checks and database-level deduplication.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "Supabase", "PostgreSQL", "pytest", "GitHub Actions"],
    metrics: [
      { value: "21 → 164", label: "pytest tests" },
      { value: "12", label: "PRs merged after review" },
      { value: "9.5 / 10", label: "review evaluation" },
      { value: "2nd / 32", label: "intern ranking" },
    ],
    links: [
      { label: "PR #33 — agent pipeline", href: "https://github.com/LifeAtlas/lpi-platform/pull/33", kind: "pr" },
      { label: "PR #42 — E2E tests", href: "https://github.com/LifeAtlas/lpi-platform/pull/42", kind: "pr" },
      { label: "PR #53 — HMAC webhook", href: "https://github.com/LifeAtlas/lpi-platform/pull/53", kind: "pr" },
    ],
    detailHref: "/projects/lifeatlas-recommendation-engine/",
  },
  {
    id: "open-source",
    role: "Open Source Contributor",
    organisation: "JGEC Winter of Code · GirlScript Summer of Code · community projects",
    location: "India",
    mode: "Remote",
    start: "2025",
    end: "2026",
    summary:
      "Contributed features, fixes, CI pipelines and documentation to open-source projects, from an AI-native programming language to a C++ graph library.",
    highlights: [
      "namel3ss (AI-native language): deterministic empty states for lists and tables (#24) and a badge UI component across parser, manifest and tests (#40).",
      "CinderPeak (C++ graph library): CI pipeline and pre-commit hooks (#35).",
      "GSSoC 2025 Tech Contributor badge for merged features across community repositories.",
    ],
    stack: ["Python", "C++", "TypeScript", "GitHub Actions"],
    detailHref: "/projects/#open-source",
  },
];
