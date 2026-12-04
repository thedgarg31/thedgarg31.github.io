import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { Container, Eyebrow, LinkPill, MetricGrid, TechList } from "@/components/ui";
import { Gallery } from "@/components/gallery";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}/` },
    openGraph: { title: project.title, description: project.tagline, images: project.cover ? [project.cover.src] : undefined },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article>
      <header className="relative border-b border-border">
        <div aria-hidden className="grid-backdrop absolute inset-0" />
        <Container className="relative pb-12 pt-12 sm:pt-16">
          <Link href="/projects/" className="inline-flex items-center gap-1 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft aria-hidden className="size-3.5" /> All projects
          </Link>
          <div className="mt-8">
            <Eyebrow>{project.context}</Eyebrow>
            <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] text-fg sm:text-6xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{project.tagline}</p>
          </div>
          <dl className="mt-8 grid max-w-3xl gap-6 text-sm sm:grid-cols-3">
            {project.period && (
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Period</dt>
                <dd className="mt-1 text-fg">{project.period}</dd>
              </div>
            )}
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Team</dt>
              <dd className="mt-1 text-fg">{project.team === "solo" ? "Solo project" : "Team project"}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Categories</dt>
              <dd className="mt-1 text-fg">{project.categories.join(" · ")}</dd>
            </div>
          </dl>
          {project.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {project.links.map((l) => (
                <LinkPill key={l.href} link={l} />
              ))}
            </div>
          )}
        </Container>
      </header>

      {project.cover && (
        <Container className="pt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-bg-sunken">
            <Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="(min-width: 1152px) 1088px, 100vw" className="object-cover" />
          </div>
        </Container>
      )}

      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_280px]">
        <div className="max-w-3xl space-y-12">
          {project.metrics && project.metrics.length > 0 && (
            <section aria-labelledby="results">
              <h2 id="results" className="sr-only">Key results</h2>
              <MetricGrid metrics={project.metrics} columns={project.metrics.length >= 4 ? 4 : 2} />
            </section>
          )}

          <section aria-labelledby="contribution">
            <h2 id="contribution" className="font-display text-2xl text-fg sm:text-3xl">My contribution</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-fg-muted marker:text-fg-subtle">
              {project.myContribution.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          {project.sections.map((s) => (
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

          {project.gallery && project.gallery.length > 0 && (
            <section aria-labelledby="screens">
              <h2 id="screens" className="font-display text-2xl text-fg sm:text-3xl">Screens</h2>
              <div className="mt-6">
                <Gallery images={project.gallery} label={`${project.title} screenshots`} />
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Stack</h2>
          <div className="mt-3">
            <TechList items={project.stack} />
          </div>
        </aside>
      </Container>
    </article>
  );
}
