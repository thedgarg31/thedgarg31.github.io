import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, GitPullRequest, Mail, CirclePlay } from "lucide-react";
import type { ExternalLink, Metric } from "@/content/types";

/** Page-width wrapper with consistent horizontal padding. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/**
 * Renders a content string with **double-asterisk** spans as emphasised text,
 * so key numbers and outcomes stand out without hard-coding markup in content files.
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-fg">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Small mono label above headings. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-3 font-mono text-xs tracking-wide text-fg-subtle"><span aria-hidden className="h-px w-8 bg-accent" />{children}</p>;
}

/** Standard section with eyebrow, title and optional lead paragraph. */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-20 ${className}`}>
      <Container>
        {(eyebrow || title) && (
          <header className="mb-10 max-w-3xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && <h2 className="mt-4 font-display text-4xl leading-[1.05] text-fg sm:text-5xl">{title}</h2>}
            {lead && <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{lead}</p>}
          </header>
        )}
        {children}
      </Container>
    </section>
  );
}

/** Page title block used at the top of inner pages. */
export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="relative border-b border-border">
      <div aria-hidden className="grid-backdrop absolute inset-0" />
      <Container className="relative pb-12 pt-16 sm:pb-16 sm:pt-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] text-fg sm:text-6xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{lead}</p>}
      </Container>
    </div>
  );
}

export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-bg-elevated px-2 py-0.5 font-mono text-[11px] text-fg-muted">
      {children}
    </span>
  );
}

export function TechList({ items, label = "Technologies" }: { items: readonly string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t}>
          <TechBadge>{t}</TechBadge>
        </li>
      ))}
    </ul>
  );
}

export function MetricGrid({ metrics, columns = 4 }: { metrics: readonly Metric[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <dl className={`grid grid-cols-2 gap-y-8 border-y border-fg/30 py-8 ${cols}`}>
      {metrics.map((m) => (
        <div key={m.label} className="border-l border-border-strong px-5 first:border-l-0 first:pl-0 sm:[&:nth-child(2n+1)]:border-l-0 lg:[&:nth-child(2n+1)]:border-l lg:first:border-l-0">
          <dt className="sr-only">{m.label}</dt>
          <dd>
            <span className="block font-display text-5xl tabular-nums text-fg">{m.value}</span>
            <span className="mt-1 block text-sm text-fg-muted">{m.label}</span>
            {m.note && <span className="mt-1 block text-xs text-fg-subtle">{m.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Brand icons (lucide no longer ships brand marks). */
export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function LinkIcon({ kind }: { kind?: ExternalLink["kind"] }) {
  switch (kind) {
    case "github":
      return <GitHubIcon className="size-3.5" />;
    case "linkedin":
      return <LinkedInIcon className="size-3.5" />;
    case "email":
      return <Mail aria-hidden className="size-3.5" />;
    case "pr":
      return <GitPullRequest aria-hidden className="size-3.5" />;
    case "demo":
      return <CirclePlay aria-hidden className="size-3.5" />;
    default:
      return <ArrowUpRight aria-hidden className="size-3.5" />;
  }
}

/** External link pill. Opens in a new tab with rel=noopener. */
export function LinkPill({ link }: { link: ExternalLink }) {
  const external = /^https?:/.test(link.href);
  return (
    <a
      href={link.href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-sm text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
    >
      <LinkIcon kind={link.kind} />
      {link.label}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

type ButtonProps = { href: string; children: ReactNode; variant?: "primary" | "secondary"; download?: boolean; external?: boolean };

export function ButtonLink({ href, children, variant = "secondary", download, external }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-fg text-bg hover:bg-accent hover:text-accent-fg"
      : "border border-fg/40 text-fg hover:border-fg hover:bg-bg-sunken";
  if (download || external || /^(https?:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={`${base} ${styles}`}
        {...(download ? { download: "" } : {})}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
