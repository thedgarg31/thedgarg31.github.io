/**
 * Engineering workflow — how Daksh works, including AI-assisted development.
 * Positioning: an engineer who uses AI tools to build, test and understand software faster,
 * and who owns the final result. Tools are listed by the role they play, not as a badge wall.
 */
export const workflow = {
  intro:
    "I use modern AI development tools the way I use a debugger or a profiler: to move faster on understanding, implementation and verification — while I stay responsible for every line that ships.",
  stages: [
    {
      title: "Understand the codebase",
      body: "Before changing anything I map the repository: entry points, data flow, tests and conventions. AI agents help me explore unfamiliar code quickly; I confirm what they find by reading the code and running it.",
    },
    {
      title: "Plan the change",
      body: "I write down the behaviour I want, the failure cases and how I will test it. For larger changes I compare two or three approaches before committing to one.",
    },
    {
      title: "Implement in small steps",
      body: "Feature branches, small commits and focused pull requests. AI assistance speeds up boilerplate and refactors; design decisions stay mine.",
    },
    {
      title: "Test and debug",
      body: "Tests come with the change, not after it. I make tests fail first when fixing bugs, and I read generated tests critically — a test that cannot fail proves nothing.",
    },
    {
      title: "Review and document",
      body: "I review my own diff before asking anyone else to, respond to review feedback, and leave READMEs and docs that let the next person continue without asking me.",
    },
  ],
  tools: [
    { name: "Claude Code", role: "Agentic coding in the terminal: repository exploration, multi-file changes, running tests and fixing failures." },
    { name: "Cursor", role: "AI-native editor for in-context edits, refactors and code navigation." },
    { name: "Kiro", role: "Spec-driven development: turning requirements into a design and task list before coding." },
    { name: "Windsurf / Antigravity", role: "Alternative agentic IDEs I use to compare approaches on the same problem." },
    { name: "ChatGPT & Claude", role: "Thinking partners for design trade-offs, explaining unfamiliar concepts and drafting documentation." },
    { name: "n8n", role: "Workflow automation for connecting services and prototyping AI agents without boilerplate." },
  ],
  principles: [
    "I review every AI-generated change before it is committed.",
    "Secrets live in environment variables — never in prompts, code or commits.",
    "I check new dependencies before adding them.",
    "Generated tests are validated: they must fail when the behaviour is wrong.",
    "I consider security implications of generated code, especially around input handling and auth.",
    "Confidential project data and private code stay out of third-party tools unless the team has approved it.",
  ],
  git: [
    "Feature branches named for the change, rebased or merged cleanly.",
    "Pull requests with a clear description, linked issue and test evidence.",
    "CI with GitHub Actions: lint, type-check and tests on every push.",
  ],
} as const;
