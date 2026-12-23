---
name: omniailab-motion-avatar-grid-radial-build-colorize
description: 8×7 small card grid grows and fills radially from the center (content mixes initials/icons/image placeholders), followed by about 15% of cards randomly turning red to flag anomalies; title and legend stay anchored in the center.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Avatar Grid Radial Build and Colorize

Applicable: Data storytelling where "anomalies/key highlights emerge within a crowd": user base health, monitoring dashboards, batch status overviews.
Duration: Approx. 5.6s (168f @ 30fps; fill 0.5–1.7s · colorization emerges successively from 1.7–3.4s).
Energy: Medium (growth phase has rhythm, colorization phase is a quiet "discovery" moment).

## Intent
Two-act structure: Act I "Crowd Formation" — cards sprout outward from the center ring by ring, resembling colony growth under a lens; Act II "Anomaly Emergence" — once filled, individual cards turn red one by one, forcing the audience's eyes to scan the entire screen for red dots. It translates the phrase "We're keeping an eye on everything for you" into an experiential film language.

## Motion Core
- Radial stagger: Each cell calculates its ring number via `ring = round(hypot((c-3.5), (r-3)/0.85))`, with delay `(ring*4 + rand*3)/TOTAL` — plus a 3-frame random jitter within the same ring to make the growth wave organic rather than mechanical.
- Card entrance uses only opacity (0.018 window) + scale 0.8→1 (0.03, outQuad), **zero translation** — "growing out" instead of "flying in".
- Card content mixes three placeholder types (determined by `rand(i*9.1)`): initial pairs (logo position), geometric icons (◆▲●✦), gradient color blocks (image position) — replace with actual project assets in production (avatars/logos/thumbnails all work).
- Central 3×6 area set to `visibility:hidden` to reserve space without destroying layout — preserves grid integrity and clears the stage for titles and legends.
- Colorization act: 15% of cards (`rand<0.15`) colorize individually in a 0.036 window at random moments between t=0.30–0.60 — white background → light red #FDECEC, stroke → #F6CFCF, status dot green → red, all three channels mixed in sync.
- Title enters first at 0.02–0.10 (scale 0.98→1), legend (Active/Pending/Inactive three-color dots) follows at 0.26.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Growth Speed | 1 ring every 4 frames + 3-frame jitter, filled in 1.2s | Faster than 3 frames/ring reads like a "flash"; removing jitter makes the wavefront as rigid as a machine. |
| Anomaly Ratio | 15% | <8% audience might miss it; >25% turns "anomaly" into "commonplace", ruining the narrative twist. |
| Colorization Window | 0.036 per card, scattered across 0.30–0.60 | Colorizing everything in sync feels like an alarm rather than an emergence; a wider scatter interval heightens the sense of "gradual discovery". |
| Status Colors | Green #37C46B → Red #F0453A (dot), Background #FDECEC | Functional colors remain independent of brand styling; background red must not be darker than #F8D8D8 to keep card text legible. |
| Grid Scale | 8×7 − Central 18 cells = 38 visible cards | Larger grids require proportionally smaller gaps and font sizes; central empty area adjusts with title length. |
| Content Mix Ratio | Initials/Icons/Images evenly split at 1/3 each (equal rand distribution) | Replacing all with a single type (e.g., all avatars) works too; the mixed version better resembles a "multi-type asset" scenario. |

## Known Pitfalls
- Use `visibility:hidden` for the central blank space instead of omitting it from rendering — removing cells shifts the ring center used in radial calculations, warping the growth wave.
- The three colorization channels (background/stroke/dot) must be driven by the exact same cT curve; separating them creates an awkward intermediate state where "the dot is red but the background is still white".
- Image placeholders are CSS gradient color blocks; when swapping in real images, preserve `overflow:hidden` and border-radius inheritance, and ensure status dots on dark images have a white outline.
- Title/legend z-index sits above the cards without a backing plate; if switching to a denser grid, add a semi-translucent background pad to the central area to ensure readability.

## Reference Implementation
reference-implementations/data/avatar-grid-ring-colorize/
(AvatarGridRadialBuildColorize.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
