---
name: omniailab-motion-cursor-flyover
description: Fade in a full-page overhead view, then fly to close-ups in all four corners. An SVG cursor tracks each target and leaves click ripples.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Cursor-guided flyover

Applicable: Function tour of a single-page product: taking the audience through the four functional areas in one shot, with the cursor acting as a "tour guide finger"
Duration: about 6.0s (180f@30fps; overlooking 0 – 1.2s · four steps each 0.7s transition + 0.5s stay)
Energy: Medium (cruising at a constant speed, the rhythm is controlled by clicking ripples)

## Intent
A mirror-saving solution to replace the "four functions and four-segment editing": a continuous camera strings the four corners into a tour line, and the cursor is the audience's attention agent - wherever it goes and clicks, the audience will look. Spatial continuity allows the positional relationship between functions to be incidentally remembered.

## Core animation
- The camera is a lookup table stepper: CAM [ 0 ] Overview ( scale 0.8 in the center) → Four-corner close-up ( scale 1.72, tx/ty each corner), five channels`tx/ty/s/cx/cy` use`acc` + inOutCubic interpolation
- Transformation formula`translate(50-tx*s%, 50-ty*s%) scale(s)`——tx/ty is the "camera aiming point", changing the watch will change the tour route
- four segment window`[0.20,0.32][0.40,0.52][0.60,0.72][0.79,0.91]`: Transition 0.12 + Stay 0.08, equal length rhythm like "visiting footsteps"
- The cursor (SVG arrow + projection) coordinates cx/cy are the same as the camera and the same table and interpolation——**The camera and cursor are a system**, always in place at the same time; the cursor`scale(1/s)` Offset screen scaling to maintain visual equal size
- The click ripple is triggered at the moment of each segment (from WIN [ i ] [ 1 ] to 0.055 ): 26px ring expands from 0.3 to 1.9 times and fades out, the cursor head flashes white at the same time
- Opening 0 – 0.14 Full page fade in focus from blur 5px

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Close-up magnification| s=1.72 (overlooking 0.8)| >The texture of the placeholder screenshot will be blurred when 2.2. After changing to the real high-score screenshot, it can be pushed to 2.5.|
| step rhythm| Transition 0.12 / Stay 0.08| Stay is a read function bit, shorter than 0.05 becomes "sweep" without "visit"|
| Click on ripple| 0.055 duration, scale 0.3 → 1.9| Ripple is a metronome, four clicks fall evenly on 0.32/0.52/0.72/0.91 - with SFX click four consecutive|
| Cursor compensation| scale(1/s) | If you cut it off, the cursor will become huge during close-up; it is necessary to maintain the illusion that "the cursor is on the UI layer"|
| Tour order| Upper left→upper right→lower right→lower left (Z shape reverse)| Changing the CAM table means changing the route; keep adjacent corners for adjacent access, and jumping diagonally will cause dizziness.|
| Opening focus| 0–0.14 blur 5px→0 | Take the same shot with the bird's-eye view to complete the explanation of "this is the panorama"; skip it directly from the close-up|

## Known pitfalls
- The placeholder screenshot (window chrome+ sidebar + four-quadrant control) must be replaced with a real product screenshot, and the four cx/cy cursor placement points must be re-marked to the center of the real control
- tx/ty in the camera table is the content percentage coordinate. If the aspect ratio of the screenshot changes (such as changing to portrait), the entire table must be relabeled.
- The cursor and the camera are bound to the same interpolation, which means that the arrangement of "the cursor flies to the camera first and then arrives" cannot be done - when decoupling is needed, the cursor should be given a separate table with the same structure.
- The dwell section is completely stationary, and 1080p will appear "stuck" on a large screen - you can add ± 0.5px breathing displacement to world (deterministic sin), but the amplitude should not exceed 1px

## Reference implementation
reference-implementations/camera/cursor-cruise-pointing/
 (CursorFlyover.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
