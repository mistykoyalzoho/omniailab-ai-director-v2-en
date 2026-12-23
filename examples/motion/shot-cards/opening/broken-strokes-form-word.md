---
name: omniailab-motion-stroke-segment-build
description: Broken Strokes to Word — The title is split into a dozen disconnected stroke segments that light up sequentially in random order. The first 70% is completely unreadable, and the semantic meaning instantly clicks the moment the final segment settles.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Broken Strokes to Word

Applicable: Suspenseful opening product name/large number reveal; ≤1 time per film; differs from type-assembly/stroke-grow-circle-callout: those are "watching characters being assembled/outlined," while this card is "delayed semantic revelation"
Duration: 4–5s
Energy: Low start, medium finish (Suspense type, the settling frame is the energy peak)

## Intent
*Alien* title sequence precedent: The title is not drawn, but "developed"—split into discrete stroke segments that light up out of order. For the first 70% of the time, the audience only sees mysterious fragments, and the moment the final segments settle, they suddenly read what the word is. "The moment of recognition" is the hook, and the strength of the hook depends on how long the unreadable period is sustained and how late the key segment is withheld.

## Action Phases
| Phase | Frame Reference | Content |
|------|------|------|
| 1 Dark Field | f0–10 | Empty field static |
| 2 Out-of-Order Lighting | ~f10–105 | Each segment 6f (opacity 0→1 + 12px slide-in along stroke direction, out cubic), staggered with 6f segment intervals |
| 3 Settling Pulse | Final segment settling frame | Whole character scale 1→1.06→1 pulse over 8f |
| 4 Freeze | Final ≥30f | True static, can hold for a full 1s (R1 brand placement) |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Segmentation Granularity | 4 letters ~16 segments (SVG line with thick square caps, 44px class stroke width) | Too few segments shorten the suspense period; too fragmented reads as noise |
| Out-of-Order Schedule | Manual sorting: jump across letters, push the "readability key segment" (e.g., the crossbar in H) to the last 2–3 segments | Sequential lighting = no suspense; early key segment = premature spoiler |
| Unreadable Period | The word should still be unreadable at 60–70% of total duration | QA picks a mid-segment frame and asks "Can this be guessed?" If yes, re-sort |
| Settling Pulse | scale 1.06 / 8f | Demo self-review 6% is subtle; production can increase to 1.10 |
| Unlit Segments | Conditional rendering (not opacity 0) | Precondition for true final static |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not final production specs; initial production runs must be verified with real assets.
- Use light gray for auxiliary text on dark backgrounds—the demo's first version had dark gray top titles against a deep background which were invisible (caught by P1 self-check).
- Character limit: 4–6 letter words are optimal; long words make the unreadable period hard to control and cause segment counts to explode.
- This card relies on the "moment of recognition"; the title must be a word the audience already knows (product name/SHIP/LIVE classes); made-up words have no "recognition" factor.
- Sound: Sparse, light foley or silence during sequential lighting, with an impact hit on the settling frame + optional underlying riser.

## Reference Implementation
reference-implementations/opening/broken-strokes-form-word/
(StrokeSegmentBuild.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
