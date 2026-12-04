import type { Metadata } from "next";
import { Download, Mail } from "lucide-react";
import { site, socials } from "@/content/site";
import { ButtonLink, LinkPill, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Daksh Garg about software engineering, applied AI and robotics work, collaborations and opportunities.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk." lead="Questions about my work, an opportunity or a collaboration — email is the quickest way to reach me." />
      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-bg-elevated p-8">
            <h2 className="text-lg font-semibold text-fg">Email is fastest</h2>
            <p className="mt-2 text-fg-muted">I usually reply within a day.</p>
            <a href={`mailto:${site.email}`} className="mt-5 inline-flex items-center gap-2 font-mono text-accent hover:underline">
              <Mail aria-hidden className="size-4" /> {site.email}
            </a>
            <div className="mt-6">
              <ButtonLink href={site.resume} download>
                <Download aria-hidden className="size-4" /> Download résumé (PDF)
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-2xl border border-border p-8">
            <h2 className="text-lg font-semibold text-fg">Elsewhere</h2>
            <p className="mt-2 text-fg-muted">Code, writing and professional updates.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socials.map((s) => (
                <LinkPill key={s.href} link={s} />
              ))}
            </div>
            <p className="mt-6 text-sm text-fg-subtle">Based in {site.location}.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
