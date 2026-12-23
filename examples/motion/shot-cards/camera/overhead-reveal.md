---
name: omniailab-motion-overhead-camera-moves
description: Two overhead reveals: tilt-reveal tilts up to disclose the scene; overhead-tabletop-drop tracks across a tabletop card array before diving toward it.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Overhead reveal

Applicable: Use "pitch angle" to tell stories opening/transition: use A for single page establishing, use B for multi-page tours
Duration: A ~ 4.8s / B ~ 4.7s
Energy: A Medium / B Medium High

## Intent
The overhead shooting angle in the library has always been vacant - crane-rise is the rise (pitch angle) of "pan + zoom"
(not moving), space-camera C type drone-dive is a dive landing with one shot to the bottom; these two types are
**The pitch angle itself tells a story**: A is the reveal - full page rotateX lies flat, opening with only the upper edge visible
With a narrow see-through strip, the camera "raises its head" and returns to the normal position, and content pours into the field of view row by row, like opening a tabletop
Drawing; B is the choice - three page cards are laid flat into a desktop card array, and the camera slides horizontally over them in order
Pass by (Wes Anderson tabletop), slide to the target page, swoop in, and lift to fill the screen.
"Look around and choose this one." Selection: Use A for single-page opening, and B for multi-page transition/opening.

## Choose between two variants
| Variant | Method | Use cases |
|----|------|------|
| A tilt-reveal | perspective Full page in the container rotateX - 80 ° Lie flat, ~ 43f Lift upright, rotateX/scale/translateY shares out-cubic, the end is slightly overshoot| Opening establishing; single subject|
| B overhead-tabletop-drop | The card array lies flat rotateX 62 °, pan segments only move, translateX slides across, drop segments angle/zoom/displacement three channels run simultaneously and fall into place| Select one after viewing multiple pages; transition/opening dual-purpose|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A depression angle| rotateX keyframe [- 80 , 2.6 , - 0.9 , 0 ] ( f25 → 68 → 72 → 76 ), transformOrigin 50% 0%| First edition - 55 ° Too weak: f0 still sees half a page, no "narrowband" suspense (actual rendering case)|
| A linkage| perspective 600 → 1200, perspectiveOrigin 5% → 40% interpolation with progress; scale 3.2 → 1 + translateY 200 → 0| If perspective is not linked, the depression angle will not initially show "only the top rail"|
| A Ending| All animations f76 end, 145f stay 69f really still| Overshoot amplitude ≤ 3 °, any larger reading means the spring is not the machine position|
| B pan segment| 0 – 55f only changes translateX + 700 →- 650 ( in-out cubic ), the angle does not change| pan section movement angle = two sections of responsibilities are confused (case: pan inspection, drop statement)|
| B drop segment| 55 – 85f three channels run simultaneously: rotateX 62 →- 1.8 → 0.6 → 0 (out-cubic overshoot), scale 1 → 2.04 → 2.0, translateX - 650 → 0| The three lanes must run together; the order is read as two actions.|
| B card array| Card 996 × 560 (exact ratio of 16:9), scale 2.0 exactly full screen view; transform sequence translateX → rotateX → scale| If the order is wrong, pan will bring out an arc trajectory.|
| B floor| Light gray grid floor| There is no floor reference, and "the camera is moving" cannot be read in the horizontal sliding section.|
| B Ending| All animations f93 end, 140f stay 47f really still| — |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Under wide angle perspective, the card must be backfaceVisibility hidden + translateZ(4px)
  Pocket bottom, otherwise individual frames back/depth wear
- A and the lifting arm lifting reveal, choose one from the same film - both are opening reveals, two "revealing openings"
  It's equal to not revealing
- B pan The locking of the section angle is the key to life (judicial case for separation of responsibilities between the two sections): inspection returns to inspection, penetration returns
  Plunge in, blend in and move, the audience doesn't know what the camera wants to do
- Both styles are "big camera moves" and are mutually exclusive with the space-camera/crane-rise same-screen paragraph.
  There can only be one mirror holder in a paragraph

## Reference implementation
reference-implementations/camera/overhead-reveal/
 (OverheadTabletopDrop.tsx / TiltReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
