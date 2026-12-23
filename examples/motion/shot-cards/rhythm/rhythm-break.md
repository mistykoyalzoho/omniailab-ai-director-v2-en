---
name: omniailab-motion-rhythm-interrupt-moves
description: Two rhythmic interruptions: jump-cut-punch-in moves closer through three jump cuts; strobe-black-frames inserts flashing black frames.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Rhythmic interruption

Applicable to: Deliberate breaks in continuity: a stepped approach (B) or a tightening, breathless countdown (C). Complements hard-cut timing and montage pacing.
Duration: B ~ 4.5s / C ~ 4.5s
Energy: B Medium / C High

## Intent
Other rhythm cards describe where to cut and how tightly to space cuts. These two address **how to interrupt continuity**. Viewers expect
continuous action; breaking it makes a statement. B breaks spatial continuity: an otherwise matching composition jumps closer three times
(1x → 1.6x → 2.6x), without tweening. The Godard-like jump-cut jolt feels more commanding than a smooth push-in:
"look here—closer." C interrupts the image's very presence: full picture alternates with pure black at tightening intervals,
creating a breathless countdown to the climax. Use B for forced focus on an indicator, C for pressure before the peak.

## Choose between two variants
| Variant | Method | Use cases |
|----|------|------|
| B jump-cut-punch-in | Lock transform-origin to the target center; jump between three scale levels without tweening, adding a 2f darkening pulse and tick at each jump | Stepwise focus on a key metric; documentary-style emphasis |
| C strobe-black-frames | Insert 2f black flashes from a fixed frame schedule, tightening intervals from 8f → 3f; exit into an instantaneous punch-in and hold | Countdown to the film's climax |

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| B scale steps | 1.0 → 1.6 → 2.6; hold each ≥35f | Ratios below 1.5× look like a small image jolt |
| B tick | 2f full-frame brightness 0.92 pulse on each jump | Without the tick, a jump cut can look like a dropped frame |
| C frame schedule | [40,48,55,61,66,70,73,76,79]; 2f pure black each | Intervals must tighten; evenly spaced flashes do not build an approaching climax |
| C landing | First visible frame after the last flash: scale 1.35 + 2f darkening pulse | Returning to the original composition makes it feel as though the strobe merely stopped |
| Final hold | B: last scale ≥45f / C: still ≥50f after the hard cut | A decisive hold gives the interruption its weight |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Both variants manipulate time, like the speed-ramp/freeze card. Use only one timeline
  controller per shot.
- Variant C **photosensitivity warning**: flashing images can affect viewers with photosensitive epilepsy. Synchronize with a musical
  crescendo; silent strobing looks like signal failure. Use ≤1 time per film.
- B must keep the same origin at every scale, pinned to the target center. Recomposing at each step creates
  three separate shots rather than jump cuts.
- Sound is essential: one tick per B jump and one sound per C flash (sound-design §4.5).

## Reference implementation
reference-implementations/rhythm/rhythm-break/
 (JumpCutPunchIn.tsx / StrobeBlackFrames.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
