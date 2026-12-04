# Deployment

## Target
GitHub Pages user site: repository **`thedgarg31/thedgarg31.github.io`**, served at **https://thedgarg31.github.io**. Free; no domain purchase needed.

## One-time setup
1. Create the public repository `thedgarg31.github.io` and push this project to `main`.
2. Repository → Settings → Pages → Source: **GitHub Actions**.
3. The workflow `.github/workflows/deploy.yml` runs on every push to `main`.

## Pipeline
`npm ci` → `lint` → `typecheck` → `build` (static `out/`) → Playwright tests → upload Pages artifact → `deploy-pages`. Pull requests run the checks without deploying.

## Custom domain (optional, later)
Add `public/CNAME` with the domain, configure DNS (`CNAME` to `thedgarg31.github.io`), then update `site.url` in `src/content/site.ts` so canonicals, sitemap and Open Graph use the new domain.

## Rollback
Revert the commit on `main` (`git revert <sha>`) and push; the previous version redeploys. Or re-run an earlier successful workflow run.
