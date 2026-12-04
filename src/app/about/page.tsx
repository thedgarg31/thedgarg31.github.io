import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { site } from "@/content/site";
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
              At WINNIIO AB in Sweden I worked on the LifeAtlas platform&apos;s recommendation engine, grew its test suite from 21 to 164
              tests and finished second in a cohort of 32 interns. At Eastern International University in Vietnam I spent two months in a
              robotics lab building the perception and control pipeline for a 7-DOF collaborative arm — RealSense depth, YOLO detection,
              hand–eye calibration, ROS2 and reinforcement learning.
            </p>
            <p>
              Across both, what I enjoy most is the part between the idea and the working system: reading an unfamiliar codebase, finding
              where it breaks, and leaving it better tested and documented than I found it. I also contribute to open source and have had
              pull requests merged into several projects.
            </p>
            <p>
              I&apos;m looking for software engineering, AI/ML engineering and research roles where correctness, performance and clear
              engineering matter.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={site.resume} download variant="primary">
                <Download aria-hidden className="size-4" /> Download résumé
              </ButtonLink>
              <ButtonLink href="/contact/">Get in touch</ButtonLink>
            </div>
          </div>
          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
              <Image
                src="/images/eiu/daksh-eiu-lab.jpg"
                alt="Daksh Garg in the EIU robotics lab"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="text-xs text-fg-subtle">In the robotics lab at Eastern International University, Vietnam, 2026.</p>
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
    </>
  );
}
