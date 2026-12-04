import type { Metadata } from "next";
import { skillGroups } from "@/content/profile";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Skills",
  description: "Languages, AI/ML, robotics, backend, frontend, data and DevOps skills — each tied to the project where it was used.",
  alternates: { canonical: "/skills/" },
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Tools I have used to ship real work."
        lead="No percentage bars. Each skill notes where I used it, so you can check the evidence."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((g) => (
            <section key={g.id} aria-labelledby={`skills-${g.id}`} className="rounded-xl border border-border bg-bg-elevated p-6">
              <h2 id={`skills-${g.id}`} className="text-lg font-semibold text-fg">{g.title}</h2>
              <p className="mt-1 text-sm text-fg-muted">{g.description}</p>
              <ul className="mt-5 divide-y divide-border">
                {g.items.map((s) => (
                  <li key={s.name} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <span className="text-sm text-fg">{s.name}</span>
                    {s.note && <span className="text-xs text-fg-subtle sm:text-right">{s.note}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
