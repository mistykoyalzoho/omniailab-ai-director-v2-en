---
name: omniailab-motion-chip-lift-to-user-pill
description: The target chip in the grid first hard-cuts and inverts color over 3 frames to a black background with white text, while the remaining chips stagger fade out and shrink based on their Manhattan distance. The black chip's left edge is anchored and grows to the right into a pill, its interior types out the person's name character by character and illuminates a green dot, and then a 1px connection line is drawn to a circular badge.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Tag Elevation to User Pill

Applicable: The interaction flow of "selecting and expanding this specific item from a cluster of candidates"; feature demonstrations for collaboration, contact book, or inbox products; selection-to-detail transitions.
Duration: Approx. 5.0s (150f @ 30fps)
Energy: Medium (The selection moment features a hard pop point, followed entirely by composed growth and typing.)

## Intent
Give the act of "selection" **two completely distinct textures**: the selection moment is hard (a 3-frame stepped color inversion, acting like `:active` in real UI), while post-selection is soft (pill growth, typewriter effect, green dot illumination).
The remaining chips stagger fade out by distance, signaling to the viewer that "attention is converging from here"—distance sorting is more important than time sorting because it provides spatial causality.

## Motion Core
- 4×3 grid (chip 40×24, gap 10/9), target located at column 2, row 2; `appendChild` to the topmost layer prior to selection.
- **Inversion Hard Cut**: `a = seg(0.04→0.085, linear)` then stepped into `a<0.34 ? 0 : a<0.67 ? 0.5 : 1`—only 3 discrete values, producing a 3-frame hard-cut feel; background `#fff→INK`, stroke `LINE→INK`, text `TXT→#fff` transition synchronously.
- **Distance Stagger Fade-out**: Remaining chips follow Manhattan distance `|Δcol|+|Δrow|`, `d0 = 0.10 + dist*0.022`, taking 0.075 each (outQuad), opacity 1→0 + `scale 1→0.9`.
- **Left-Edge Anchored Growth**: `g = seg(0.26→0.44, outCubic)` drives width 40→190px, with `left` remaining constant—growth direction is singular, reading as "expanding" rather than "moving".
- Character Typewriter: Using `g` as the independent variable (not t), characters start at `0.18 + i*0.062`, taking 0.05 each, `translateY 2→0`; the original 2-letter tag is removed within `g*5`.
- Green Dot: `#35D07F` + `0 0 8px` glow, pops out via `outBack` in segment 0.85→1 of `g`, with `left = w − 15` locked to the right end of the pill.
- Connection Line: `0.47→0.57` outQuad draws from 0 to 90px → Badge `0.56→0.63` scale 0.8→1 fade in → Subtitle `0.6→0.66` appears and darkens word by word to 0.92.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Inversion Duration | t 0.04→0.085, stepped into 3 gears | **Do not apply easing**: Continuous interpolation reads as "gradient highlight", whereas steps read as a press. |
| Distance Interval | 0.022 / Manhattan distance | Sorting by index also staggers, but sorting by distance provides the spatial causality of "spreading from the selection point". |
| Remainder Exit | 0.075 each, opacity→0 + scale→0.9 | Fade out without shrinking looks like being "wiped away"; shrinking to 0.9 feels like receding into the background. |
| Pill Growth | width 40→190px, t 0.26→0.44 outCubic, left-edge anchored | Bidirectional growth (centered expansion) makes it read as a pop-up window, not the same chip growing up. |
| Typewriter Effect | Using g as independent variable, interval 0.062, 0.05 each | Attached to `g` instead of `t`: altering the growth duration automatically paces the typing rhythm. |
| Green Dot | 7px + 0 0 8px glow, segment 0.85→1 of `g` using outBack | Must illuminate at the tail end of growth: too early and it reads as "already online" rather than "just connected". |
| Connection Line | 0→90px, t 0.47→0.57 outQuad | The line must begin drawing only after the pill has completely settled; otherwise, it reads as the pill being dragged. |
| Badge | 26px, 0.56→0.63 outCubic, scale 0.8→1 | Overlaps by 0.01 with the arrival of the connection line to achieve a "line-arrives-object-appears" baton pass. |

## Known Pitfalls
- The target chip must be hoisted to the top DOM layer prior to animation; otherwise, it will be obscured by the chips on the right during growth.
- The name container inside the pill (`left:13px`) is padded based on a 24px-high chip; modify this simultaneously if changing chip height, or the text will hug the edge.
- The green dot's `left = w − 15` is recalculated every frame—hardcoding coordinates will cause it to fly out of the pill upon any PW1 modification.
- The coordinates for the connection line and badge are entirely based on `PX + PW1` (the pill's final right edge); modifying the growth end-value requires updating both locations.
- Placeholder content: 12 double-letter tags + name "Casey Doe" + subtitle "Starting with Casey", all to be replaced upon final delivery; changing the character count of the name will alter the total typing duration (interval 0.062 × character count must remain within `g`'s 1.0 limit).

## Reference Implementation
reference-implementations/interaction/tag-promotes-to-user-pill/
(ChipLiftToUserPill.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
