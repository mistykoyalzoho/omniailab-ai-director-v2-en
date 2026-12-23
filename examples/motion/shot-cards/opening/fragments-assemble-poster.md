---
name: omniailab-motion-fracture
description: 5x5 tiles converge from a 3D fractured state into a complete poster in outward ripple circles, hold briefly to flash text, then all fragments accelerate and fly out of frame away from the center.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Fragmented Poster Assembly

Applicable to: Opening first shot, "from chaos to formation" brand/poster reveal; reversing or using only the second half makes a hard transition.
Duration: Approx. 5.2s (156f @ 30fps; assembly 0–2.6s · hold 1s · scatter 1.5s)
Energy: High (high energy at both ends, static in the middle, ideal for hitting BGM heavy beats on entry and exit)

## Intent
Shoot "product formation" as a physical event: fragments fly back to their original positions from 3D space with individual rotations, letting the audience watch a complete image grow out of disorder; hold for text reading, then explode out of the frame as a whole, cleanly handing attention over to the next shot. Symmetric entry and exit; a single asset can be used both forwards and backwards.

## Core Motion Design
- 25 tiles each hold deterministic pseudo-random initial poses: displacement ±450/±300/±490px (x/y/z) + three-axis ±180° rotation, generated via `rand(seed)`, ensuring repeatable rendering.
- Entry staggers via Manhattan distance ripples: `delay = (|r-2|+|c-2|) * 0.045`, center positions first, four corners last, each tile runs for 0.34 duration with `inOutCubic`.
- Opacity rapidly rises to 1 via `tin * 2.5`—fragments appear nearly solid from a distance, avoiding a "fade-in" feeling that dilutes the physical sense.
- Central "REASSEMBLE" text fades in at t=0.42–0.52 and fades out at 0.7–0.78, occupying the visual focus during the hold segment.
- Exit has no fade-out: each tile flies out 620–880px along the direction pointing away from the screen center (calculated via `atan2` + ±0.8 jitter) with ±150° rotation, accelerated by `inCubic`, remaining solid as it exits the frame.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Grid | 5x5, 380x230px, perspective 900px | More tiles yield finer ripples but lower individual tile presence; persp <700 exaggerates perspective and causes clipping bugs. |
| Initial Scatter | dx±450 / dy±300 / dz −210~+490 | Amplifying scatter makes the opening more chaotic, but increases assembly path length, requiring a simultaneous increase in the delay window. |
| Ripple Interval | 0.045/ring (Manhattan distance) | >0.07 makes the ripple feel like a "roll call circle by circle"; <0.03 makes everything arrive almost simultaneously, losing the ripple effect. |
| Entry Duration | 0.34 per tile (inOutCubic) | Shortening makes formation snappier; coordinate with ripple interval to ensure the last tile arrives by ≤0.6. |
| Exit Window | 0.70 + delay×0.5 takeoff, 0.18 duration (inCubic) | **Window must conclude before t≈0.97**: A past bug where 0.72+delay×0.7/0.26 caused corner tiles to fail to exit the frame, getting stuck on the border for a full second (Case 2026-08-05). |
| Exit Distance | 620–880px (away from center + random jitter) | Insufficient distance leaves residue at the frame borders; center tiles have random directions (no "away from center" applicable). |
| Tile Color Palette | `ACCENT_HUE=218` derives 5 adjacent hues, saturation 14–20% | Change one hue constant to recolor the entire surface; boosting saturation transforms a "neutral poster" into a brand-colored block wall. |

## Known Pitfalls
- Use displacement rather than opacity fade-out for exits—fading out reads as "disappearing" rather than "flying away," destroying the physical sensation; keep `opacity = min(1, tin*2.5)` when tweaking parameters, do not attach an exit fade.
- All random values must use deterministic `rand(seed)` (equivalent to Remotion `random()`); true randomness causes frame-to-frame jitter during rendering.
- The hold segment (t≈0.6–0.7) is the only text-reading window; lengthening copy requires simultaneously widening the gap between label fade-out and the first tile's takeoff, otherwise tiles scatter before the text is read.
- When used as a transition, it is recommended to take only the t=0.7–1 scatter segment, playing it forward or backward in halves; texturing applied to both sides of the tiles requires separate texture mapping implementation.

## Reference Implementation
reference-implementations/opening/fragments-assemble-poster/
(Fracture.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
