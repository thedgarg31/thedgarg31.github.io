import type { Metadata } from "next";
import { Award, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/content/profile";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Certifications and recognition for Daksh Garg — Amazon ML Summer School 2025, KOSME Korea Business Culture, NPTEL and IIT courses in AI and data science, and DSA in C++.",
  alternates: { canonical: "/certifications/" },
};

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications"
        title="Courses, programmes and recognition."
        lead="What I have studied outside the degree syllabus, and where my work has been recognised."
      />
      <Section eyebrow="Recognition" title="Highlights">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <li key={a.title} className="bg-bg-elevated p-6">
              <Award aria-hidden className="size-5 text-accent" />
              <p className="mt-3 font-semibold text-fg">{a.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{a.detail}</p>
              <p className="mt-3 font-mono text-xs text-fg-subtle">{a.year}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="Certifications" title="Programmes and courses" className="border-t border-border">
        <ul className="divide-y divide-border rounded-xl border border-border">
          {certifications.map((c) => (
            <li key={c.title} className="grid gap-2 p-5 sm:grid-cols-[auto_1fr_auto] sm:gap-4">
              <BadgeCheck aria-hidden className="hidden size-5 text-accent sm:block" />
              <div>
                <h3 className="font-medium text-fg">{c.title}</h3>
                <p className="text-sm text-fg-muted">{c.issuer}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-subtle">{c.description}</p>
                {c.verifyUrl && (
                  <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-accent hover:underline">
                    Verify<span className="sr-only"> {c.title} (opens in a new tab)</span>
                  </a>
                )}
              </div>
              {c.date && <p className="font-mono text-xs text-fg-subtle sm:text-right">{c.date}</p>}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
