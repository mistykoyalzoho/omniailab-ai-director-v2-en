---
name: omniailab-motion-cube-navigation
The content of description: is covered with six sides of the 3D cube. Close-up of the front of the camera → Zoom out to see the edges and corners → Turn the surface and zoom in alternately. Calculate the light and shade in real time according to the normal direction of each side.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Cube navigation

Applicable to: "Side-by-side navigation" display of multi-module products: Spatial communication of Overview/Metrics/Timeline, etc. 3 – 6 sections
Duration: about 6.0s (180f@30fps; five-segment camera step, each segment is about 0.7s + hold)
Energy: Medium (stable space cruise, relying on the perspective change at the moment of turning to give the beat)

## Intent
Upgrade "cutting pages" into "turning cubes": the modules are not parallel tab but six sides of the same entity. The camera alternates between close-up (reading the content) and isometric (looking at the structure). The audience always knows "which side of the whole I am on." Spatial continuity replaces transitions.

## Core animation
- Each of the six sides`rotateX/Y(±90/180°) translateZ(95px)` Attached to the 190px cube,`backface-visibility:hidden`, each side has an independent hue (224/268/330/190/154/34) + title + 4 information strips + corner mark glyph
- Look-up table interpolation of the camera's 6 key poses (`acc` + inOutCubic ): Frontal close-up ( d=235 ) → Isometric zoom ( rx − 22/ry − 38/d= − 130 ) → Right close-up → Isometric → Back close-up → Isometric ending; d value difference between close-up and isometric 365px , "Pushing in and out" accounts for the majority of perspective changes.
- five-segment window`[0.10,0.24][0.30,0.44][0.50,0.62][0.66,0.78][0.84,0.97]`, inter-segment hold reading surface
- **normal shading**: After rotating the normal line of each surface through Rx · Ry, take the z component,`brightness(0.5+lit*0.62) + saturate(0.8+lit*0.4)`——It naturally becomes brighter when facing toward the camera, sinks when facing away, and the plastic feel disappears
- Opening 0 – 0.08 overall fade in

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| cube size| S=190px, perspective 760px | persp/S ≈ 4 is the balance of "can see the edges and corners clearly without distortion"; persp < 500 has strong wide-angle distortion|
| Close-up distance| translateZ(235px) | The bigger it is, the closer it is to the face; the isometric segment − 130 zooms out to reveal three sides, and the difference between the two values determines the "breathing range"|
| segment window| Each segment 0.12 – 0.14 + hold 0.04 – 0.06| If the turning segment is shorter than 0.1, the path will not be visible clearly; hold is the read content bit.|
| Isometric angle| rx − 22~ − 27 / ry per step − 38~ − 52| The isoaxis must have both rx and ry. If one is missing, it means plane rotation.|
| light and dark coefficient| brightness 0.5–1.12 | Lower limit < 0.4 The back is all black and loses volume; remove the light and shade and it immediately becomes a "carton"|
| content| Title + information strip + glyph (placeholder)| When changing to real screenshots, keep each side's independent hue base - it is the first identification of "face identity"|

## Known pitfalls
- The camera moves rig (`translateZ + rotateX/rotateY` The order is fixed), don't change to move each face - the normal light and shade formula depends on the rig rotation matrix
- The six-sided hues are navigation memory points. Changing them all to the same color system will result in "turning but not knowing which side you have reached."
- The ry step value determines which side to turn to (− 90 right / − 180 back). The number of addition and subtraction sides needs to be rearranged in the CAM table and ensure that ry is monotonic (swinging back and forth will cause dizziness)
- light and dark`max(0, z2)` Deliberately make the backlight completely dark - if you want a little more ambient light, change it to`0.15 + 0.85*lit` Instead of raising the lower limit of brightness

## Reference implementation
reference-implementations/transition/cube-navigation/
 (CubeNavigation.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
