import Link from "next/link";
import { nav, site, socials } from "@/content/site";
import { Container, LinkPill } from "./ui";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-display text-2xl text-fg">Let&apos;s build something reliable.</p>
          <p className="mt-2 max-w-md text-sm text-fg-muted">{site.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {socials.map((s) => (
              <LinkPill key={s.href} link={s} />
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-fg-muted hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
            {[
              { href: "/education/", label: "Education" },
              { href: "/workflow/", label: "Workflow" },
            ].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-fg-muted hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-border py-6 text-xs text-fg-subtle sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. Built with Next.js and TypeScript.</p>
        <p>
          <a href="https://github.com/thedgarg31/thedgarg31.github.io" className="hover:text-fg" target="_blank" rel="noopener noreferrer">
            Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Container>
    </footer>
  );
}
