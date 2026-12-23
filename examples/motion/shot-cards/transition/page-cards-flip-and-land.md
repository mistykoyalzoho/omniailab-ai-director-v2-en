---
name: omniailab-motion-card-flock-tumble
description: Three UI page cards tumble in from the side along smooth 3D splines and settle into a stepped formation. They keep rotating gently, converge rapidly at center, release one turbulent smoke ring, and reveal a giant closing title.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Tumbling page-card formation

Applicable to: energy climax section (functional page group → explosive transition of brand slogan); neon dark background tonality; "multi-page capability" condensed into a one-sentence paragraph
Duration: Flying ~ 1.5s + slow rotation ~ 0.3s + closing 0.3s + smoke ring + giant characters ~ 2s; full section 4.5s
Energy: Extremely high (for the highest energy level in the entire film)

## Intent
Three pages of cards were fluttering and lined up in the 3D space like thrown out poker cards. After standing still, they were instantly
Inhale the center, a ring of smoke explodes, and the brand's giant characters penetrate the ring - "Ability Demonstration → Energy"
Collapse → Slogan Explosion "All in one go. There are three gates of life:**Silky**(side edge → flip → stand still
The derivative of a Catmull-Rom spline is continuous, and the setbacks of the piecewise interpolation will be read out),
**No stopping**(After standing still, keep the angular speed low and slowly turn to the closing position. When the static section is cut, "Don't stop.
"Keep spinning" - there are no still frames in the climax),**Clear throughout**(motion blur/ depth of field blur
Delete all, crop (do not add blur effect)).

## Core animation
- Flip: Each of the three cards is k0 (near 90 ° thin side edge) → k1 (middle part of flip) → k2 (ladder
  Stationary) Catmull-Rom spline, Easing.out(cubic) driver, ~ 44f
- Stationary slow rotation: idle drift ry + 0.34 °/ f, rx - 0.1 °/ f, rz + 0.05 °/ f (14f
  Square ease-in avoids frustration when connecting with the spline), and does not stop until the closing moment
- Binding: 10f Easing.in(quad) Accelerate directly from the slow turning position and inhale the center to shrink,
  Before transparency 60% is full (the "inhalation" movement must be clearly readable)
- Smoke ring:**single**(Multiple circles are cut), feTurbulence three groups of displacements (flour edge/bright spots/
  Dark spots) + purple gradient at the top and bottom - broken floss, light and dark patches, decelerating outward expansion and slowly growing up,
  The decay is extremely slow and stays, there is no water surface in the center; the particle effect has zero residue (cropped)
- Giant characters: fade across the full screen + micro-enlargement, neon gradient stroke

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Three card spacing/size| Largely overlapped into a stack of stairs, scale 1.6 – 1.74| Jurisprudence for two rounds of overweighting: "Get closer, get bigger" - the ladder should be read as a set, not three|
| Stand still and turn slowly| ry ~ 0.34 °/ f continuous| **Don't be still**(Judgment); > 1 °/ f The reading has not yet been determined|
| Ending time| 10f ease-in | The 22f version was cut "quickly"; early transparency = inhaled and unreadable (rework case)|
| smoke ring| Single loop, turbulent fluff edge, extremely slow decay| Multiple circles are cropped; smooth neon circles/particle versions are cropped - create a turbulent texture based on the dense frames of the original film|
| Vague| Zero all the way blur| Flip/tuck plus blur were cut|
| spline| One Catmull-Rom runs through| Section lerp has speed steps, "silky and smooth" is the original word of the verdict|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Smoke ring texture case: clean graphic ring (stroked circle/concentric wave) was cut in three rounds, the final version
  feTurbulence Compare the turbulent edges with the dense frames of the original film - "must be the same"; residual gap
  It is a static noise field (overall rotation + growth), no frame-by-frame turbulent rolling, and a weak sense of flow when viewed very close.
- Division of work with Celebration Particles: That card is the impact point of particle fireworks; this card
  The smoke ring is the aftermath of energy collapse, particles are prohibited
- Division of work with Bubble Group Screen Covering: That card is for group influx to take over; this card is for
  Three cards line up exactly + collapse, the number has the opposite meaning

## Reference implementation
reference-implementations/transition/page-cards-flip-and-land/
 (CardFlockTumble.tsx)
Original film source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
