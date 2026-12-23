---
name: omniailab-motion-speed-ramp-freeze
description: Two rhythm techniques using nonlinear frame remap: a speed ramp (fast → 0.2x hold → fast) and freeze-frame annotation (motion → freeze and circle → resume).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Speed ramp and freeze frame

Applicable to: Card streams or long tracking moves that need to slow down or stop on a key detail; use freeze-frame annotation for instructional explanations.
Duration: 4–5s for the speed ramp (slow window ≥40f); 4–5s for freeze-frame annotation (freeze ≥45f)
Energy: Medium-high (the speed contrast creates the energy beat)

## Intent
Constant-speed flow feels like a slide deck (R2); uninterrupted fast movement leaves no time to read (R3). A speed ramp
creates a sprint–hold–sprint rhythm within one move. Freeze-frame annotation goes further: stop the image,
circle the important detail, then resume. Both use frame remap, but communicate different ideas:
the ramp invites a second look in passing; the freeze stops to explain.

## Core animation
- Animate the source at constant speed, then nonlinearly remap output frames to source frames:
  `src = interpolate(frame, [0,40,85,135], [0,88,97,207])` (the slope determines playback speed)
- Speed ramp: fast-section slope ≥2, slow-window slope ≈0.2; a ≥10-fold contrast makes the change perceptible.
  **Gate blur by speed**: wrap fast sections in CameraMotionBlur and render the slow window without it.
  The fast/blurred versus slow/sharp contrast supplies half the effect.
- Freeze: slope =0 during the hold; switch instantly, without easing into the stop.
  Draw an accent-color SVG marker ellipse around the target over 8f (stroke-dashoffset), then add
  a 6f arrow. Use feTurbulence (scale≈7) for hand-drawn wobble; resume at slope >1
  to recover the elapsed time, and fade annotations out over 8f.
- Use a high-resolution texture for the target card and center it; the held or annotated detail must stay sharp.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Slow/freeze window | ≥40f / ≥45f | Shorter holds do not allow close inspection (R3: favor slower pacing) |
| Fast/slow slope ratio | ≥10-fold | Less contrast makes the slowdown difficult to read |
| Annotation stroke | Draw over 8f + scale 7 wobble | Too slow resembles loading; no wobble looks mechanically drawn |

## Known pitfalls
- Align ramp-section SFX to **output frames**, not source frames: the visible action occurs on the output timeline.
  Foley slot: marker scratching for the freeze variant (S4). This was absent when the card was approved; add it in production.
- Use freeze-frame annotation ≤2 times in a 30s film, following the D restraint principle.
- Parameters were approved after tuning with placeholder assets, not finalized in production; revalidate after the first production use.

## Reference implementation
reference-implementations/rhythm/speed-ramp-freeze/
 (FreezeAnnotateReal.tsx / SpeedRampReal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
