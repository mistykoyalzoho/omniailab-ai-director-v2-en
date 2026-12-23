---
name: omniailab-motion-crash-zoom-punch
description: Crash from a wide shot into a target close-up in 6f; finish with either an elastic overshoot and rebound or a weighted impact shake.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Crash-zoom impact

Applicable to: Function section "roll call" shot - snap the audience's sight to the target card/module; use bump stop to emphasize the level
Duration: About 0.5s action + before and after hold (action 6 – 11f, front hold ≥ 30f to create panorama, rear hold ≥ 45f to read close-up)
Energy: High (instantaneous impact, non-sustained high energy)

## Intent
Slow push to get closer (focus lock card) is "please look", quick push is "look at this!" - within one beat
From panoramic view to close-up, there is no choice in sight. There are two types of positioning texture: rebound and elasticity
("Look at this"), the shock screen is hit by weight ("This is it"), select by emphasis level.

## Core animation
- zoom 6f ease-in rapid acceleration (such as 1 → 2.6), cx/cy synchronization ease-in converge to the target center
- Rebound model: zoom 5f recycling after overshoot 3 – 6% (2.6 → 2.45)
- Collision and stop: high-frequency jitter + exponential attenuation (amp 14px, τ≈ 1.8f, 6f),
  No rebound
- `<CameraMotionBlur shutterAngle={200} samples={20}>` **Only includes urgent push section**
  (The shock screen segment remains clear and jittered when the collision stops); sampling is configured according to "echo spacing ≤ character height" (wheel A case)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Urgent push duration| 6f(4–8f) | >10f is pronounced as normal push, the impact disappears|
| Target zoom| 2.4–2.8 | The final composition is subject to the target card occupying the screen 60 – 75%|
| Rebound amplitude| zoom of 3 – 6%| Too big to read as spring toy|
| Shock envelope| 14px·e^(−t/1.8) | The amplitude must exceed the naked eye threshold (perceptibility case), > 20px is read as a fault|

## Known pitfalls
- The end point must be a high-definition texture slot (level card4-hires) - push it quickly and take a close-up of it,
  Low-magnification screenshot with blurred text (Q2); the end point is first processed using the high-resolution rasterization technique of Q2
- Mix the two types: rebound and then shake the screen to read as a punch; one tablet can be pushed ≤ 2 times (P4 method to remove the emphasis)
- Parameters were approved after tuning with placeholder assets, not finalized in production; revalidate after the first production use.

## Reference implementation
reference-implementations/camera/ji-tui-zhuang-ji/
 (CrashImpactReal.tsx / CrashZoomReal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
