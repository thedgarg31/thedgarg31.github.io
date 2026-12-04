import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { PageHeader, Section } from "@/components/ui";
import { ProjectFilter } from "@/components/project-filter";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software engineering, AI/ML, robotics and research projects by Daksh Garg — each with a case study of what was built, how it was tested and what was learned.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I have built, and how."
        lead="Each case study separates my own contribution from team work, and every number links back to a test, a report or a repository."
      />
      <Section>
        <ProjectFilter projects={projects} />
      </Section>
    </>
  );
}
