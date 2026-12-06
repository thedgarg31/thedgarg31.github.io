import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { TechList } from "./ui";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const href = project.slug === "vision-guided-grasping" ? "/research/" : `/projects/${project.slug}/`;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-bg-elevated transition-colors hover:border-border-strong">
      {project.cover && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-bg-sunken">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">{project.context}</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-fg">
          <Link href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{project.tagline}</p>
        {project.team !== "solo" && project.contributionSummary && (
          <p className="mt-3 border-l-2 border-border-strong pl-3 text-xs leading-relaxed text-fg-muted">
            <span className="font-medium text-fg">Team project. My part:</span> {project.contributionSummary}
          </p>
        )}
        <div className="mt-4">
          <TechList items={project.stack.slice(0, 5)} />
        </div>
        <p className="mt-4 inline-flex items-center gap-1 text-sm text-accent">
          Read case study <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </p>
      </div>
    </article>
  );
}
