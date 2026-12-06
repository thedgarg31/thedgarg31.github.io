import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { site } from "@/content/site";
import { languages } from "@/content/profile";
import { ButtonLink, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "About Daksh Garg — Computer Science (Data Science) student at Amity University and IIT Madras working across software engineering, applied AI and robotics.",
  alternates: { canonical: "/about/" },
};

const focus = [
  {
    title: "Software engineering",
    body: "Backend services that fail predictably: typed APIs, input validation, tests that run in CI, and code that other people can pick up.",
  },
  {
    title: "Applied AI and LLM systems",
    body: "Agent pipelines, retrieval and recommendation logic, and machine-learning models that are evaluated honestly rather than demoed once.",
  },
  {
    title: "Robotics and perception",
    body: "Connecting cameras, models and robot controllers — calibration, coordinate frames and the messy details between a detection and a grasp.",
  },
  {
    title: "Systems and performance",
    body: "Growing interest in low-latency systems and data structures — the foundations behind trading infrastructure and high-throughput services.",
  },
];

const traits = [
  {
    title: "I ask why, not just how",
    body: "Before I change a system I want to know why it was built that way — I read the source, the docs and the failing test first.",
  },
  {
    title: "I leave code better than I found it",
    body: "More tests, clearer errors, written-down decisions. At WINNIIO that meant taking a suite from 21 to 164 tests while fixing real bugs.",
  },
  {
    title: "I am comfortable being new",
    body: "A robotics lab in Vietnam, a remote team in Sweden, maintainers reviewing my open-source PRs — each started with not knowing much and asking good questions.",
  },
  {
    title: "I am honest about who did what",
    body: "I say what I built, what the team built and what is still unfinished. Every number on this site is one I can explain in an interview.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="Engineer first. Curious about everything that makes systems reliable." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-fg-muted">
            <p>
              I&apos;m Daksh, a final-year B.Tech student in Computer Science (Data Science) at Amity University, Noida, studying for IIT
              Madras&apos;s BS in Data Science and Applications in parallel.
            </p>
            <p>
              At <strong className="font-semibold text-fg">WINNIIO AB</strong> in Sweden I worked on the LifeAtlas platform&apos;s
              recommendation engine, grew its test suite <strong className="font-semibold text-fg">from 21 to 164 tests</strong> and
              finished <strong className="font-semibold text-fg">second in a cohort of 32 interns</strong>. At{" "}
              <strong className="font-semibold text-fg">Eastern International University</strong> in Vietnam I spent two months in a
              robotics lab building the perception and control pipeline for a{" "}
              <strong className="font-semibold text-fg">7-DOF collaborative arm</strong> — RealSense depth, YOLO detection, hand–eye
              calibration, ROS2 and reinforcement learning.
            </p>
            <p>
              Across both, what I enjoy most is the part between the idea and the working system: reading an unfamiliar codebase, finding
              where it breaks, and leaving it better tested and documented than I found it. I also contribute to open source and have had
              pull requests merged into several projects.
            </p>
            <p>
              I do my best work where correctness, performance and clear engineering matter — and where I can keep learning from people
              who are better than me.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={site.resume} download variant="primary">
                <Download aria-hidden className="size-4" /> Download résumé
              </ButtonLink>
              <ButtonLink href="/contact/">Get in touch</ButtonLink>
            </div>
          </div>
          <div className="space-y-4">
            <div className="relative aspect-[4/5] max-w-sm overflow-hidden border border-fg/30">
              <Image
                src="/images/eiu/daksh-eiu-presenting.jpg"
                alt="Daksh Garg presenting his literature review to the research panel at Eastern International University"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="text-xs text-fg-subtle">Presenting the literature review at Eastern International University, Vietnam, 2026.</p>
          </div>
        </div>
      </Section>
      <Section eyebrow="Focus areas" title="What I work on" className="border-t border-border">
        <ul className="grid gap-5 sm:grid-cols-2">
          {focus.map((f) => (
            <li key={f.title} className="rounded-xl border border-border bg-bg-elevated p-6">
              <h3 className="font-medium text-fg">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{f.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="How I work" title="What you can expect from me" className="border-t border-border">
        <ul className="grid gap-5 sm:grid-cols-2">
          {traits.map((t) => (
            <li key={t.title} className="border-l-2 border-accent pl-5">
              <h3 className="font-medium text-fg">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="Beyond the code" title="Outside work" className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <p className="max-w-2xl text-lg leading-relaxed text-fg-muted">
            I play <strong className="font-semibold text-fg">chess</strong>, which is where I learnt to think a few moves ahead, and{" "}
            <strong className="font-semibold text-fg">guitar</strong>, which is where I learnt that practice beats talent. I read, go to the
            gym, and take any chance to <strong className="font-semibold text-fg">travel and trek</strong> — living and working in Vietnam
            for two months was as much an education as the robotics lab itself.
          </p>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Languages</h3>
            <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
              {languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <span className="font-medium text-fg">{l.name}</span>
                  <span className="text-fg-subtle">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
