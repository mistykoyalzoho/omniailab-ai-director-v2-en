---
name: omniailab-motion-smear-multiples
description: Smear multiples: 4 distinct translucent copies trail a rapidly moving card, then collapse into the original as it settles; an animation-style alternative to motion blur.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Smear multiples

Applicable to: Fast element movement that needs comic-book speed rather than photographic blur; use this or CameraMotionBlur.
Duration: Element-level effect (12f movement + 8f collapse/rebound, integrated into the position animation)
Energy: Medium-High

## Intent
CameraMotionBlur is the library's standard way to convey rapid movement: a photographic shutter smear
with continuous blur. This card draws instead on animated smear frames: the afterimages are
**discrete, sharp, countable** copies. Seeing 4 distinct cards suggests movement fast enough to leave
duplicates behind. Blur feels photographic; smear multiples feel
playful and graphic. Use only one treatment on a given move: combining them looks like a rendering fault. The copies also have a
practical advantage: their content stays legible, useful when the moving element itself carries information.

## Core animation
- Define position as a pure function `posAt(f)` (for example, 12f inOut cubic to an overshoot, then a 6f rebound).
  Sample copy k at `posAt(frame − k·2)`: evaluate the same interpolation at a delayed frame.
  Every frame remains independently computable, following the Disney delayed-sampling drag pattern, now extracted into
  components/helpers/motion.ts velocityAt/lagged.
- Use copy opacities 0.45/0.30/0.18/0.09; each is a complete duplicate without stretching or deformation.
- Velocity threshold: `v = posAt(f) − posAt(f−1)`. Render copies only above v >25px/f;
  fade them in linearly over [25,60] to avoid a sudden pop. No afterimages appear at low speed:
  the duplicates belong only to the fastest movement.
- Settlement: ramp cv ∈ [0,1] over 3f; multiply each copy's delay by (1 − cv) to reduce it to 0 and fade opacity to zero.
  The copies catch up with the original on the landing accent, paired with a 3% overshoot rebound.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Copy count/spacing | 4 / 2f apart | Above 5 looks like a procession; spacing >3f looks like skipped frames |
| Travel speed | ~900px/12f (peak ~100px/f) | Slow motion does not justify copies; moves faster than 3f give too little time to see them |
| Collapse window | Collapse fully over the 3f before settling | Copies remaining after settlement look like ghosting artifacts |
| Final hold | Complete stillness ≥20f after landing and rebound | R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- **Mutually exclusive** with CameraMotionBlur on the same movement. Different shots in one film may use different treatments
  (comic in one shot, photographic in another), but keep equivalent moves consistent (P4).
- These are sharp, complete copies. Blur, stretch, or deformation turns them into another technique
  (axial stretch has its own glossary entry). Countability defines this card.
- Light cards against a dark background make the layers readable. On a similar-color background, the 0.09 layer disappears;
  reduce to 3 copies with opacities 0.5/0.3/0.15 if needed.

## Reference implementation
reference-implementations/rhythm/afterimage-clones/
 (SmearMultiples.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
