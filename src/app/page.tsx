import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Download } from "lucide-react";
import { highlights, site, socials } from "@/content/site";
import { experience } from "@/content/experience";
import { featuredProjects, openSource } from "@/content/projects";
import { research } from "@/content/research";
import { certifications } from "@/content/profile";
import { ButtonLink, Container, Eyebrow, LinkPill, MetricGrid, Rich, Section } from "@/components/ui";
import { ProjectCard } from "@/components/project-card";
import { ExperienceItem } from "@/components/experience-item";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="grid-backdrop absolute inset-0" />
        <Container className="relative grid items-center gap-12 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr]">
          <div className="animate-fade-up">
            <Eyebrow>{site.role}</Eyebrow>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-fg sm:text-7xl lg:text-[5.25rem]">{site.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
              <Rich text={site.intro} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/projects/" variant="primary">
                View projects <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href={site.resume} download>
                <Download aria-hidden className="size-4" /> Download résumé
              </ButtonLink>
              <ButtonLink href="/contact/">Contact</ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map((s) => (
                <LinkPill key={s.href} link={s} />
              ))}
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:120ms] lg:max-w-none">
            <div aria-hidden className="absolute -bottom-3 -right-3 size-full border border-accent" />
            <div className="relative aspect-[4/5] overflow-hidden border border-fg/30 bg-bg-sunken">
              <Image
                src="/images/profile/daksh-hero.jpg"
                alt="Daksh Garg in the robotics lab at Eastern International University, Vietnam"
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 80vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-5 font-mono text-[11px] text-fg-subtle">
              Eastern International University, Vietnam, 2026
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Proof */}
      <Section eyebrow="01 · Numbers" title="A few numbers, with context.">
        <MetricGrid metrics={highlights} />
      </Section>

      {/* Featured projects */}
      <Section
        eyebrow="02 · Work"
        title="Selected projects."
        lead="Each one has tests, documentation and a plain account of which parts I built."
        className="border-t border-border"
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <li key={p.slug}>
              <ProjectCard project={p} priority={i < 3} />
            </li>
          ))}
        </ul>
        <Link href="/projects/" className="mt-8 inline-flex items-center gap-1 text-sm text-accent hover:underline">
          All projects <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </Section>

      {/* Research teaser */}
      <section className="border-t border-border bg-bg-sunken py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[4/5] max-h-[520px] overflow-hidden rounded-2xl border border-border">
            <Image src={research.hero.src} alt={research.hero.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div>
            <Eyebrow>Research · {research.period}</Eyebrow>
            <h2 className="mt-3 font-display text-3xl leading-tight text-fg sm:text-4xl">{research.title}</h2>
            <p className="mt-4 leading-relaxed text-fg-muted">{research.summary}</p>
            <p className="mt-3 text-sm text-fg-subtle">{research.status}</p>
            <div className="mt-6">
              <ButtonLink href="/research/" variant="primary">
                Read the research <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Experience */}
      <Section eyebrow="03 · Experience" title="Experience." className="border-t border-border">
        <ol>
          {experience.map((e) => (
            <ExperienceItem key={e.id} item={e} compact />
          ))}
        </ol>
      </Section>

      {/* Open source */}
      <Section
        eyebrow="04 · Open source"
        title={`${openSource.length} merged pull requests in other people's codebases.`}
        lead="Reading unfamiliar code, matching its conventions and getting changes reviewed and merged."
        className="border-t border-border"
      >
        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {openSource.map((c) => (
            <li key={c.prUrl} className="bg-bg-elevated p-5">
              <a href={c.prUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <p className="font-mono text-xs text-fg-subtle">{c.repo}</p>
                <p className="mt-1 font-medium text-fg group-hover:text-accent">{c.title}</p>
                <p className="mt-1 text-sm text-fg-muted">{c.summary}</p>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Certifications */}
      <Section
        eyebrow="05 · Learning"
        title="Courses and programmes."
        lead="Selected programmes and courses — Amazon, IIT, NPTEL and KOSME."
        className="border-t border-border"
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications
            .filter((c) => c.highlight)
            .map((c) => (
              <li key={c.title} className="flex gap-3 rounded-xl border border-border bg-bg-elevated p-5">
                <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium text-fg">{c.title}</p>
                  <p className="mt-1 text-sm text-fg-muted">
                    {c.issuer}
                    {c.date && <span className="text-fg-subtle"> · {c.date}</span>}
                  </p>
                </div>
              </li>
            ))}
        </ul>
        <Link href="/certifications/" className="mt-8 inline-flex items-center gap-1 text-sm text-accent hover:underline">
          All certifications and recognition <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </Section>

      {/* CTA */}
      <Section className="border-t border-border">
        <div className="border-t-2 border-fg pt-10">
          <h2 className="max-w-2xl font-display text-3xl leading-tight text-fg sm:text-4xl">
            If you are working on something like this, I would like to hear about it.
          </h2>
          <p className="mt-4 max-w-2xl text-fg-muted">
            I&apos;d be glad to talk about software engineering, applied AI or robotics work. My résumé has the short version.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${site.email}`} variant="primary">
              Email me
            </ButtonLink>
            <ButtonLink href={site.resume} download>
              <Download aria-hidden className="size-4" /> Résumé (PDF)
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
