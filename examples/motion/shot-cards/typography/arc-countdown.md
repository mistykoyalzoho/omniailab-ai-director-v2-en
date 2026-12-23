---
name: omniailab-motion-countdown-arc-scatter
description: White background dial with 9 equal-sized numbers arranged tangentially along a large arc. The entire dial sweeps 96° before decelerating to a sharp stop, with "5" stopping at the apex and immediately translating into place as the first character of the title. The remaining numbers disperse in place with blur, and the title fades in blur-by-word with the final word transitioning to the accent color.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Arc Countdown

Applicable To: Countdown / duration commitment copy ("5 min to install"); data-reveal beats; short light-background shots requiring a "dashboard" vocabulary.
Duration: Approx. 1.1s (33f@30fps, extremely short single beat).
Energy: High (96° massive sweep crammed into 17 frames, pure impact).

## Intent
Writing "5 minutes to finish installation" as static text gets ignored. Sweeping a dial places this number into a **range**: 45, 35, 28, 22, 17, 10 sweeping all the way through, stopping at 5—the audience sees "from many dropping to few," and the numbers carry inherent argumentative weight. After stopping, the "5" doesn't disappear but instead **translates to become the first character of the title**. One element completes the identity switch from dashboard to copy, which is the most valuable trick in this card.

## Core Motion Dynamics
- Arc arrangement: 9 numbers attached to a zero-size `pivot` (left 50% / top 58%), with `ang = (i-6) * 24`°, positions `x = sin * R0`, `y = -cos * R0` (R0=150), and self `rotate(position angle)` — **tangential arrangement**, numbers tilt along the arc like engravings on a dial face.
- Full dial sweep: `rot = lerp(seg(t, 0, 0.52, E.outCubic), 96, 0)` (96°→0° in approx. 17f), the deceleration and sharp stop of outCubic is the entire force of "arriving."
- Arc ends fade in and out: `op = clamp((70 - |pa|) / 22)`, opacity zeroes out when the position angle exceeds ±70° and starts fading in at ±48° — **using angle to calculate opacity instead of masks**, so numbers "rotate into view."
- The "5" at `i=6` has its angle designed as 0 (stopping right at the arc apex), followed by `hand = seg(0.52, 0.7, E.inOutCubic)` translating it to the left end of the title `(-148, -30)`, while simultaneously self-rotating `rSelf * (1-hand)` to straighten out — landing and squaring up share the exact same curve.
- The remaining 8 numbers `out = seg(0.5, 0.7, E.inQuad)`: opacity `* (1-out)` + `blur(out * 3)`px dispersing in place (**no displacement**, displacement would fight with the "5" for attention); short tick marks (3x26px dark) attached to `tickRot` rotate along but only follow `rot * 0.35` — **0.35x differential speed**, two rotation speeds create the depth of "dial face + pointer."
- Three title words blur word-by-word `((1-p) * 6)` + fade in, windows `[0.54, 0.68] / [0.62, 0.78] / [0.7, 0.9]` (overlap approx. 0.06); final word interpolates channel-by-channel from `#17181c` to ACCENT at `seg(0.84, 0.98)` — a continuation of the in-library "final double-letter ending colorization" technique.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Number Sequence | `[45, 35, 28, 22, 17, 10, 5, 4, 3]`, spacing 24° | Decreasing non-uniform spacing (45→35→28...) looks like a real range, arithmetic progression reads like a ruler; "5" must be at the `i=6` position (first 6 swept past, last 2 reserved). |
| Arc Radius | R0 = 150px, pivot at top 58% | Radius determines arc curvature: <100 bunches numbers into a small circle, >220 makes the arc nearly straight, losing the dashboard feel. |
| Sweep | 96° → 0°, window 0.52 (≈17f), outCubic | 96° equals roughly 4 grid intervals; outCubic's sharp stop is the only signal of "arrival," changing to inOut results in a slow stop, losing the crisp mechanical feel of a dashboard. |
| Visible Window | `(70 - |pa|) / 22` (fully transparent outside ±70°) | 22 is the gradient width (about one grid unit); increasing to 40 makes numbers enter/exit semi-transparently and look blurry; setting to 0 makes them cut in hard. |
| "5" Landing | Window 0.52→0.7 (≈6f), target `(-148, -30)`, simultaneous straightening | Landing window follows immediately after the sweep stop with no static pause in between — pausing breaks it into two separate motions; target point must align precisely with the first title character position. |
| Remaining Fade-out | Window 0.5→0.7 inQuad + `blur(out * 3)` | Fade-out starts **earlier** than the "5" landing at 0.02 to clear the way first; blur makes the dispersal look like loss of focus rather than just vanishing. |
| Tick Differential | `rot * 0.35`; word-by-word title window overlap approx. 0.06, `blur (1-p) * 6`px | Differential speed creates the depth of "dial vs. pointer"; 1.0 (same speed) reads as a solid texture block rotating; overlapping word windows create a "sentence," queued up so three words enter individually. |
| Final Word Colorization | `seg(0.84, 0.98)` → ACCENT | The sole color event in the entire piece, landing on the final word anchors the sentence. |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are starting points for tuning, not final production specs; initial production runs must verify against real assets.
- **1.1s (33f) is an extreme compression**: Sweep is only 17f, "5" landing is 6f, and the three-word fade-in is about 5f each, packing information density far above the readable limit. Production will almost certainly need to stretch this to 60–90f — when stretching, scale all time windows by the **exact same ratio** (the proportional relationships have been carefully tuned), rather than just extending the sweep segment.
- **Character count must closely match placeholder (`min` / `to` / `install`) when changing copy**: The title's `left: -124px` and the "5" landing target `x: -148` are hardcoded coordinate pairs; if copy gets longer, the whole sentence overflows to the right, and the gap between "5" and the first word becomes misaligned — changing copy requires recalculating both numbers synchronously (along with `margin-right: 11px` word spacing).
- Numbers must be **equal size and same weight** (40px/600): inconsistent sizing reads as data visualization rather than a dashboard sweep.
- The angle design of "5" (`i=6` → `ang=0`) is the foundation of this card: changing the sequence length or which number is the protagonist requires ensuring the protagonist's `ang` calculates to exactly 0, otherwise it won't be at the arc apex when stopping.
- White background dedicated: `#fff` background + `#17181c` ink-colored numbers are the source of this card's clean aesthetic; dark background versions require a complete overhaul of the color palette (and the blur used for fading out looks gray on dark backgrounds).
- Sound: The sweep stop and the landing are two consecutive rhythm points (separated by only 6f), requiring two short notes with different timbres (mechanical stop for the sweep, lightweight settling for the landing); playing the same sound back-to-back will blur into a single noise. See `sound-design.md` for audio design guidelines.

## Reference Implementation
reference-implementations/typography/arc-countdown/
(CountdownArcScatter.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or redistribution is strictly prohibited.
