---
name: omniailab-motion-circle-match-iris
description: A circle-matched iris cut: an iris expands from a circular UI element, revealing a circular chart aligned to the same center in the next scene. The match gives the wipe a narrative anchor.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Circle-matched iris transition

Applicable to: seams with circular elements (avatars/icons/round buttons) in the foreground and circular subjects (donut pictures/ring progress) in the background; transition technique cards
Duration: 4.7s (anchor pulse 30f + aperture expansion 45f + chart growth 55f + stillness 40f)
Energy: Medium-High

## Intent
Ordinary iris aperture (original entry in the glossary) opens from any point, and the audience only reads "Page change".
This card welds it to match-cut: the aperture must be one from the foreground**Real round elements**center of circle
Exploded, a new page grew out of the circle, and there was a circular chart that happened to be connected to the same circle - what the audience saw
It is "the circle of the avatar becomes the circle of the chart", and the circle itself completes the narrative (this person → this person's data).
This is the implementation form of match-cut in the context of UI: it does not rely on coincidence of composition, but relies on semantic circle to circle.
It belongs to the same "background is present in the foreground" as the three types of time travel, but the anchor point is an abstract shape rather than a container.

## Core animation
- **The circles in the two scenes are strictly concentric, which is the gate of life**: The center of the anchor point circle is hard-coded as a set of constants (demo: CX=308,
  CY=384.8, hand calculated and self-layout), clip-path circle, Xinjing Circle, Pulse Halo all
  Referring to the same set of constants - the coordinates must be calculated separately
- Focusing guidance: two amplification pulses of the anchor point element before the aperture is opened + two diffusion rings (30f),
  Fix your sight on the circle and then move
- aperture`clip-path: circle(r at x y)`, r 22→2100px(45f inOut cubic);
  Xinjing Yuanhuan classmates grew up from 22 → 170px——**Rounding occurs midway through expansion**(The audience is
  You can see the circle being caught before the aperture fills the screen), instead of drawing the picture after opening the circle
- Ring sweep: strokeDasharray = sweep × circumference, rotate(-90) starting from the top,
  The central number counts synchronously with sweep

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| anchor pulse| 2 times scale 1 → 1.15 + halo expansion two channels / 30f| Without focused guidance, the audience cannot find the center of the circle when the circle is opened.|
| Aperture expansion| 22→2100px / 45f Easing.inOut(cubic) | Faster than 30f, the connected circle cannot be read; the center of the circle is offset > 10px, which can be read at a glance|
| Timing of rounding| The rings are visible halfway through the aperture expansion (~ 40% progress) and grow concentrically| After opening the circle, the chart will be longer = normal transition + normal chart animation, and the sense of matching will be restored to zero.|
| sweep | 45 – 100f reaches the target value, digital counting is synchronized| Numbers read asynchronously with sweep as two animations|
| ending| sweep is really still after completion ≥ 40f| R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The anchor point coordinates on the real material are measured from the screenshot (devtools/ ruler). What is measured is the element box, not the
  Visual circle center - the avatar with inner margins takes the center of the content circle; adjust the constant after measuring the alignment of a frame.
  Don't believe the first measurement (same as the case of time-travel transition C)
- The foreground anchor must be**Really round**: The rounded corner square (border-radius < 50%) is used as the anchor point,
  The moment you open the circle, the square and round shapes look fake at first glance; in demo, white patches are used to cover the squares into true circles.
- Semantics should be paired: avatar → personal data, product icon → product indicators - circle to circle is just a shape,
  "The content of this circle becomes its expansion" is the reason why matching clipping is established
- The rules and regulations are consistent with the lens; this card comes with a chart of growth segments, new scenes in the circle
  Stop stacking entrance animations

## Reference implementation
reference-implementations/transition/center-match-iris/
 (CircleMatchIris.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
