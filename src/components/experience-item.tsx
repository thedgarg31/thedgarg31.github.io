import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Experience } from "@/content/types";
import { LinkPill, Rich, TechList } from "./ui";

export function ExperienceItem({ item, compact = false }: { item: Experience; compact?: boolean }) {
  return (
    <li className="relative border-l border-border pb-12 pl-8 last:pb-0">
      <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-accent bg-bg" />
      <p className="font-mono text-xs text-fg-subtle">
        {item.start} — {item.end} · {item.location} · {item.mode}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-fg">{item.role}</h3>
      <p className="mt-0.5 text-fg-muted">
        {item.organisation}
        {item.organisationNote && <span className="text-fg-subtle"> · {item.organisationNote}</span>}
      </p>
      <p className="mt-4 max-w-3xl leading-relaxed text-fg-muted">{item.summary}</p>
      {!compact && (
        <>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-muted marker:text-fg-subtle">
            {item.highlights.map((h) => (
              <li key={h}>
                <Rich text={h} />
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <TechList items={item.stack} />
          </div>
          {item.links && item.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.links.map((l) => (
                <LinkPill key={l.href} link={l} />
              ))}
            </div>
          )}
        </>
      )}
      {item.detailHref && (
        <Link href={item.detailHref} className="mt-5 inline-flex items-center gap-1 text-sm text-accent hover:underline">
          {item.detailHref.startsWith("/research") ? "Read the research write-up" : "Read the case study"}
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      )}
    </li>
  );
}
