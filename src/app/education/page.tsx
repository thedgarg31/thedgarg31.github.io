import type { Metadata } from "next";
import { certifications, education } from "@/content/profile";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Education & Certifications",
  description: "B.Tech in Computer Science (Data Science) at Amity University and BS in Data Science and Applications at IIT Madras, plus certifications.",
  alternates: { canonical: "/education/" },
};

export default function EducationPage() {
  return (
    <>
      <PageHeader eyebrow="Education" title="Two degrees in parallel." lead="A full-time B.Tech alongside IIT Madras's online BS in Data Science and Applications." />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <li key={e.institution} className="rounded-xl border border-border bg-bg-elevated p-6">
              <p className="font-mono text-xs text-fg-subtle">{e.period}</p>
              <h2 className="mt-2 text-lg font-semibold text-fg">{e.institution}</h2>
              <p className="text-fg-muted">{e.programme}</p>
              <p className="mt-3 text-sm text-accent">{e.status}</p>
              {e.details.map((d) => (
                <p key={d} className="mt-3 text-sm leading-relaxed text-fg-muted">{d}</p>
              ))}
              {e.href && (
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-accent hover:underline">
                  About the programme<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="Certifications" title="Programmes and courses" className="border-t border-border">
        <ul className="divide-y divide-border rounded-xl border border-border">
          {certifications.map((c) => (
            <li key={c.title} className="grid gap-2 p-5 sm:grid-cols-[1fr_auto]">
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
              <p className="font-mono text-xs text-fg-subtle sm:text-right">{c.date}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
