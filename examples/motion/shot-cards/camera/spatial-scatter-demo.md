---
name: omniailab-motion-basic-3d-scene
description: An impress.js-style spatial presentation: cards occupy different 3D positions, rotations, and scales. The camera uses each step's inverse transform to align with it, then pulls back to OVERVIEW.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Spatial presentation

Applicable to: Spatial narration of concepts/roadmaps/three-step method; replacing the "spatial perspective at each step" of the plane slides
Duration: Approximately 6.0s (180f@30fps; four stops, three flights each 0.96s)
Energy: Medium (there are spatial surprises in each transition, and card reading is quiet during the stay period)

## Intent
Turn "turning the page" into "traveling in the space of ideas": each card has not only a position but also a posture (turn sideways 40 ° in the second step, and turn the entire frame 90 ° in the third step). When the camera aligns with it, the audience's world also rotates - the change in space itself becomes the ritual sense of "entering a new chapter".

## Core animation
- Core recipe line:**camera = stepTransform.inverse()**. Each step only writes the card's own pose (x/y/z/rx/ry/rz/s), and the camera transformation button`scale(1/s) rotateZ(-rz) rotateY(-ry) rotateX(-rx) translate3d(-x,-y,-z)` Inverse, the order is strictly reversed
- Each of the four stances has its own drama: STEP01 Looking straight at the origin → STEP02 Moving right 520px + ry − 40 ° (the world turns left) → STEP03 rz90 ° (the frame lies on its side, and the camera follows it to straighten it) → OVERVIEW s=3.1 (camera 1/3.1 Zoom out for overview)
- Flying chain interpolation: three stages`flyAt=[0.22,0.48,0.76]` Each 0.16 (inOutCubic), cam moves from the current value to the next station lerp - interrupting any segment is a legal posture
- enter/exit Focus:`af`(Accumulated flight progress) is determined by the distance from the card serial number`opacity 0.28–1 + blur 0–3.5px`; OVERVIEW segment is forced to light up for all members (`max(1-d, over)`)
- OVERVIEW The card itself is enlarged 3.1 times but the content is pre-erased 2.2 - it is a "title card" rather than a giant object when viewed in an overview

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| site posture| At least one new transformation dimension per station| Only move x/y is to pan the slide; rz station (frame rotation) is the memory point, one slide is used once|
| Flight duration| 0.16 (approximately 0.96s)| There are segments that rotate faster than 0.12, and the audience needs time to understand that "the world is spinning"|
| dwell interval| 0.10–0.12 | Card reading position; when there is a lot of text in the card, the priority is to increase the stay instead of reducing the flight.|
| OVERVIEW Zoom| s=3.1 (camera zooms out 1/3.1)| The larger the value, the "higher" the overview will be; make sure all cards are in the frame and leave a 10% margin|
| focus falloff| opacity 0.28 bottom + blur 3.5px peak| The base value should not be lower than 0.2 - the defocus card must be "present", pure black will lose the sense of space|
| perspective | 1000px | with the largest|z|(520) The ratio is about 2:1; the deeper z needs to be simultaneously increased persp to prevent distortion|

## Known pitfalls
- The rotation order of the reverse transformation (Z → Y → X, the reverse transformation of X → Y → Z) cannot be disordered - the disorder will not be visible during single-axis rotation, and the multi-axis composite station will be distorted
- The card pose is written in the card itself transform and the camera formula for consumption. When adding a station, only the poses table will be changed, and the transform string in the two places will not be changed.
- rz90 ° The text in the card of the website will lie down and can be read only after the camera is turned upright - this is the design ("Ah, I understand" the moment it is turned upright), but the copywriting of the site should be short
- There is no return after OVERVIEW, which is used to end the paragraph; to loop back to STEP01, add a paragraph fly back at the end (cam then lerp returns to poses [ 0 ])

## Reference implementation
reference-implementations/camera/spatial-scatter-demo/
 (Basic3DScene.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
