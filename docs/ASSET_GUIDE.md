# Asset guide

## Locations
| Folder | Contents |
| --- | --- |
| `public/images/profile/` | Profile photo (460×460, same image as GitHub and LinkedIn) and workspace photo |
| `public/images/eiu/` | Robot, lab and research-report figures |
| `public/images/projects/` | Project screenshots |
| `public/images/og.jpg` | Social preview, 1200×630 |
| `public/resume/` | `Daksh_Garg_Resume.pdf` |

## Rules
- **Format**: JPEG, quality ~82–88; longest side ≤ 1600 px; target < 250 KB.
- **Naming**: lowercase kebab-case describing the content (`kassow-arm-workcell.jpg`).
- **Dimensions**: record real `width`/`height` in the content file.
- **Alt text**: describe what matters ("Kassow arm above a parts tray with bottle targets"), not "image of".
- **Permission**: no identifiable people other than Daksh without consent. No screenshots containing private data, tokens or internal dashboards.
- **Research figures**: taken from Daksh's own internship report; credit the team in captions where relevant.

## Regenerating the OG image
Edit and run the small Pillow script used originally (title, role line, headshot on a grid background) or design one at 1200×630 and save as `public/images/og.jpg`.
