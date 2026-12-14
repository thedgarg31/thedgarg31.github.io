import type { OpenSourceContribution, Project } from "./types";

/**
 * Projects and case studies.
 * Every number below comes from the project's own README, test output, research report or merged PR.
 * `myContribution` always separates Daksh's work from team work.
 */
export const projects: Project[] = [
  {
    slug: "lifeatlas-recommendation-engine",
    title: "LifeAtlas — Agentic Recommendation Engine",
    tagline: "A seven-node LangGraph pipeline behind FastAPI that always returns three useful recommendations — even when the LLM or database fails.",
    categories: ["AI/ML", "Backend", "Software Engineering"],
    stack: ["Python", "FastAPI", "LangGraph", "Supabase", "PostgreSQL", "pytest", "GitHub Actions"],
    context: "Internship · WINNIIO AB",
    period: "May – Jul 2026",
    cover: { src: "/images/projects/lifeatlas-pipeline.png", alt: "Diagram of the seven pipeline nodes: fetch, classify, reason, validate, enrich, fallback and finalise, with failures routed to the fallback node", width: 1600, height: 900 },
    featured: true,
    contributionSummary: "Agent pipeline with fallback, integration tests and the HMAC security webhook (3 PRs).",
    team: "team",
    myContribution: [
      "Designed and built the agent orchestration pipeline and its guaranteed fallback path (PR #33).",
      "Wrote the end-to-end integration tests and architecture diagrams for Goals × Signals × Recommendations (PR #42).",
      "Built the ZeroClaw security webhook: HMAC-SHA256 verification, payload normaliser, deduplication (PR #53).",
    ],
    metrics: [
      { value: "21 → 164", label: "pytest tests", note: "suite size before and after my work" },
      { value: "63 / 63", label: "integration tests passing" },
      { value: "3", label: "PRs merged after code review" },
      { value: "2nd / 32", label: "intern ranking (9.5/10 review)" },
    ],
    links: [
      { label: "My fork (staging)", href: "https://github.com/thedgarg31/lpi-platform", kind: "github" },
      { label: "PR #33", href: "https://github.com/LifeAtlas/lpi-platform/pull/33", kind: "pr" },
      { label: "PR #42", href: "https://github.com/LifeAtlas/lpi-platform/pull/42", kind: "pr" },
      { label: "PR #53", href: "https://github.com/LifeAtlas/lpi-platform/pull/53", kind: "pr" },
    ],
    gallery: [
      { src: "/images/projects/lifeatlas-review-scorecard.jpg", alt: "LPI internship review card: combined score 9.5 out of 10, rank 2 of 32, with sub-scores for code quality, substance, completion, rigor, collaboration, output and git consistency", width: 1330, height: 560, caption: "End-of-internship review: 9.5/10, ranked 2nd of 32 interns on git and PR evidence" },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "LifeAtlas turns a user's goals and activity signals (GitHub events, manual logs, partner streams) into a short list of next actions grounded in the SMILE methodology.",
          "The recommendation endpoint depended on an LLM call and a Supabase query. Either could fail or return malformed output, and the product requirement was strict: the user must always see exactly three cards.",
        ],
      },
      {
        heading: "Architecture",
        body: [
          "The pipeline is a LangGraph state machine. Each node reads and writes a shared typed state, so a new step can be added without touching existing nodes.",
        ],
        bullets: [
          "fetch — load goals and signals; on a database error, route straight to fallback",
          "classify — bucket goals by SMILE phase and urgency",
          "reason — ask the LLM for candidate actions",
          "validate — schema-check the LLM output; mark invalid instead of raising",
          "enrich — attach source goal IDs and SMILE reasoning for traceability",
          "fallback — deterministic cold-start cards when anything upstream failed",
          "finalise — the last line of defence: always emit exactly three cards",
        ],
      },
      {
        heading: "Why LangGraph",
        body: [
          "A plain chain of function calls hides failure handling in try/except blocks. Modelling the flow as a graph made each failure path an explicit, testable edge — validate → fallback is a route you can assert on, not a side effect.",
        ],
      },
      {
        heading: "Testing and validation",
        bullets: [
          "Unit tests per node with the LLM and database stubbed, including forced failures for every upstream step.",
          "Integration tests across Goals, Signals, Recommendations and Webhooks: 63/63 passing.",
          "Debugging the suite surfaced two real bugs: an HTTP 422 constant that produced 500s, and rate-limiter state leaking between tests and causing 429s.",
        ],
      },
      {
        heading: "Security work",
        bullets: [
          "Webhook requests are verified with HMAC-SHA256 over the raw body using a constant-time comparison.",
          "Events are normalised into a single schema and deduplicated at the database level, so retries from the sender are idempotent.",
        ],
      },
      {
        heading: "What I learned",
        bullets: [
          "Reliability is a design property: deciding the failure behaviour first made the happy path simpler.",
          "Working in a shared codebase — small PRs, review feedback, and keeping CI green for 31 other interns.",
        ],
      },
    ],
  },
  {
    slug: "vision-guided-grasping",
    title: "Vision-Guided Robotic Grasping",
    tagline: "RGB-D perception, ROS2 and Soft Actor-Critic on a real Kassow KR0810 7-DOF collaborative arm.",
    categories: ["Robotics", "Research", "AI/ML"],
    stack: ["Python", "ROS2 Humble", "YOLO11s", "RealSense D435", "OpenCV", "MuJoCo", "SAC"],
    context: "Research internship · EIU, Vietnam",
    period: "May – Jul 2026",
    featured: true,
    contributionSummary: "Perception and 3D localisation, ROS2 integration and the SAC experiments.",
    team: "team",
    myContribution: [
      "YOLO11s + RealSense perception pipeline and 2D → 3D localisation with depth smoothing.",
      "ROS2 integration between perception and robot-control nodes.",
      "SAC reaching experiments in MuJoCo and co-authorship of the research report.",
    ],
    metrics: [
      { value: "99 / 99", label: "simulated goals reached" },
      { value: "2.59 cm", label: "mean position error (sim)" },
      { value: "1.46 cm", label: "best position error (sim)" },
    ],
    links: [
      { label: "Code (team fork)", href: "https://github.com/thedgarg31/KASSOW", kind: "github" },
    ],
    cover: {
      src: "/images/eiu/kassow-arm-workcell.jpg",
      alt: "Kassow KR0810 collaborative arm with a RealSense camera above a parts tray in the EIU lab",
      width: 591,
      height: 787,
    },
    sections: [
      {
        heading: "Full write-up",
        body: ["This project has a dedicated research page with the architecture, photographs from the lab, results and limitations."],
      },
    ],
  },
  {
    slug: "one-for-all-voice-agent",
    title: "ONE FOR ALL — Voice Agent with E-BRAIN Memory",
    tagline: "A voice-first assistant that plans a spoken task and runs it in the user's own browser, with E-BRAIN as its evidence-backed, conflict-aware memory.",
    categories: ["AI/ML", "Web Development", "Software Engineering"],
    stack: ["Next.js 16", "React 19", "TypeScript", "LangGraph", "Pipecat", "Deepgram", "FastAPI", "Supabase (PostgreSQL)", "MCP", "Playwright"],
    context: "Team hackathon · Gradium × TensorTonic Voice Challenge",
    period: "2026",
    featured: true,
    contributionSummary: "Co-built the product with Jai Vardhan: voice pipeline, agent, frontend and the E-BRAIN memory layer; Caps Lock extension (PR #9, merged).",
    team: "team",
    myContribution: [
      "Designed the voice pipeline: Pipecat transport, Gradium speech and Deepgram Nova-3 for Hindi-English transcription, with LangGraph as the single orchestrator.",
      "Built the Caps Lock agent extension and the 3× faster voice orb (PR #9, merged).",
      "Co-built E-BRAIN, the memory layer: a deterministic rule engine, a FastAPI service on Supabase PostgreSQL and an MCP bridge for Claude Code and Codex. We often pushed from Jai's account, so the commit history shows his name for shared work.",
    ],
    metrics: [
      { value: "17", label: "frontend routes" },
      { value: "29", label: "documented backend API contracts" },
      { value: "94", label: "Playwright tests incl. accessibility" },
      { value: "84/84", label: "E-BRAIN live acceptance checks" },
    ],
    links: [
      { label: "Frontend (fork)", href: "https://github.com/thedgarg31/one-for-all-web", kind: "github" },
      { label: "Backend + notebook (fork)", href: "https://github.com/thedgarg31/one-for-all-api", kind: "github" },
      { label: "E-BRAIN memory (fork)", href: "https://github.com/thedgarg31/ebrain-SNH-AI-03-Hackhathon-2026-", kind: "github" },
      { label: "PR #9", href: "https://github.com/OFA-Labs/one-for-all-web/pull/9", kind: "pr" },
    ],
    cover: { src: "/images/projects/ofa-home-orb.jpg", alt: "ONE FOR ALL home screen with the voice orb and a prompt asking what it can take off your hands", width: 1440, height: 810 },
    gallery: [
      { src: "/images/projects/ofa-dictation-listening.jpg", alt: "Caps Lock dictation settings page with the listening pill active", width: 1440, height: 1000, caption: "Caps Lock dictation preview (team UI) — my PR #9 added the Caps Lock browser extension that triggers the agent" },
      { src: "/images/projects/ofa-dictation-consent.jpg", alt: "Consent dialog explaining what Caps Lock dictation can and cannot access before it is turned on", width: 1440, height: 1000, caption: "Explicit consent before dictation is switched on (team UI)" },
      { src: "/images/projects/ofa-dictation-mobile.jpg", alt: "Caps Lock dictation preview on a mobile screen", width: 375, height: 900, caption: "Dictation preview on mobile (team UI)" },
      { src: "/images/projects/ofa-assistant.jpg", alt: "Assistant screen with the animated voice character", width: 1440, height: 1000, caption: "Assistant view (team UI)" },
      { src: "/images/projects/ofa-connections.jpg", alt: "Connections page listing browser, laptop, Google Drive and GitHub integrations", width: 1440, height: 1000, caption: "Connections — where the user grants the agent access (team UI)" },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "Most voice assistants stop at answering questions. ONE FOR ALL takes a spoken task — in English, Hindi or a mix — plans it, and carries it out in the user's own Chrome through an extension.",
          "Acting on someone's behalf is risky, so the agent pauses for explicit approval before any consequential step such as sending or purchasing.",
        ],
      },
      {
        heading: "Architecture",
        bullets: [
          "Voice in: Pipecat handles the real-time audio transport; Deepgram Nova-3 transcribes code-switched Hindi-English speech.",
          "Orchestration: a single LangGraph graph owns planning, tool calls and the approval checkpoint.",
          "Voice out: Gradium text-to-speech.",
          "Frontend: Next.js 16 / React 19 app with 17 routes, built against 29 documented backend contracts so the API team could work in parallel.",
        ],
      },
      {
        heading: "Testing",
        body: ["A 94-test Playwright suite covers user journeys, responsive layouts and accessibility checks; architecture rules are enforced with dependency-cruiser in CI."],
      },
      {
        heading: "One project, three repositories",
        bullets: [
          "one-for-all-web — the face: Next.js voice workspace, Reader mode, Caps Lock dictation, approvals and history.",
          "one-for-all-api — the voice and the brain: Gradium speech, the voice agent and the judged contest notebook.",
          "E-BRAIN — the memory: every fact keeps the quote that proves it, and a correction such as \"actually, make that five people\" is recorded as a replacement instead of a silent overwrite.",
        ],
      },
      {
        heading: "E-BRAIN: memory with evidence",
        body: [
          "E-BRAIN was first built for the SNH-AI-03 Hackathon 2026 as shared memory for AI coding agents. Claude Code and Codex read and write the same private workspace through six MCP tools (get_context, ask, get_evidence, submit, restore_history, save_history).",
        ],
        bullets: [
          "Deterministic decisions: rule set mvp-1 decides accept, replace, modify, coexist, corroborate, reject, quarantine or dispute, with reasons in plain words and no model call.",
          "Valid time and known time: you can ask what was true on a date, and what E-BRAIN knew then.",
          "Forget removes content and refuses to store it again.",
          "Tenant isolation through forced row-level security on 17 PostgreSQL tables; 26 of 26 live isolation checks and 84 of 84 live acceptance checks passed (6 Dec 2026).",
        ],
      },
    ],
  },
  {
    slug: "essaylens",
    title: "EssayLens — Interpretable AI-Writing Detection",
    tagline: "Detects AI-written admissions essays with nine measurable features and a model a human can audit — no opaque 'AI score'.",
    categories: ["AI/ML", "Research", "Backend"],
    stack: ["Python", "scikit-learn", "PyTorch (GPT-2 perplexity)", "FastAPI", "React", "TypeScript"],
    context: "Independent project",
    period: "2026",
    featured: true,
    team: "solo",
    myContribution: ["Dataset construction, feature engineering, model training and evaluation, API and frontend."],
    metrics: [
      { value: "84.0%", label: "test accuracy (N=300)" },
      { value: "86.2%", label: "leave-one-prompt-out accuracy" },
      { value: "357", label: "automated tests" },
    ],
    links: [{ label: "Source", href: "https://github.com/thedgarg31/essaylens-ai-detector", kind: "github" }],
    cover: { src: "/images/projects/essaylens-results.jpg", alt: "EssayLens analysis results: overall Mixed / Uncertain assessment, an annotated essay with passages highlighted as human-like, uncertain or suspicious, and per-passage perplexity, burstiness, vocabulary and repetition scores", width: 1440, height: 1300 },
    gallery: [
      { src: "/images/projects/essaylens-results.jpg", alt: "EssayLens results view with annotated passages and per-passage signals", width: 1440, height: 1300, caption: "Passage-level results on the built-in sample essay — every flag shows the signals behind it" },
      { src: "/images/projects/essaylens-analyzer.jpg", alt: "EssayLens analyzer page with an essay input box", width: 1440, height: 1000, caption: "Analyzer input" },
      { src: "/images/projects/essaylens-methodology.jpg", alt: "EssayLens methodology page explaining why detection is hard and how each signal works", width: 1440, height: 1300, caption: "Methodology page — what each signal means and where it fails" },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "Admissions teams want to know whether an essay was AI-assisted, but most detectors return a single opaque percentage. A false accusation harms a real student, so explanations matter as much as accuracy.",
        ],
      },
      {
        heading: "Approach",
        bullets: [
          "Dataset: 2,000 essays — 1,000 human (PERSUADE 2.0) and 1,000 AI-generated (DAIGT V2, 13 model families) — balanced across 15 prompts.",
          "Frozen 70/15/15 splits with text de-duplication and disjoint IDs to prevent leakage.",
          "Nine interpretable features: GPT-2 perplexity, burstiness, vocabulary diversity, repetition and sentence statistics.",
          "StandardScaler + logistic regression, so every prediction can be explained by its feature contributions.",
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Test set: 84.0% accuracy, 83.97% macro F1, 11.3% human false-positive rate.",
          "Leave-one-prompt-out across 15 folds: 86.2% ± 3.5% accuracy — higher than in-distribution, which suggests the features capture style rather than topic.",
        ],
      },
      {
        heading: "Research extension",
        body: ["A paragraph-level AI-polishing pipeline builds a mixed-authorship dataset — student drafts lightly edited by an LLM — the realistic and hardest case for any detector."],
      },
    ],
  },
  {
    slug: "paperdoc",
    title: "PaperDoc — Explainable Maternal-Health AI",
    tagline: "Distils a neural network into a fuzzy rulebook small enough to print on one A4 card for offline health workers.",
    categories: ["AI/ML", "Research", "Web Development"],
    stack: ["NumPy", "Fuzzy logic", "NSGA-II", "Python", "React", "Express", "MongoDB"],
    context: "Team academic project",
    period: "2026",
    featured: true,
    contributionSummary: "Fuzzy inference engine, React frontend, Express API, MongoDB and PDF cards.",
    team: "team",
    myContribution: ["Mamdani fuzzy inference engine, React frontend, Express API, MongoDB persistence and printable PDF cards."],
    links: [
      { label: "Source", href: "https://github.com/thedgarg31/paperdoc", kind: "github" },
      { label: "Demo (free hosting; backend may be asleep)", href: "https://paperdoc-mh.onrender.com", kind: "demo" },
    ],
    cover: { src: "/images/projects/paperdoc-dashboard.jpg", alt: "PaperDoc dashboard with the research workflow: validate dataset, train teacher, run NSGA-II, export card", width: 1440, height: 720 },
    sections: [
      {
        heading: "Problem",
        body: ["Community health workers often triage maternal-health risk with no phone signal. A model that needs a server is useless there; a short, printed rule card is not."],
      },
      {
        heading: "Approach",
        bullets: [
          "Teacher: a neural network written from scratch in NumPy.",
          "Student: a Mamdani fuzzy rulebook — my component — that a person can read and apply by hand.",
          "A custom NSGA-II genetic algorithm searches the trade-off between number of rules and agreement with the teacher, producing a Pareto frontier.",
          "The high-risk miss rate is tracked separately: labelling a high-risk patient as low risk is a safety failure, not just an accuracy loss.",
        ],
      },
      {
        heading: "Limitations",
        body: ["Teacher–student agreement measures distillation fidelity, not clinical performance. This is an educational prototype and is not clinically validated."],
      },
    ],
  },
  {
    slug: "coy-discover",
    title: "Coy Discover — Double-Blind Matching",
    tagline: "A swipe-based discovery feature where you never learn who liked you unless the like is mutual — enforced on the server.",
    categories: ["Software Engineering", "Web Development", "Backend"],
    stack: ["Next.js", "TypeScript", "Prisma", "SQLite", "Vitest", "Playwright"],
    context: "SDE intern take-home assignment",
    period: "Dec 2026",
    featured: false,
    team: "solo",
    myContribution: ["Everything: product design, API, data model, matching logic, UI and tests."],
    metrics: [
      { value: "47", label: "Vitest unit/API/component tests" },
      { value: "12", label: "Playwright E2E tests" },
    ],
    links: [{ label: "Source", href: "https://github.com/thedgarg31/coy-discover-assignment", kind: "github" }],
    cover: {
      src: "/images/projects/coy-01-discover-desktop-dark.jpg",
      alt: "Coy Discover desktop view with a profile card stack",
      width: 1440,
      height: 900,
    },
    gallery: [
      { src: "/images/projects/coy-04-match-dark.jpg", alt: "Match celebration screen", width: 1440, height: 900 },
      { src: "/images/projects/coy-07-mobile-discover.jpg", alt: "Discover tab on mobile", width: 940, height: 1600 },
    ],
    sections: [
      {
        heading: "Problem",
        body: ["Add Tinder-style discovery to an anonymous social app without breaking its core promise: likes stay secret unless they are mutual."],
      },
      {
        heading: "Key decisions",
        bullets: [
          "Matching is decided only on the server; the client never receives who liked whom.",
          "A unique constraint plus a transaction makes double-swipes and race conditions harmless.",
          "Keyboard, touch and mouse swiping; reduced-motion support; visible focus rings and ARIA labels.",
        ],
      },
    ],
  },
  {
    slug: "lob-rl-market-maker",
    title: "RL Market Maker on a C++ Order Book",
    tagline: "A Soft Actor-Critic market maker trained against my own C++20 matching engine and compared with Avellaneda–Stoikov on 50 held-out sessions.",
    categories: ["AI/ML", "Research", "Software Engineering"],
    stack: ["C++20", "pybind11", "Python", "PyTorch", "Stable-Baselines3", "Gymnasium", "scikit-learn", "GitHub Actions"],
    context: "Independent research project",
    period: "2026",
    featured: true,
    team: "solo",
    myContribution: ["Built the market simulator, Python bindings, RL environment, baselines, supervised models, experiments and CI on my own, on top of my orderbook-engine."],
    metrics: [
      { value: "617", label: "mean PnL / session (SAC)", note: "vs 520 for Avellaneda–Stoikov, ticks, 50 held-out sessions" },
      { value: "3.52", label: "SAC Sharpe per session", note: "Avellaneda–Stoikov: 4.13, still better risk-adjusted" },
      { value: "44.1%", label: "3-class direction accuracy", note: "vs 36.6% majority baseline, split by session" },
      { value: "4.9M", label: "engine events / s via Python", note: "GitHub Actions runner" },
    ],
    links: [{ label: "Source", href: "https://github.com/thedgarg31/lob-rl-market-maker", kind: "github" }],
    cover: { src: "/images/projects/lobrl-architecture.png", alt: "Architecture diagram: the C++ orderbook-engine feeds a MarketSim with a hidden fair value, noise and informed traders and agent quotes; a pybind11 module exposes it to a Python Gymnasium environment, supervised models, SAC and baseline policies, and an evaluation on 50 held-out sessions", width: 1600, height: 900 },
    gallery: [
      { src: "/images/projects/lobrl-pnl-distribution.png", alt: "Box plots of session PnL on 50 held-out sessions for fixed spread, linear inventory skew, Avellaneda-Stoikov and SAC; fixed spread is widest and the only one with losing sessions", width: 910, height: 494, caption: "Session PnL on 50 held-out sessions" },
      { src: "/images/projects/lobrl-example-session.png", alt: "Mark-to-market PnL and inventory over one held-out session for the four policies; SAC ends highest and keeps inventory near zero", width: 910, height: 650, caption: "One held-out session: PnL and inventory" },
      { src: "/images/projects/lobrl-training-curve.png", alt: "SAC training curve: episode PnL rises from about 100 to about 600 ticks over 150,000 timesteps", width: 910, height: 416, caption: "SAC training curve" },
      { src: "/images/projects/lobrl-supervised-confusion.png", alt: "Confusion matrices for majority class, logistic regression and MLP predicting down, flat or up", width: 1170, height: 390, caption: "Supervised mid-direction prediction: confusion matrices" },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "A market maker earns the spread but faces two risks: holding inventory while the price moves, and adverse selection, i.e. being filled by traders who know more. I wanted to see whether a reinforcement-learning agent could manage both better than the textbook strategies, on an order book I wrote myself.",
        ],
      },
      {
        heading: "Design",
        bullets: [
          "A C++ simulator on top of orderbook-engine: a hidden fair value, noise limit orders and cancels, and informed market orders that create adverse selection.",
          "The agent posts post-only quotes that keep their queue position, and fills arrive through the engine's trade callbacks. Exposed to Python with pybind11, where one call runs 20 engine events.",
          "Gymnasium environment: half-spread and skew actions; reward = change in PnL minus an inventory penalty.",
          "Baselines (fixed spread, inventory skew, Avellaneda–Stoikov) grid-searched on separate tuning sessions; SAC trained for 150k steps.",
        ],
      },
      {
        heading: "Results",
        body: [
          "On 50 held-out sessions SAC had the highest mean PnL (617 vs 520 ticks for Avellaneda–Stoikov), the best 5th-percentile session and the smallest inventory. Avellaneda–Stoikov kept lower variance and a better Sharpe (4.13 vs 3.52), so RL did not win on every metric. The fixed spread was the only strategy with losing sessions.",
          "A supervised model predicting the move 10 steps ahead reached 44.1% accuracy against 36.6% for the majority class. Order flow carries the signal, and an MLP added nothing over logistic regression.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "C++ tests under AddressSanitizer and UndefinedBehaviorSanitizer check determinism, cash and inventory accounting, post-only quotes and the engine's invariants. Python tests check the environment's accounting and that every feature uses only past data.",
        ],
      },
      {
        heading: "Limitations and next steps",
        bullets: [
          "Synthetic market, one RL seed, no fees or latency.",
          "Next: 5 seeds with confidence intervals, feed the supervised signal into the agent, replay real order-book data.",
        ],
      },
    ],
  },
  {
    slug: "orderbook-engine",
    title: "Low-Latency Order Book & Matching Engine",
    tagline: "A C++20 limit order book with price-time priority, O(1) cancel and no heap allocation on the hot path — about 16 million mixed operations per second.",
    categories: ["Software Engineering", "Backend"],
    stack: ["C++20", "CMake", "GoogleTest", "Google Benchmark", "std::atomic", "ThreadSanitizer", "GitHub Actions"],
    context: "Independent systems project",
    period: "2026",
    featured: true,
    team: "solo",
    myContribution: ["Designed and implemented the engine, data structures, test suite, benchmarks, latency harness and CI on my own."],
    metrics: [
      { value: "16.4M", label: "mixed ops / second", note: "1M-op synthetic flow, GitHub Actions runner" },
      { value: "111 ns", label: "p50 limit-order latency", note: "p99 351 ns, same run" },
      { value: "54 ns", label: "add + cancel", note: "Google Benchmark, empty book" },
      { value: "0", label: "hot-path allocations", note: "all memory reserved up front" },
    ],
    links: [{ label: "Source", href: "https://github.com/thedgarg31/orderbook-engine", kind: "github" }],
    cover: { src: "/images/projects/orderbook-architecture.png", alt: "Architecture diagram of the order book: order messages enter a single-threaded OrderBook containing an id map, an object pool and bid and ask price ladders, each price level an intrusive FIFO queue, with events sent to an EventListener", width: 1600, height: 900 },
    gallery: [
      { src: "/images/projects/orderbook-architecture.png", alt: "Order book architecture diagram", width: 1600, height: 900, caption: "Architecture: flat price ladders, intrusive FIFO queues, id map and object pool" },
      { src: "/images/projects/orderbook-latency.png", alt: "Bar chart of p50, p99 and p99.9 latency for limit, market, cancel and modify operations", width: 1600, height: 900, caption: "Per-operation latency on a shared GitHub Actions runner (AMD EPYC 7763); read as orders of magnitude" },
      { src: "/images/projects/orderbook-hardware-effects.png", alt: "Two bar charts: two threads incrementing counters on the same cache line take 27.5 ns per increment versus 2.4 ns on separate lines; a forced branch over random data takes 399 ms versus 50 ms on sorted data", width: 1600, height: 900, caption: "Measured on CI: false sharing (11.4x) and branch misprediction (7.9x)" },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "Exchanges and trading firms match buy and sell orders in a limit order book. The interesting engineering is doing it correctly — strict price-time priority, partial fills, IOC/FOK and modify rules — while keeping every operation in the tens-to-hundreds of nanoseconds.",
        ],
      },
      {
        heading: "Design",
        bullets: [
          "Prices as int64 ticks; each side is a flat array of price levels indexed by price, so finding a level is a subtraction.",
          "Orders at a level form an intrusive doubly-linked FIFO: O(1) append and O(1) unlink from anywhere.",
          "Open-addressing id map (linear probing, Fibonacci hashing, backward-shift deletion) for O(1) cancel and modify.",
          "Preallocated object pool and cached best bid/ask with sentinels — no allocator calls after construction.",
        ],
      },
      {
        heading: "Testing",
        body: [
          "GoogleTest covers matching edge cases and every reject path, and each test re-validates every link and cached total in the book. A randomised differential test runs 20,000 operations per seed across 5 seeds (100,000 in total) through both the engine and a simple std::map reference book and requires identical trades and depth. CI also runs the suite under AddressSanitizer and UndefinedBehaviorSanitizer.",
        ],
      },
      {
        heading: "Results",
        body: [
          "On a GitHub Actions runner (AMD EPYC 7763, GCC 15, -O3) a 1M-operation mixed flow ran at 16.4M ops/s, with limit-order latency of 111 ns at p50 and 351 ns at p99. Shared runners are noisy, so the README reports these as orders of magnitude and links the exact CI run.",
        ],
      },
      {
        heading: "Lock-free SPSC queue and hardware effects",
        body: [
          "A single-producer/single-consumer ring buffer hands orders from a feed thread to the matching thread: acquire/release atomics, head and tail on separate cache lines, cached indices, and support for move-only types. Its tests run under ThreadSanitizer in CI.",
          "A benchmark measures the hardware effects behind low-latency design. Two threads writing their own counters on one cache line were 11.4x slower than on separate lines, and a forced branch over random data was 7.9x slower than over sorted data. Padding the queue indices made no consistent difference, and the README explains why.",
        ],
      },
      {
        heading: "Next steps",
        bullets: [
          "Pin the feed and matching threads to isolated cores and give the feed thread real parsing work.",
          "Bitmap of non-empty price levels to make the best-price search O(1) amortised in sparse books.",
        ],
      },
    ],
  },
  {
    slug: "reel-traffic-classifier",
    title: "Reel vs Non-Reel Traffic Classifier",
    tagline: "Real-time, on-device classification of short-video traffic from packet metadata only — no payload inspection.",
    categories: ["AI/ML", "Software Engineering"],
    stack: ["Python", "scikit-learn", "TensorFlow Lite", "Scapy", "Kotlin", "Android"],
    context: "Samsung EnnovateX 2025 AI Challenge · team of 3",
    period: "2025",
    featured: false,
    contributionSummary: "One of three: capture, feature extraction, model training and the Android app.",
    team: "team",
    myContribution: ["Part of a three-person team covering capture, feature extraction, model training and the Android app."],
    links: [
      { label: "Source", href: "https://github.com/thedgarg31/VideoTrafficClassifier", kind: "github" },
      { label: "Demo video", href: "https://youtu.be/-HEE8F5T1iI", kind: "demo" },
    ],
    sections: [
      {
        heading: "Approach",
        bullets: [
          "Flow-level features from packet metadata: sizes, inter-arrival times, throughput, burstiness, up/down ratio.",
          "Random Forest baseline and a Keras model exported to TensorFlow Lite for on-device inference, with a rule-based fallback at low confidence.",
          "Kotlin Android app with a foreground monitoring service and Room-backed history.",
        ],
      },
    ],
  },
  {
    slug: "storyscape",
    title: "StoryScape — Interactive Reading Platform",
    tagline: "A reading app for children aged 6–14 with illustrated stories, narration, streaks and a parent dashboard.",
    categories: ["Web Development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    context: "Academic project",
    period: "2025",
    featured: false,
    team: "solo",
    myContribution: ["Product design and implementation; scaffolded with an AI app builder, then extended and deployed."],
    links: [
      { label: "Source", href: "https://github.com/thedgarg31/starry-tales-adventure", kind: "github" },
      { label: "Live site", href: "https://starry-tales-adventure.vercel.app", kind: "demo" },
    ],
    cover: { src: "/images/projects/storyscape-library.jpg", alt: "StoryScape story library with illustrated story cards and genre filters", width: 1440, height: 900 },
    gallery: [
      { src: "/images/projects/storyscape-reader.jpg", alt: "StoryScape reader showing an illustrated page of The Wise Crow and the Pot", width: 1440, height: 900, caption: "Reader with illustrated pages" },
      { src: "/images/projects/storyscape-world-map.jpg", alt: "StoryScape world map of famous authors", width: 1440, height: 900, caption: "World map of authors" }
    ],
    sections: [
      {
        heading: "Features",
        bullets: [
          "25+ illustrated stories with audio narration and tap-to-define word help.",
          "Reading streaks, stars, badges and a parent dashboard.",
          "Modular structure planned for an AR/VR (Unity/WebXR) reading mode.",
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Merged pull requests only. Each links to the real PR. */
export const openSource: OpenSourceContribution[] = [
  {
    repo: "namel3ss-Ai/namel3ss",
    repoUrl: "https://github.com/namel3ss-Ai/namel3ss",
    title: "Deterministic empty states for lists and tables",
    prUrl: "https://github.com/namel3ss-Ai/namel3ss/pull/24",
    status: "merged",
    summary: "Fixed issue #13 in an English-first, AI-native programming language.",
  },
  {
    repo: "namel3ss-Ai/namel3ss",
    repoUrl: "https://github.com/namel3ss-Ai/namel3ss",
    title: "Badge UI component for the DSL",
    prUrl: "https://github.com/namel3ss-Ai/namel3ss/pull/40",
    status: "merged",
    summary: "Parser, manifest and tests for a new status-badge component.",
  },
  {
    repo: "SharonIV0x86/CinderPeak",
    repoUrl: "https://github.com/SharonIV0x86/CinderPeak",
    title: "CI pipeline and pre-commit hooks",
    prUrl: "https://github.com/SharonIV0x86/CinderPeak/pull/35",
    status: "merged",
    summary: "Continuous integration for a C++ graph library.",
  },
  {
    repo: "LifeAtlas/lpi-platform",
    repoUrl: "https://github.com/LifeAtlas/lpi-platform",
    title: "Agent orchestration pipeline with guaranteed fallback",
    prUrl: "https://github.com/LifeAtlas/lpi-platform/pull/33",
    status: "merged",
    summary: "The seven-node LangGraph pipeline described in the LifeAtlas case study.",
  },
  {
    repo: "OFA-Labs/one-for-all-web",
    repoUrl: "https://github.com/OFA-Labs/one-for-all-web",
    title: "Caps Lock agent extension and 3× voice orb",
    prUrl: "https://github.com/OFA-Labs/one-for-all-web/pull/9",
    status: "merged",
    summary: "Push-to-talk style activation for the voice agent.",
  },
  {
    repo: "PecanProject/sipnet",
    repoUrl: "https://github.com/PecanProject/sipnet",
    title: "Contribution guidelines",
    prUrl: "https://github.com/PecanProject/sipnet/pull/60",
    status: "merged",
    summary: "CONTRIBUTING.md for an ecosystem model written in C.",
  },
  {
    repo: "Ayushjhawar8/Flavor-ai",
    repoUrl: "https://github.com/Ayushjhawar8/Flavor-ai",
    title: "Graph-based ingredient similarity model",
    prUrl: "https://github.com/Ayushjhawar8/Flavor-ai/pull/115",
    status: "merged",
    summary: "GSSoC 2025: similarity model exposed through an API and UI.",
  },
  {
    repo: "Roshansuthar1105/Codify",
    repoUrl: "https://github.com/Roshansuthar1105/Codify",
    title: "Interactive code editor playground",
    prUrl: "https://github.com/Roshansuthar1105/Codify/pull/17",
    status: "merged",
    summary: "GSSoC 2025: in-browser editor integration for a learning platform.",
  },
];
