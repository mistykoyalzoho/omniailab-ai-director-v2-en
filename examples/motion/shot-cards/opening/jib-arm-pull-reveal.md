---
name: omniailab-motion-crane-rise-reveal
description: Jib-arm pullback reveal: begin tight on a data row, then rise and pull back along Y with deceleration as rows flow in until the entire dashboard fills the frame
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Jib-Arm Pullback Reveal

Use cases: detail-to-overview opening establishment; the reverse of drone-dive-landing (overview→single-point dive)
Duration: 5s (close-up hold 20f + rise 100f + full-frame hold 30f)
Energy: Medium-high (continuous one-way motion without impact beats)

## Intent
The opening-establishing library already includes drone-dive-landing, plunging from overhead into a hero close-up:
"overview→focus". This card reverses it: "focus→overview", beginning tight on a real data row
so viewers recognize it, then rise and pull back like a jib arm as rows of content enter the frame,
until the entire product fills the frame: "the row you saw is just one part of this whole wall."
Use for openings emphasizing product scale or content richness; use only one of the two opposing moves per film.

## Core Motion Design
- Fix transform-origin at top-left; coupled formula: `translate = screen center − aim point×scale`;
  The aim point from (bottom-row center)→(page center) and scale 3.2→1.0 **share the same
  Easing.out(quad) progress curve**; one p = one camera performing one move (as in the type C precedent)
- Deceleration (fast to slow) gives the move its jib-arm feel: a strong start and a gentle stop near the top
- Row-by-row pulse: when the visible area's top edge `visTop = fy − 540/s` first crosses a row's top,
  pulse that row with dark gray (starts at 4f, settles over 18f, G.ink overlay opacity 0→0.22→0);
  makes the rows feel as though they are "flowing in"; solve trigger frames individually, synchronized precisely with the camera move
- Brightening is invisible on white; **darkening is perceptible** (rendered precedent from this batch: brightness brightening
  has no visible effect on a white card; use a dark overlay pulse instead)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Opening close-up | scale 3.2, aimed at the bottom row (one row fills the frame) | hold ≥20f so viewers recognize a data row before lift-off |
| Rise | 100f Easing.out(quad), scale 3.2→1.0 | Under 80f, row pulses cannot keep up; over 130f, the middle drags |
| Row pulse | Edge-crossing trigger, dark overlay 0→0.22→0 over 22f | Pulses failing to track the camera (fixed-interval triggers) immediately break the illusion |
| Ending | True hold ≥30f after reaching full frame | R1; full frame is already the final composition, with no extra push-in |

## Known Pitfalls
- The demo was tuned using grayscale/placeholder assets; parameters are starting points, not final production settings,
  validate against real assets on the first production use
- Opening close-up = one row enlarged 3.2 times; first validate real assets with
  the high-resolution rasterization technique in aesthetic guideline Q2; a low-resolution screenshot looks blurry immediately
- Wrap the fast rise in CameraMotionBlur if needed (see the motion-blur row in Card Deal Fly-In),
  but only around the fast first half; applying it during the slow approach to the top softens text (round #8 precedent)
- Do not combine with drone-dive-landing in one film (upward and downward moves mirror each other and read as the same device);
  tilt-reveal, the closest equivalent to a crane move, is not in the library; do not confuse the terms

## Reference Implementation
reference-implementations/opening/jib-arm-pull-reveal/
 (CraneRiseReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
