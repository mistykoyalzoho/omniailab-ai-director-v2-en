---
name: omniailab-motion-sakuga-timing-shift
description: Animate on threes before switching to ones: elements first advance one step every 3 frames, then accelerate into smooth frame-by-frame motion at the climax. The change in temporal sampling provides the accent.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Frame-rate shift

Applicable to: A single element's accent move (card entrance or indicator sweep), especially a handcrafted setup that breaks into a climactic sprint.
Duration: ~ 5s
Energy: Medium-High

## Intent
The library already manipulates time through continuous speed-ramp changes and local hit-counter frame holds.
This technique changes **the animation sampling rate itself**:
drive the stepped section with q=floor(f/3) * 3 so the element advances every 3 frames (a 10fps flipbook).
Then switch to the original f for a smooth frame-by-frame sprint. The abrupt contrast between threes and ones
uses the timing language of Japanese animation (shooting on 3s / on 1s). The stepped section
should feel handcrafted, not technically deficient; the sampling change marks the climax.

## Core animation
- Stepped section: drive the animation with q = Math.floor(f/3) * 3 and linear X 120 → 1380.
  Each step moves ≈ 79px; sin(q) rotates the pose ± 5 ° with each advance.
- Switch at f48 to continuous f, using Easing.out(poly(4)) for a high-initial-speed sprint
  back to center, a 36px overshoot, and a 3f scaleX 0.9 rebound for a sharp stop.
- Drive sprint stretch from position-derived velocity (peak scaleX ≈ 1.35 /
  scaleY 0.88). **Conditionally mount** the 2 afterimage layers: remove them at low speed, rather than setting opacity to 0.
- Switch the corner label from " on 3s " to " on 1s " with the segment; pop it to 1.35× on the change.
  Animate its line boil with deterministic h() noise, then freeze it at f=108.
- Hold f108–150 completely still for 42f; no full-frame animation remains.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Sampling interval | Stepped section floor(f/3) (on threes) | /2 lacks a clear stepped feel; /4 can look like stalled playback |
| Distance per step | ≈ 79px (total travel ÷ step count) | Below 30px, motion looks like dropped frames rather than deliberate stepping |
| Pose changes | sin(q) rotate ±5° | Position changes without pose variation look like a bug rather than a flipbook |
| Switch frame | f48 (stepped:sprint ≈ 3:2) | Change within one frame; tweening destroys the sampling-rate contrast |
| Sprint easing | Easing.out(poly(4) ) + overshoot 36px + 3f rebound | A forceful initial velocity contrasts with the stepped section's constant speed |
| Final hold | Complete stillness ≥ 42f; freeze the corner label's line boil too | Residual line boil breaks stillness; follow the same removal principle as feTurbulence |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Use only one time-manipulation technique per shot. This is mutually exclusive with speed-ramp and hit-counter
  frame holds; only one system should control the shot's timeline.
- Each stepped move must cover ≥ 30px to look intentional. Smaller steps resemble dropped render frames.
  If the stride is too small, shorten the section so each step travels farther.
- Mark the switch with a corner label (" on 3s " → " on 1s ") or an audible accent
  (sound-design § 4.5). Without a cue, viewers perceive only acceleration, not a change in animation timing.

## Reference implementation
reference-implementations/rhythm/frame-rate-jump/
 (SakugaTimingShift.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
