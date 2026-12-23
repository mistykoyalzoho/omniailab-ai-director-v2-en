---
name: omniailab-motion-space-camera-moves
description: Two 3D spatial camera moves: exploded-view separates components along Z before reassembly; drone-dive-landing dives toward the page and settles into position.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Exploded-space camera moves

Applicable: Treat the flat page as the highlight section of the 3D physical shot; both styles are "big moves", and the total of one shot is ≤ 2 times
Duration: A 5s (explosion-hover-merging); C 3 – 5s one-way dive
Energy: High

## Intent
The depth-layer card adds depth to panning - whether the layer is moving, page or page. These two equations go one step further:
The entire page is treated as a 3D entity, around which the camera (or world) maneuvers in a realistic manner. two narratives
Semantics each occupy its own space: A says "Look what it is made of" (disassembly display, Apple publishes film language);
C said "hit the protagonist from a global perspective" (God's perspective dives into hero's close-up, panorama → focus).

## Choose between two variants

| Mode| practice| Applicable paragraph|
|----|------|----------|
| A exploded-view | Full page 3D The tilted rear member explodes and hovers along the Z axis, and after a beat, it merges in reverse order and shakes the screen.| Architecture/composition display: "What's in this product"; module overview section|
| C drone-dive-landing | Hovering at a near vertical depression angle → plunge and dive → the air cushion decelerates and stops at hero Card close-up| The opening scene is set → the topic is entered; the global map is smashed into a single point to start the chapter|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A space base| perspective 1600 + whole group scale 0.76 + rotateX 18 ° rotateY - 12 ° + preserve-3d| The angle of inclination is the source of the sense of space; the depth cannot be read when looking directly at the explosion.|
| A explode| Each component translateZ 60 – 320px is staggeredly distributed, with staggered timing 3f, each layer 14f ease-out-back(1.7)| back The rebound gives a mechanical feeling of "click"; the same depth is read as the whole page floats.|
| A fit| Reverse sequence ease-in 12f, homing frame 2f exponential attenuation screen (amplitude ~ 13px)| The screen shake is a falling hammer - without it, the whole body reads like a soft fade-in.|
| A depth anchor| The projection becomes blurry as z · p moves downward + base plate darkening 22% + far layer brightness ↓ 28%| The three clues are blurry if there is one missing layer of relationship between them.|
| C stroke| The same p driver rotateX 72 °→ 0 + scale 0.42 → 1.35 + translate shrink; origin nails the hero card center (such as 518, 335)| One p = one camera movement at a time; separate drives read as three animated fights|
| C speed curve| Main dive 25f Easing.in(cubic) eat 82% stroke → air cushion 20f Easing.out(poly(5) ) go 18%| Switching frame speed plummets = body feeling supported by air cushion; 82/18 ratio is more critical than frame number|
| C atmosphere| Full package CameraMotionBlur(shutterAngle 220, samples 9); The elliptical soft shadow at the bottom of the page in the bird's eye view dries as it falls.| Soft shadow sells "suspended height"; blur sells speed, if one dimension is missing, it is fake|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Both styles take real screenshot layering/high-definition texture: A needs to cut the page into screenshots according to components (top bar/side bar/
  Each card is an independent picture, and one picture on the whole page cannot be exploded); C The end point is a close-up, the material must be pressed first
  High-resolution rasterization technique for aesthetic criteria Q2
- The C formula is error-prone: Remotion without Easing.quint, write Easing.poly(5) (this batch of real renderings is a pitfall)
- The A component layout must be absolutely positioned to replicate the original page grid (in demo, the 8 layer replicates FakeDashboard
  A), flow layout cannot make per- component translateZ

## Reference implementation
reference-implementations/camera/spatial-breakdown-camera-move/
 (DroneDiveLanding.tsx / ExplodedView.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
