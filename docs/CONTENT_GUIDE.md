# Content guide

All professional content lives in `src/content/`. Components never hard-code facts.

| File | Holds |
| --- | --- |
| `site.ts` | Name, headline, intro, email, résumé path, socials, navigation, home metrics |
| `experience.ts` | Internships and open-source work |
| `projects.ts` | Projects and case studies; `openSource` merged PR list |
| `research.ts` | EIU research page |
| `profile.ts` | Skills, education, certifications |
| `workflow.ts` | Engineering workflow page |

## Writing rules
- Lead with outcome, then method: "Grew the suite from 21 to 164 tests by…".
- Numbers only if you can show where they came from. Label simulation results as simulation.
- Say "I" for your work and "we"/"the team" for shared work. Fill `myContribution` honestly.
- No accuracy figures, user counts or publication claims that are not documented.
- Keep paragraphs under ~60 words. Avoid buzzwords ("passionate", "cutting-edge").

## Placeholders
None are currently in use. If you need one, write `TODO(Daksh): …` in the content file — never invent a value.

## Checklist after a content change
`npm run check` (lint, typecheck, build, tests), then skim the changed page in both themes.
