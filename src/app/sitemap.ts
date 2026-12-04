import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/projects/", "/experience/", "/research/", "/skills/", "/education/", "/certifications/", "/workflow/", "/about/", "/contact/"];
  const caseStudies = projects.filter((p) => p.slug !== "vision-guided-grasping").map((p) => `/projects/${p.slug}/`);
  return [...pages, ...caseStudies].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/projects/") && path !== "/projects/" ? 0.7 : 0.8,
  }));
}
