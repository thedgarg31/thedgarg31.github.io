# SEO

- **Titles**: `"<Page> | Daksh Garg"` via the layout title template; home uses `site.title`.
- **Descriptions**: one per page, written for humans, 120–160 characters.
- **Canonical URLs**: `alternates.canonical` on every page, resolved against `metadataBase` (`site.url`).
- **Open Graph / Twitter**: `public/images/og.jpg` (1200×630) by default; case studies use their cover image.
- **Structured data**: JSON-LD `Person` in the layout (name, job title, alumniOf, sameAs → GitHub, LinkedIn, LeetCode).
- **Sitemap**: `src/app/sitemap.ts` → `/sitemap.xml` (all pages and case studies). **Robots**: `src/app/robots.ts`.
- **Semantics**: one `<h1>` per page, ordered headings, descriptive link text.

After deploying: add the site in Google Search Console, submit `/sitemap.xml`, and link the site from GitHub and LinkedIn (backlinks help the name query "Daksh Garg").
