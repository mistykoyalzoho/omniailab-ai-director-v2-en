---
name: omniailab-motion-line-boil
description: Line Boil — During the hold period, text/stroke outlines slightly jitter every 3 frames, resembling hand-drawn frame-by-frame retracing, keeping static frames "alive" with a breathing sensation.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Line Boil

Applicable to: Long hold segments for title cards / outline elements (top choice for black-screen card upgrades); texture-layer technique, parasitic on other shots.
Duration: Parasitic — the boil segment follows the host hold duration, with no independent duration.
Energy: Low (noise-floor level).

## Intent
In-library R-series precedents require a "true freeze" once settled, but long title cards (3s+ black-screen title cards, end credits) frozen completely read as "the player is stuck." This card provides a third state: **living stillness** — outlines are "retraced" every 3 frames while position and content remain completely stationary, with only the line edges breathing extremely slightly, a century-old convention of hand-drawn animation hold frames. The difference from noise-drift (which was rejected) lies in perceptibility: drift is a global 1–3px shift (imperceptible to the naked eye), whereas boil is outline deformation + stepped jumps (every seed change is a visible "retracing"). In paper-and-ink aesthetics, this is the direct source of the "handmade feel."

## Motion Core
- SVG filter: `feTurbulence(fractalNoise, baseFrequency 0.015, numOctaves 2) + feDisplacementMap **scale=8**` (original proposal 3–6 was imperceptible, upgraded) applied to the text/stroke layer.
- **seed = Math.floor(f/3) stepped switching** — jumps to a new deformation every 3 frames, creating a 10fps flipbook texture; changing the seed every frame reads as digital noise rather than hand-drawn.
- **Mask-removal lifeline** (`feTurbulence` precedent): outside the boil segment, the filter and SVG defs are not rendered at all (conditional mounting) rather than setting opacity to 0 — otherwise, true stillness is never achieved.
- Structure relies on contrast: the demo uses three segments — static 35f → boil 70f → mask-removed static 35f — to self-prove perceptibility; in actual production, the boil segment directly fills the host hold.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|---|---|---|
| displacement scale | 8 (large titles); small text / fine lines 5–6 | >12 reads as glitch distortion; <4 is imperceptible |
| seed cadence | `floor(f/3)`, i.e., retrace every 3 frames | /2 is too jittery, /4 or higher reads as stuttering dropped frames |
| baseFrequency | 0.015 (deformation scale around font size) | 0.05+ turns into ragged noise, not "retracing" |
| Applicable Objects | Large titles, outline boxes, hand-drawn circles/notes | Solid small elements (icons/avatars) boiling reads as blur |
| Relationship with R-series | The boil segment is considered a legitimate hold; if absolute stillness is needed at the end of the host shot, remove the mask ≥15f in advance | The instant the mask is removed, the outline resetting is itself a form of resolution |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder footage — the parameters are a tuning starting point, not final production sign-offs; initial production runs must be verified with real footage.
- Elements boiling simultaneously across the entire frame ≤ 1 group — if the title is boiling and the card frame is also boiling, the audience won't know where to look (P4).
- Same family, different role from speed-lines / concentration lines "boiling" (hit feedback C-style shape change every 2 frames): that is high-energy boiling for impact frames, while this is noise-floor boiling for hold frames; the energy tiers differ by two levels, do not swap parameters.
- SVG filters incur rendering overhead for large-area layers; a 1920 full-width text layer is acceptable, but applying boil to a full-page screenshot doubles rendering time and is semantically incorrect (a page is not a hand-drawn object).
- Plain text cards / black-screen title cards (shot handoff D-style) are the preferred host for this card; when combining, start the boil only after the title's typewriter / stamped entrance animation is complete.

## Reference Implementation
reference-implementations/effects/boiling-lines/
(LineBoil.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
