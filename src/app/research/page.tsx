import type { Metadata } from "next";
import Image from "next/image";
import { research } from "@/content/research";
import { ButtonLink, Container, Eyebrow, MetricGrid, Section } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { GitHubIcon } from "@/components/ui";

export const metadata: Metadata = {
  title: "Research — Vision-guided robotic manipulation",
  description:
    "Research internship at Eastern International University, Vietnam: YOLO11 + RealSense perception, hand–eye calibration, ROS2 Humble and Soft Actor-Critic reaching on a 7-DOF Kassow KR0810 arm.",
  alternates: { canonical: "/research/" },
  openGraph: { images: [research.hero.src] },
};

export default function ResearchPage() {
  return (
    <article>
      <header className="relative border-b border-border">
        <div aria-hidden className="grid-backdrop absolute inset-0" />
        <Container className="relative grid gap-10 pb-14 pt-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Eyebrow>Research internship · {research.period}</Eyebrow>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] text-fg sm:text-5xl">{research.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{research.summary}</p>
            <dl className="mt-8 grid gap-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Institution</dt>
                <dd className="mt-1 text-fg">{research.institution}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Home institution</dt>
                <dd className="mt-1 text-fg">{research.partner}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Supervisor</dt>
                <dd className="mt-1 text-fg">{research.supervisor}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Team</dt>
                <dd className="mt-1 text-fg">{research.team}</dd>
              </div>
            </dl>
            <p className="mt-6 inline-block rounded-md border border-border bg-bg-elevated px-3 py-1.5 text-sm text-fg-muted">
              {research.status}
            </p>
            <div className="mt-6">
              <ButtonLink href={research.codeUrl} external>
                <GitHubIcon /> Code and documentation
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto aspect-[9/14] w-full max-w-xs overflow-hidden rounded-2xl border border-border">
            <Image src={research.hero.src} alt={research.hero.alt} fill priority sizes="320px" className="object-cover" />
          </div>
        </Container>
      </header>

      <Section eyebrow="Results" title="What the system achieved" lead="All figures below are from MuJoCo simulation, as reported in the internship research report.">
        <MetricGrid metrics={research.metrics} />
      </Section>

      <Section eyebrow="Hardware" title="The workcell" className="border-t border-border">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {research.hardware.map((h) => (
            <li key={h.name} className="bg-bg-elevated p-5">
              <p className="font-medium text-fg">{h.name}</p>
              <p className="mt-1 text-sm text-fg-muted">{h.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-t border-border py-16 sm:py-20">
        <Container className="max-w-3xl space-y-12">
          {research.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl text-fg sm:text-3xl">{s.heading}</h2>
              {s.body?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-fg-muted">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-fg-muted marker:text-fg-subtle">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </Container>
      </section>

      <Section eyebrow="Gallery" title="Lab, simulation and system figures" className="border-t border-border">
        <Gallery images={research.gallery} label="Research gallery" />
      </Section>
    </article>
  );
}
