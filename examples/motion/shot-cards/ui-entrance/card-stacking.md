---
name: omniailab-motion-card-stack
description: 8 cards spring in one by one from the bottom of the screen to form a single stacked pile. Once all are settled, the entire pile blooms into a 3D fan in a single motion—each card offset by an index of 8° in rotation, 34px horizontally, and receding one layer in z.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Card Stacking

Applicable: Product segments that need to establish "we have a set of items"; establishing shots for card walls, template libraries, or solution lists, and can also act as a buildup beat before a logo.
Duration: Approx. 4.2s (126f @ 30fps)
Energy: Medium-high (the entrance is a series of small bursts, while the expansion section resolves into a smooth, unified motion)

## Intent
A stack of cards first gathers into a single object, then spreads out into a set of objects—the sequence is crucial: give them the "whole" first, then the "parts."
The audience's first impression is a weighty stack (sense of quantity), and their second impression reveals that each card is different (sense of diversity).
Saving the expansion action for the very end prevents it from fighting the rhythm of the entrance.

## Animation Core
- Two-layer motion separation and superposition: Entrance (each card's own spring) and Fan-out (a shared expansion progress for all),
  where the final transform is the synthesis of the respective components calculated in `translate3d(tx, y, tz) rotate(rot)`.
- Entrance: `seg(t, 0.02+i*0.033, +0.3)` followed by `E.spring(inT, 0.3)`, with `y` lifting from 300px to 0—
  the starting point is off-screen, and a stagger of 0.033 (approx. 4f) strings the 8 cards together instead of flying them in all at once.
- Fan-out: `seg(t, 0.55, 0.8, E.inOutCubic)` is the sole expansion clock, and the final state of the fan-out is a static offset
  (`k = i-3.5`, `rot = k*8°`, `tx = k*34px`, `tz = -10*|k|`) multiplied by this progress.
- `transform-origin: 50% 130%` places the axis of rotation just below the bottom edge of the card—the fan handle is in hand, and the cards rotate around the wrist rather than their own center.
- Opacity uses `min(1, inT*4)` to max out early: the cards are fully opaque within the first quarter of their flight, so the audience sees solid-body motion rather than a fade-in.
- `zIndex = 20 - |k*2|`: The middle cards sit on the topmost layer, with the fan face receding toward both sides, working together with `tz` to create depth.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Card Count | N=8 (hue 222→334, +16° per card) | 8 cards is the comfortable upper limit for a total fan angle of 56°; >10 cards requires reducing each card's angle to 5–6°, otherwise the cards at both ends will fly off the canvas. |
| Entrance Stagger | 0.033/card (≈4f) | 4f gives the feel of a "string"; ≥8f reads as a roll call one by one, ≤2f reads as a clump bursting out together. |
| Entrance Travel | Window 0.3 (≈38f), y 300→0 | 300px ensures the start is off-screen; shrinking travel below 0.15 truncates the spring's bounce, making the landing feel stiff. |
| Spring Damping | `E.spring(inT, 0.3)` | 0.3 is a visible but not exaggerated single bounce; lowering it increases bounce count, making cards "jitter," and group jitter will interfere with each other. |
| Expansion Window | 0.55→0.8 (inOutCubic) | inOut makes the expansion start and end smoothly like a hand dealing cards; switching to outBack causes an overshoot into a "fling," clashing with the spring feel of the previous section. |
| Fan Angle & Shift | `k*8°`, horizontal shift `k*34px` | Angle and shift must be adjusted proportionally; increasing only the angle without the shift will cause cards to intersect; the ratio of 34/8 determines whether the fan is "loose" or "stacked." |
| Depth Recession | `tz = -10*|k|`, perspective 900px | At only 10px/card, depth is purely suggestive; increasing above 40 requires scaling up perspective simultaneously, otherwise edge cards will suffer perspective distortion. |
| Rotation Axis | `transform-origin: 50% 130%` | 130% determines how far the "fan handle" is from the card; changing to 50% 50% immediately degrades into a pinwheel scatter, losing the handheld feel. |

## Known Pitfalls
- The two time windows happen to meet end-to-end: the last card's entrance ends at `0.02+7*0.033+0.3 = 0.551`, and the expansion starts at 0.55.
  Adding more cards or increasing the stagger will cause the entrance to eat into the expansion phase, creating a muddy look where cards "start rotating while still flying"—adding cards requires pushing the expansion start point back accordingly.
- When the card count is even, `k` takes half-integers (±0.5, ±1.5...), and `zIndex = 20-|k*2|` puts the middle two cards on the same layer, with their stacking order determined by DOM order; with an odd number of cards, the center card exclusively claims the top layer, looking more stable.
- Card dimensions of 110×150 and `margin:-85px 0 0 -55px` are bound centering values; changing dimensions requires updating the margin together.
- Card face content uses grayscale skeleton bars + single geometric character placeholders; production delivery requires replacing them with real page slices; the hue color ring is a demonstration differentiator and should be changed to a monochromatic scheme or the asset's dominant color in real materials.
- There is no concluding action after expansion; the final frame stops at the fan's end state. To cut to the next shot, do so after 0.8; do not let the fan sit statically for too long.

## Reference Implementation
reference-implementations/ui-entrance/card-stacking/
(CardStack.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
