# Testing

```bash
npm run lint        # ESLint (Next.js, React hooks rules)
npm run typecheck   # tsc --noEmit (strict)
npm run build       # static export; fails on type or route errors
npm test            # Playwright against out/ (serves it on :4173)
npm run check       # everything, in order
```

## What the Playwright suite (`tests/site.spec.ts`) covers
Run on **desktop Chrome** and **Pixel 7** viewports (146 checks):

- Every route (static pages + each project case study): HTTP 200, exactly one `<h1>`, title contains the name, meta description ≥ 50 chars, canonical link, **no console errors or page errors**.
- Every `<img>` has an `alt` attribute and actually loads (`naturalWidth > 0`).
- Every internal link on each page returns 200.
- **axe-core** WCAG 2.0/2.1 A and AA: zero serious or critical violations.
- Résumé PDF served with a PDF content type; sitemap and robots present.
- Project filter narrows the list and sets `aria-pressed`.
- Theme toggle switches and persists across reloads.
- Research lightbox opens, navigates with arrow keys, closes with Escape and returns focus.

## Last run
All 146 checks passing; lint and typecheck clean.

## Manual checks before a big release
Keyboard-only pass (Tab through header, filter, gallery), screen reader spot-check of the research page, and both themes on a real phone.
