# Security

## Surface
Static HTML/CSS/JS only. No backend, database, forms, authentication, cookies, analytics or third-party scripts.

## Practices
- No secrets anywhere; `.env*` is git-ignored and unused.
- External links: `target="_blank"` with `rel="noopener noreferrer"`.
- Inline scripts are limited to the theme initialiser and JSON-LD, both built from constants.
- Dependencies: `npm audit` and Dependabot alerts on the repository; update in branches through CI.
- GitHub Actions use least-privilege `permissions` (read by default; Pages write only in the deploy job).

## Privacy
- No phone number, home address or family information on site pages.
- The downloadable résumé contains contact details intentionally shared with employers — review it before each upload.
- Only photos of Daksh or of equipment are published; photos with other identifiable people are excluded unless they consent.
- No confidential employer code or internal documents. Internship work is described at the level already public in merged PRs and reports.

## Reporting
Email dgav3105@gmail.com.
