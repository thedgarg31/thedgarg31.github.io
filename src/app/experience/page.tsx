import type { Metadata } from "next";
import { experience } from "@/content/experience";
import { PageHeader, Section } from "@/components/ui";
import { ExperienceItem } from "@/components/experience-item";

export const metadata: Metadata = {
  title: "Experience",
  description: "Software engineering internship at WINNIIO AB (Sweden), robotics research internship at EIU (Vietnam) and open-source contributions.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Internships, research and open source."
        lead="An international software internship, an on-site robotics research internship and merged contributions to other teams' codebases."
      />
      <Section>
        <ol>
          {experience.map((e) => (
            <ExperienceItem key={e.id} item={e} />
          ))}
        </ol>
      </Section>
    </>
  );
}
