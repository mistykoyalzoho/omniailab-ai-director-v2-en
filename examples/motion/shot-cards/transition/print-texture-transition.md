---
name: omniailab-motion-print-texture-transitions
description: An ink-bleed-reveal transition: fine, feathered ink edges spread across and replace the outgoing scene.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Print-texture transition

Applicable to: paper and ink aesthetic model that changes scene joints; the third family of "medium development" type transitions juxtaposed with the sixth form of baton/the third form of fly-through
Duration: 4 – 4.5s (opening section 55 – 80f + static ending ≥ 30f)
Energy: Medium (gradual manifestation, no impact shot)

## Intent
The transition languages include handover (six styles of camera handover) and time-travel (time-travel transition).
, both spatial/optical metaphors. This formula opens the third family:**medium metaphor**——The new picture is not "arrival"
It is "printed and dyed" and directly invokes the physical imagination of paper and ink aesthetics in the library: like a drop of ink falling on
The rice paper spreads and eats up the old scenery, giving it an organic and writing feel. Films that are naturally compatible with paper/ink tonality,
It is another "medium system" seam option besides light-leak-burn (accent color light leakage).

## Variant
| Variant | Method | Use cases |
|----|------|------|
| B ink-bleed-reveal Ink bleeding revealed| The new page spreads out from the ink drop spots through the organic circular mask with whisker-like edges, eating up the old scene at an uneven speed.| Replacement of old scene → new scene; sense of writing, narrative tone|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Bleeding| SVG mask white round hanging`feTurbulence (fractalNoise, baseFrequency 0.02, octaves 3, seed fixed)` + `feDisplacementMap scale 60 → 160 increases with the frame` | filter only shapes the mask, and the content is always clear; seed must be written hard (deterministic)|
| spread| Radius [ 20 , 98f ] → [ 0 , 1450px ] Easing.out(quad) , multiply`1+0.08·sin(0.32f)·env` Uneven speed and slowness disturbance (env at the end 20f attenuates to zero)| Uniform circular expansion is read as ordinary iris - Disturbance is "Mo's temper"|
| Closing cover removal| After it is full (frame ~ 100), remove SVG mask and lay a new scene directly| feTurbulence has sub-pixel jitter, and if you don't remove it, the end will never be really still (this batch of real rendering cases)|
| ending| Completely still after the new scene is in place ≥ 30f| R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The same rules apply to shot transitions: media transitions do not overlap with white flash/shock screen;
  This type and light-leak-burn media system are the same as the total number of films ≤ 2 times. The additional films are read as printing factory promotions.
- In the middle of the film, the content of the old scene will be briefly exposed through the noise holes in fragments - read as an ink stain texture
  The organic effect is acceptable, but if the old scene is a face/logo and other high-recognition elements, it will be read as a glitch, so avoid it.
- Slow transition (55 – 80f action section), don't use it for high-tempo continuous fighting sections - go there for E style camera shake

## Reference implementation
reference-implementations/transition/print-texture-transition/
 (InkBleedReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
