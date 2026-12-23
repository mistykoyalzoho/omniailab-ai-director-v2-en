---
name: omniailab-motion-steep-tilt-glide
description: A page stands at a steep 60 ° perspective, right side near and left side far. The camera stays fixed while the page slides along its local 3D horizontal axis, with motion trails and hanging text components dropping into view from darkness.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Steep-angle page glide

Applicable to: long page/multi-block UI dazzling tour (the content slides through the fixed camera position in sequence); dark background neon tonality; "side-sweeping" camera position complementary to the veneer mirror card
Duration: 4s (120f) single lens; the wider the page, the longer it can be stretched
Energy: Medium to high (clairvoyance skills + continuous movement, but even rhythm)

## Intent
Set the page up as a slanted wall: the lens is fixed, 60 ° Strong perspective makes the right edge touch the face and the left edge
Disappearing at the vanishing point, the page slides laterally along its own plane - the content is like a train car
Pass by in turn. The gate of life is**The objective lens does not move**: perspective/origin/rotY global constant,
The only amount of movement is the partial translateX of the page - as soon as the camera moves, the semantics change into a dazzling display of camera movements.
The play here is "the page reveals itself". The angle converged to the exact 60 ° after three rounds.
(- 45 °"Wrong"→- 53 °"Bigger"→- 60 °Selected).

## Core animation
- Lens constants: perspective 1100, origin 30% 58%, rotateY(-60°) +
  rotateZ(-2°), transformOrigin left top, one number remains unchanged throughout the process
- Page: Extrawide panel (6200 × 2400@ content coordinates), along local X axis + 60 →- 4100
  Slip, bezier(0.3,0.12,0.72,0.9) - soft start and then nearly constant speed, tail slope
  Not returning to zero (unstable stop)
- Speed ghosting: trailing layer = local position reprojection at past time ( f-2.5/f-5 ),
  Transparency ∝ Slide speed (faster ghosts are thicker)
- Suspended and dropped: page element FloatWrap suspended 230 – 280px with soft shadow of the same shape,
  The sliding process is off-peak and dropped (Pilgrimage Grammar)
- Reveal: the starting panel is darkened 0.7, ~ 1.4s is revealed to full brightness; the additional gradient shadow on the left edge is also withdrawn

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| tilt angle| rotateY **-60°**(Precise value determined by user)| - 45 ° "The angle is wrong", - 53 ° "A little bigger"; >- 70 ° The content cannot be read clearly|
| kinematic model| The lens is fully constant and the page moves automatically.| **Mingmen**——The lens horizontal shift version is cropped "The lens is fixed, and the page itself moves in the horizontal direction of its 3d space"|
| slip curve| bezier where the tail slope does not return to zero| Stopped midway and was caught (v4 reworked); all linear lost starting breathing|
| ghosting| Transparency ∝ Speed, double layer f-2.5/f-5| Constant ghosting reads as ghosting glitch|
| page width| ≥ 3 screen content| It's too narrow. It only takes two seconds to slide. It can't hold up for one shot.|
| hanging in the air| Staggered Peak (Pilgrimage Grammar) + Shadow Following Height| For semantic precedents, see surface-skim-flight/orbit-drop Sanka Family|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Angle case: The perspective angle is the identity of the card. The actual fine-tuning range is recommended to be 55 – 65 °. Here is the answer:
  Interval equals changing technique
- Division of work with veneer and low flying: the camera moves (the veneer wanders) and the page remains static; this card
  The camera is still and the page is moving. Choose one from the same paragraph
- The division of labor with the ground-skimming stick: that one is lying flat at a depressed angle + vertically sticking + standing up;
  This card is side-standing + lateral sliding, axially orthogonal
- The cost of hand-drawing for ultra-wide pages is high; in actual practice, real long screenshots can be used instead (the sliding logic remains unchanged)

## Reference implementation
reference-implementations/camera/steep-tilt-slide/
 (SteepTiltGlide.tsx)
Original film source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
