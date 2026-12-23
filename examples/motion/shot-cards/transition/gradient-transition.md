---
name: omniailab-motion-gradient-transition
description: Smoothly animate linear, radial, and conic CSS gradients by interpolating angle, color stops, center, and radius; crossfade when changing gradient types.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Gradient transition

Applicable to: Continuous variations of atmosphere/chapter backgrounds; providing a "living" background layer for static layout paragraphs
Duration: Approximately 6.0s (180f@30fps; linear 0 – 2.4s · radial 2 – 4.2s · conic 4 – 6s)
Energy: Low (pure background motion, making way for foreground content)

## Intent
Gradient is not a static map but an animatable parameter set: any parameters within the same type of gradient can be interpolated to produce smooth changes, and cross-types are connected with short cross-fade. Used as a background layer to give a layer of continuous low-speed energy to paragraphs with "no subject movement".

## Core animation
- Each of the three layers holds a gradient type. Only one layer is dominant at the same time, and the crossfade window is very narrow (0.08)
- linear segment (t=0 – 0.4): angle 40 °→ 230 °, two sets of color marks are interpolated in the HSL space three-channel (`mixH` For h/s/l respectively lerp ) - than RGB interpolation is not gray
- radial segment ( t=0.33 – 0.7 ): center of circle ( 28% , 66% ) → ( 72% , 32% ) diagonal migration + radius 45% → 85% expansion, dark outer circle is almost black, and light spots seem to be wandering in the screen
- conic segment (t=0.66 – 1): seven segments of the rainbow color ring`from` Angle 0 → 300 ° Rotation, the same color at the beginning and end (hsl 0 appears twice) can be looped seamlessly
- The central glass pill label displays the current type (LINEAR/RADIAL/CONIC) in real time, and is used for demo; delete it when practical.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Segment windows overlap| The starting point of the adjacent segment is earlier than the end point of the previous segment 0.07| Overlap ensures that both layers are moving when fading; without overlap, you will see "the moment of takeover is still"|
| crossfade| 0.30 – 0.38 / 0.63 – 0.71, each 0.08| When you widen the screen, you will see two gradient structures fighting; narrow fade + parameter movement at the same time is the key to "changing the type without changing the breath"|
| HSL interpolation| h/s/l three-channel independent lerp| When the hue difference is > 180 °, a long path will be taken (such as 340 → 160). When a short path is needed, the starting point + 360 will be used.|
| radial migration| Center diagonal movement + radius nearly doubled| If the center does not move and only expands the radius, it will be read as "breathing" instead of "wandering"|
| conic rotation| from 0 → 300 ° (less than one circle)| Turn to full 360 ° The ending is in the same frame as the beginning, used when looping; leave 60 for a single playback ° gap to avoid the feeling of "returning to the origin"|
| Color patch group| Two groups of each section start and end HSL| When changing the project color, maintain the "light color + dark color" pairing structure. The outer ring of radial must be dark (the prerequisite for the light spot to be established)|

## Known pitfalls
- This is the background card: when placing typesetting/UI in the foreground, delete label pill, and press the entire layer of opacity to 0.6 – 0.8 or stack dark color scrim, otherwise the rainbow conic segment will eat up the foreground contrast.
- CSS gradient string is rewritten every frame to trigger repaint instead of composite - large format + low-end devices need actual measurement; Remotion server-side rendering does not have this concern
- The seven-segment color circle of the conic segment is of "performance" nature. It is recommended to change to a three-color cycle for branding scenes (A → B → C → A)
- The three segments are independent and detachable: as long as the linear segment (0 – 0.4 is re-normalized to 0 – 1) is a minimalist background with "angle sweep"

## Reference implementation
reference-implementations/transition/gradient-transition/
 (GradientTransition.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
