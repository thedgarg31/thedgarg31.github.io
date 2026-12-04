# Design system

## Direction
Dark editorial: near-black background, a serif display face for headlines, a neutral sans for reading, mono for labels and metadata, one blue accent. Light theme is a true counterpart, not an inversion.

## Colour tokens (`src/app/globals.css`)
| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#0b0d10` | `#fbfbfa` | Page |
| `--bg-elevated` | `#12151a` | `#ffffff` | Cards |
| `--bg-sunken` | `#08090b` | `#f2f2ef` | Image wells, bands |
| `--fg` | `#e8eaed` | `#14171b` | Headings, primary text |
| `--fg-muted` | `#9aa3ad` | `#4b535c` | Body |
| `--fg-subtle` | `#8a939e` | `#5f6771` | Metadata (meets 4.5:1 on cards) |
| `--border` / `--border-strong` | `#20252c` / `#2f363f` | `#e3e3df` / `#cfcfca` | Dividers |
| `--accent` | `#5b9dff` | `#1f5fd1` | Links, active states, eyebrows |

Tailwind utilities map to tokens: `bg-bg-elevated`, `text-fg-muted`, `border-border`, `text-accent`…

## Typography
| Role | Font | Class |
| --- | --- | --- |
| Display headings | Instrument Serif 400 | `font-display` |
| Body / UI | Geist | default |
| Labels, dates, code | Geist Mono | `font-mono` |

Scale: hero `text-5xl → sm:text-7xl`; page title `text-4xl → sm:text-6xl`; section `text-3xl → sm:text-4xl`; body `text-base/lg`, `leading-relaxed`.

## Layout
`Container` = `max-w-6xl` with `px-5 sm:px-8`. Sections use `py-16 sm:py-20` and are separated by `border-t border-border`.

## Components (`src/components/ui.tsx`)
`Container`, `Eyebrow`, `Section`, `PageHeader`, `TechBadge`/`TechList`, `MetricGrid`, `LinkPill`, `ButtonLink` (primary/secondary), brand icons.

## Motion
One `fade-up` entrance on the hero and subtle hover scales on images. All disabled under `prefers-reduced-motion`.
