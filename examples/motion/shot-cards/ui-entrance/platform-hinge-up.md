---
name: omniailab-motion-platform-hinge-rise
description: The supporting platform is first established horizontally, The two main bodies are flipped up in opposite directions from the adjacent bottom hinge points and make a restrained and damped swing back., The final conclusion stage rises from off-screen, form"stage→evidence→Conclusion"The three-part reveal of
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Platform hinges up

Use cases: two subjects/Plan/Brands appear side by side; architecture, Equipment, The card rises from behind the base; It needs to be completed in a fixed position"Present evidence first and then draw conclusions"explanatory lens
Duration: approx. 3.5s(104f@30fps; Keep it after the conclusion is finalized 30f still)
Energy: Medium(Simultaneous flipping of the two main bodies in the middle section is the only active action, At the end, just make a steady rise to the stage)

## Intent
Make the platform trustworthy first"fiduciary relationship", Then let the two main bodies flip up from the back of the platform, The audience will naturally regard them as
understood as the same set of evidence; The conclusion platform that finally rises from below is not a third level element, Rather, it is a summary of the first two.
The fixed camera position and clear blocking sequence make this card suitable for interpretation B-roll, Can also be exchanged for product cards, characters, building or
Comparison plan.The core is not"Something appears from below", Rather**Two adjacent hinge points produce unfolding forces in opposite directions.**.

## Core motion design
- f0–15: 182×16 The trapezoidal platform from the center seed to `scaleX 0.012→1` Create, Ease
  `cubic-bezier(.16,1,.3,1)`; You must first see the supporting surface, The subject can then be established
- f12–32: background context circle `scale .88→1`, `translateY 18→0`, opacity 0→1,
  earlier than subject 2f Start, late 2f outro, as a low energy background layer
- f14–30: Shared by left and right subjects `cubic-bezier(.4,0,.2,1)`, respectively from `translateY 112/90px`
  with `rotate -18°/+18°` return to 0; Two pieces transform-origin Pin them to the adjacent lower right/lower left hinge point
- f30–46: left block 1.5°, right block -1.2° The three-half-wave damped swing of, Amplitude times `(1-p)^2`;
  right block delay 1f, Avoid a completely mirrored, mechanical feel
- f52–74: conclusion table `translateY 96→0`, opacity in front 18% Arrive first 0.45 Receive again 1;
  f74–103 completely still, Make the conclusion readable

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Platform establishment | f0–15, scaleX .012→1 | less than 10f like hard cut, more than 22f Will slow down the main body's appearance |
| context circle | f12–32, scale .88→1, rise 18px | The background must be legible before the subject, But it can't be done for too long first |
| double body flip up | f14–30; left rise 112px/-18°, right rise 90px/+18° | **Mingmen**: The two pieces must be unfolded in opposite directions from adjacent hinge points; Co-rotation will lose"open the stage"The mechanical relationship of |
| damped back swing | 16f; left 1.5°, right 1.2°, right delay 1f | Only one sensible swing allowed; Amplitude >2° will be like a card toy |
| conclusion table | f52–74, rise 96px | Settled at least apart from the subject 6f, Avoid rushing to read evidence and conclusions at the same time |
| outro hold | 30f | If the conclusion text exceeds 8 Chinese characters, Continue to extend the total duration, Don't compress the lifting action |

## Known pitfalls
- The subject must be clipped to the bottom by the upper edge of the platform or by a separate mask; The lack of occlusion would reveal that they are panning out of frame rather than flipping up from behind the platform
- `transform-origin` Cannot be placed in the center of their respective bodies: Center rotation reads as two cards shaking, Only adjacent bottom hinge points are read as unfolded
- Do not make the left and right blocks exactly the same size, Same height, Same amplitude; Slight asymmetry is key to allowing the dual bodies to maintain a recognizable silhouette
- The conclusion stage is the summary layer, The visual contrast should be lower than the two subjects; If you give it a darker color or greater overshoot, Will be mainly anti-customer
- demo Only original and general DOM Shapes and placeholder text, Do not rely on the brands in the replica research, Architecture or video footage

## Reference implementation
reference-implementations/ui-entrance/platform-hinge-up/
(PlatformHingeRise.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
