# Maintenance

## When something changes
| Event | Update |
| --- | --- |
| New internship / job | `experience.ts`; résumé PDF; home metrics if relevant |
| New project | `projects.ts` (+ images in `public/images/projects/`) |
| Paper submitted / accepted | `research.ts` `status` — use the exact state (submitted, accepted, published + DOI) |
| New certificate | `profile.ts` `certifications` |
| Semester results | `profile.ts` `education` |
| New résumé | Replace `public/resume/Daksh_Garg_Resume.pdf` |

## Routine (every 2–3 months)
- `npm outdated`; update Next.js/React/Tailwind in a branch and run `npm run check`.
- Check external links (GitHub PRs, demos) still resolve.
- Re-read the home page as a recruiter: is the first screen still the strongest work?

## Keep in sync
GitHub profile README, LinkedIn headline/About and this site should tell the same story with the same numbers.
