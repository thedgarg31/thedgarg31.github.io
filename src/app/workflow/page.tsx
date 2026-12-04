import type { Metadata } from "next";
import { workflow } from "@/content/workflow";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Engineering workflow",
  description: "How Daksh Garg plans, builds, tests and reviews software — including responsible use of AI development tools.",
  alternates: { canonical: "/workflow/" },
};

export default function WorkflowPage() {
  return (
    <>
      <PageHeader eyebrow="Engineering workflow" title="AI-assisted, engineer-owned." lead={workflow.intro} />
      <Section eyebrow="Process" title="From unfamiliar codebase to merged change">
        <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-5">
          {workflow.stages.map((s, i) => (
            <li key={s.title} className="bg-bg-elevated p-5">
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-2 font-medium text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section eyebrow="Tools" title="What each tool is for" className="border-t border-border">
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workflow.tools.map((t) => (
            <div key={t.name} className="rounded-xl border border-border p-5">
              <dt className="font-medium text-fg">{t.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-fg-muted">{t.role}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section eyebrow="Principles" title="Responsible AI-assisted development" className="border-t border-border">
        <div className="grid gap-10 md:grid-cols-2">
          <ul className="space-y-3">
            {workflow.principles.map((p) => (
              <li key={p} className="flex gap-3 leading-relaxed text-fg-muted">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Git and review</h3>
            <ul className="mt-4 space-y-3">
              {workflow.git.map((g) => (
                <li key={g} className="flex gap-3 leading-relaxed text-fg-muted">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
