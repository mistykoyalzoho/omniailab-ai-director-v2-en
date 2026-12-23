---
name: omniailab-motion-particle-celebrate-hits
description: Two styles of celebration particles—confetti-crossfire dual-side salute (milestone reveal frame double-cannon cross confetti barrage) and counter-tick-sparks digital splash sparks (counter tops spark every thousands hit).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Celebration Particles

Applicable: Milestone numbers / KPI reveals / achievement sections; Style A one-time big celebration, Style B continuous small punctuations
Duration: Style A 3–4s / Style B 4–5s
Energy: Climax punctuation type (must settle back to pure stillness after the burst)

## Intent
Pair "number reveals" with audible visual beats: Style A is the full stop at the moment of reveal—two cannons at the bottom-left and bottom-right fire on the same frame, over a hundred flipping confetti pieces fly in crossing parabolas across the entire screen before falling off-screen, pure celebration semantics; Style B is a comma during the process—every time the counter passes a round thousand, a tiny pinch of sparks "dings" at the top of the numbers and falls to extinguish, with the final value jump doubling to burst a large pinch + numbers bounce 1.1x. Both styles use closed-form trajectories (initial velocity + gravity + decay per-frame formula), avoiding physics engines and ensuring frame determinism.

## Style Selection
| Style | Approach | Applicable |
|-------|----------|------------|
| A confetti-crossfire | 50 rectangular confetti pieces per cannon: initial velocity 90–150px/f (total travel ~900–1500px under decay 0.9 to cross the midline), spread 55°, flip 8–15° per frame; conditional unmounting after ~90f when all fall off-screen | One-time climax for final value reveal / release manifesto |
| B counter-tick-sparks | Tick frames derived from the counter's own interpolation; 6–10 pieces of 2px sparks per tick (upward initial velocity 4–6px/f, gravity 12–18f fall-to-extinguish), final value jump doubles to 20 pieces + numbers bounce 1.1x | Rhythm punctuation during counter climbing process |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| A Initial Velocity | 90–150px/f | Vocabulary original draft 18px/f only flies 180px under decay and is imperceptible—trajectory amplitudes are reverse-engineered from total displacement |
| A Color Palette | Grayscale dominant + 1/3 accent color | Full color reads as enterprise-unfriendly; all gray fails to read as celebration |
| B Spark Volume | Standard 6–10, final value 20 | Default tier is the most subtle; if too weak, use 3x volume for an extreme version |
| Trajectory | Closed-form formula (seed pseudo-random initial velocity angle) | Independently computable per frame, Math.random strictly prohibited |
| Wrap-up | Conditional unmounting when particle lifespan exhausts | The ending must be truly still; residual particles equal dirty frames |

## Known Pitfalls
- The demo was calibrated and approved on grayscale/placeholder assets—parameters are a starting point for tuning, not final production specs; initial deployment requires verification with real assets.
- Composed variants from the same batch: ring-confetti-blowout (ring × salute) and lights-out-tick-burst (lights out × splash sparks) were both eliminated—**burst × burst homogeneous superposition reads as overload**; use caution when layering the two styles of this card on the same frame with other burst techniques (slam/impact series).
- Style A should only be paired with moments "worthy of firing cannons," one at a time; consecutive firings read as cheap.
- Sound: Style A dual cannons "bang-bang" staggered by 1–2f have more depth; Style B subtle "ding" sound on every tick.

## Reference Implementation
reference-implementations/data/celebration-particles/
(ConfettiCrossfire.tsx / CounterTickSparks.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, propagation, or secondary distribution is strictly prohibited.
