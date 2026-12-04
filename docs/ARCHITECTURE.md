# Architecture

## Overview
```
src/content/*.ts  ──►  src/app/**/page.tsx (server components)  ──►  next build (output: "export")  ──►  out/*.html  ──►  GitHub Pages
        ▲                         │
   types.ts                       └── src/components/* (3 client islands)
```

## Decisions
| Decision | Why |
| --- | --- |
| Static export (`output: "export"`) | Free hosting on GitHub Pages, no server to secure, instant loads. |
| `trailingSlash: true` | Each route becomes `route/index.html`, which Pages serves without rewrites. |
| `images.unoptimized` | No image server in a static export; images are pre-sized JPEGs instead. |
| Typed content files instead of a CMS/MDX | Facts are few and change rarely; TypeScript catches missing fields; no build-time parsing. |
| Server components by default | Ship almost no JavaScript. Client components: `site-header.tsx` (menu, theme), `project-filter.tsx`, `gallery.tsx`. |
| Native `<dialog>` for the lightbox | Focus trapping, Escape and backdrop come from the browser. |
| Theme via `data-theme` on `<html>` + inline head script | No flash of the wrong theme; `useSyncExternalStore` keeps the toggle in sync. |

## Routing
- Static routes: `/`, `/projects/`, `/research/`, `/experience/`, `/skills/`, `/education/`, `/workflow/`, `/about/`, `/contact/`.
- Dynamic: `/projects/[slug]/` with `generateStaticParams` over `projects` and `dynamicParams = false`.
- The `vision-guided-grasping` card links to `/research/` (the full write-up); its generated case-study page still exists for direct links.
- `sitemap.ts` and `robots.ts` use `dynamic = "force-static"`.

## Next.js version notes
This project uses Next.js 16.5. `PageProps<'/route'>` and `LayoutProps<'/'>` are global, generated types; `params` is a Promise. `cacheComponents` and `partialPrefetching` are not compatible with static export and are disabled.
