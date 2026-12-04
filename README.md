# Daksh Garg — Portfolio

Personal portfolio of **Daksh Garg**: software engineering, applied AI and robotics.

**Live site:** https://thedgarg31.github.io &nbsp;·&nbsp; **GitHub:** [@thedgarg31](https://github.com/thedgarg31) &nbsp;·&nbsp; **LinkedIn:** [daksh-garg-a81a54287](https://www.linkedin.com/in/daksh-garg-a81a54287/)

A fast, accessible, statically exported Next.js site. Every professional fact on it lives in typed content files, so updating the site means editing data, not components.

---

## 1. Purpose

Give recruiters, hiring managers and research supervisors one place to see what I have built, how I built it and how to verify it — in under a minute for a skim, or in depth through case studies.

## 2. Audience

Recruiters and engineers hiring for **software engineering**, **AI/ML engineering** and **research** internships and graduate roles; faculty evaluating research experience.

## 3. Pages

| Route | Content |
| --- | --- |
| `/` | Hero, headline metrics, featured projects, research teaser, experience, open-source PRs |
| `/projects/` | All projects with category filters (AI/ML, Software Engineering, Backend, Robotics, Research, Web Development) |
| `/projects/[slug]/` | Case study: contribution, problem, architecture, testing, results, learnings, screenshots |
| `/research/` | EIU Vietnam robotics research: method, simulation results, hardware, lab gallery with lightbox |
| `/experience/` | Timeline of internships and open-source work |
| `/skills/` | Skills grouped by area, each tied to where it was used |
| `/education/` | Amity University, IIT Madras and certifications |
| `/workflow/` | Engineering process and responsible AI-assisted development |
| `/about/`, `/contact/` | Background, focus areas, contact links and résumé |

## 4. Features

- Dark editorial design with a persistent light theme (no flash on load)
- Filterable project grid; accessible image lightbox (native `<dialog>`, keyboard navigation, focus return)
- Résumé download, per-page metadata, Open Graph image, JSON-LD `Person`, sitemap and robots
- Fully static: no server, no tracking, no cookies

## 5. Tech stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · lucide-react · Playwright · axe-core · GitHub Actions · GitHub Pages.

## 6. Architecture (short)

`src/content/*.ts` (typed data) → server components in `src/app/**/page.tsx` → static HTML in `out/`. Only three small client components exist: the header (menu + theme toggle), the project filter and the gallery. Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## 7. Folder structure

```
src/
  app/            routes, layout, sitemap.ts, robots.ts, globals.css (design tokens)
  components/     ui.tsx (primitives), site-header, site-footer, project-card,
                  project-filter, experience-item, gallery
  content/        types.ts, site.ts, experience.ts, projects.ts, research.ts,
                  profile.ts (skills, education, certifications), workflow.ts
public/
  images/         eiu/, projects/, profile/, og.jpg
  resume/         Daksh_Garg_Resume.pdf
tests/            site.spec.ts (Playwright + axe)
docs/             project documentation
```

## 8. Prerequisites

Node.js 22+ and npm 10+. Windows, macOS or Linux.

## 9. Install

```bash
npm ci
```

## 10. Run locally

```bash
npm run dev        # http://localhost:3000
```

## 11. Environment variables

None. The site has no secrets and no runtime configuration. The canonical URL is `site.url` in `src/content/site.ts`.

## 12. Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint (Next.js + React hooks rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Playwright end-to-end + accessibility tests against `out/` |
| `npm run check` | All of the above, in order |

## 13. Build

```bash
npm run build      # writes out/
npx serve out      # preview the exact production output
```

## 14. Testing

146 Playwright checks across desktop and mobile viewports: every route returns 200 with one `<h1>`, title, description and canonical link; no console errors; every image loads with alt text; internal links resolve; no serious or critical axe (WCAG 2.1 AA) violations; résumé, sitemap and robots are served; filter, theme toggle and lightbox behave. See [docs/TESTING.md](docs/TESTING.md).

## 15. Deployment

Push to `main` → GitHub Actions runs lint, typecheck, build and tests → deploys `out/` to GitHub Pages. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## 16. Updating content

Edit the relevant file in `src/content/`. TypeScript will flag missing fields. See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## 17. Adding a project

Append a `Project` object to `src/content/projects.ts` (set `featured: true` to show it on the home page). The case-study page, sitemap entry and filter category are generated automatically.

## 18. Adding experience

Append an `Experience` object to `src/content/experience.ts`. Use `detailHref` to link to a case study.

## 19. Adding research

Research content lives in `src/content/research.ts`. Keep `status` accurate: the manuscript is **in preparation, not published**.

## 20. Adding certifications

Append to `certifications` in `src/content/profile.ts`. Set `verifyUrl` only if a real verification link exists.

## 21. Updating the résumé

Replace `public/resume/Daksh_Garg_Resume.pdf` (keep the file name) and rebuild.

## 22. Replacing images

Follow [docs/ASSET_GUIDE.md](docs/ASSET_GUIDE.md): compressed JPEG, real dimensions in content, descriptive alt text, no identifiable third parties without permission.

## 23. Changing colours and fonts

Colour tokens are CSS variables at the top of `src/app/globals.css` (dark and light). Fonts are loaded in `src/app/layout.tsx`. See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## 24. SEO

Per-page titles, descriptions and canonicals; Open Graph/Twitter cards; JSON-LD; sitemap and robots. See [docs/SEO.md](docs/SEO.md).

## 25. Accessibility

Semantic landmarks, skip link, one `<h1>` per page, visible focus styles, AA contrast in both themes, `aria-pressed` filters, accessible dialog, reduced-motion support — verified by axe in CI.

## 26. Performance

Static HTML, system-free font loading via `next/font`, three small client components, pre-sized JPEGs, lazy-loaded images below the fold.

## 27. Security

No backend, forms, secrets or third-party scripts. External links use `rel="noopener noreferrer"`. See [docs/SECURITY.md](docs/SECURITY.md).

## 28. Troubleshooting

| Problem | Fix |
| --- | --- |
| `Filename too long` on Windows | `git config --global core.longpaths true`, or clone to a short path |
| Tests fail with "connection refused" | Run `npm run build` first — tests serve `out/` |
| A new page 404s on GitHub Pages | Routes need a trailing slash; links should be `/page/` |
| Theme flickers | Keep the inline theme script in `layout.tsx` `<head>` |

## 29. Maintenance

See [docs/MAINTENANCE.md](docs/MAINTENANCE.md) for the update checklist (each internship, publication or certificate).

## 30. Licence and content ownership

Code: MIT. Written content, photographs, research figures and the résumé are © Daksh Garg and may not be reused without permission.
