---
name: omniailab-motion-runway-ground-skim
description: Low-angle ground-skimming camera setup where a cluster of UI cards drops down rapidly like a sudden rainstorm from the air (staggered starts, heavily overlapping and parallel drops, stop-on-contact with zero bounce). Once landed, the entire page erects and the perspective centers to conclude.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Ground-Skimming Drop

Applicable to: Dashboard/card-stream interface entrances (content "descends from the heavens to complete itself"); final settling after low-angle flex segments; the "simultaneous drop" heavy-duty version of the Clickup-style airborne drop language.
Duration: Airborne display ~0.4s + Drop ~1.2s + Erection & leveling ~1.8s; Total segment 4s.
Energy: High (the falling sensation is the dramatic core; the erection and leveling provide resolution).

## Intent
Treat the interface like a runway: UI cards float at varying heights within a low-angle perspective, followed by a sudden rainstorm-like drop in interface position order (row-first left→right). Falling sensation = crisp and decisive.
Three critical control points: **Overlapping parallels** (starts staggered by only 1.5f, 9f drop duration ⇒ 5–6 cards always falling simultaneously in the air, "almost together yet with a ripple effect"; serial waiting for two rounds gets rejected), **Zero bounce** (instant stop on contact, any bounce gets rejected), **Fast** (9f drop, the 15f version was rejected for needing to be "faster").
Once all cards have landed, the page rises from lying flat (rotateX 66°→0°) and the camera zooms out to center, shifting the audience from "watching the show" back to "viewing the interface."

## Motion Core
- Camera: Low-angle strong perspective (rotateX ~66° start), page lies flat like a runway.
- Airborne: Cards initially float at 560–880px (staggered heights), airborne cards get a follow-spot brightening of ~1.35x (case study: swallowed by environment black bars = loss of airborne perception).
- Drop: Start = 6 + i×1.5f + jitter(≤1.2f) (order-preserving), 9f gravitational acceleration (distance ∝ t²), instant stop on contact with zero bounce.
- Erection: After all personnel land, rotateX 66°→0° + camera zoom out to center (easeRise), ending in a head-on view of the entire page.
- Black bar masking controlled at ~32% to leave visibility for airborne cards.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Start Offset | 1.5f/card (jitter ≤1.2f maintains order) | The 3f version was rejected with "no need to wait for one to land before starting the second"; 0 offset reads as a switch (that's the orbit same-frame syntax). |
| Drop Duration | 9f gravitational acceleration | 15f rejected as too slow; <6f fails to convey drop direction. |
| Bounce | Zero (instant stop on contact) | The 4.5% bounce-back version was rejected with "remove the bounce" — falling sensation = crisp and decisive. |
| Hover Height | 560–880px staggered | Equal heights read as a military parade; >1000px drags out landing time. |
| Airborne Brightness | ~1.35x follow-spot | Without brightening, airborne state is imperceptible (rework case study). |
| Erection Segment | rotateX 66→0 + zoom out, ~56f | Dropping without erection = no resolution; erecting too fast reads as a springboard. |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are tuning starting points, not finalized combat specs. Initial real-world use requires verification against real assets.
- Drop rhythm semantics (three-card case study family): This card = rainstorm-like overlapping staggered drops; low-flying surface skim = parade staggered drops; neon-framed wrapping fit = same-frame simultaneous drop. Choose according to shot semantics; misuse leads to rejection.
- Division of labor with Card Deal Fly-In: That card is for cards flying into formation (horizontal motion); this card is a two-stage process of vertical drop + page erection, where the falling sensation is the core entity.
- Erection segment had no corresponding reference in the original footage (newly added per user dictation); final-state layout aligns with Clickup 11 front view.

## Reference Implementation
reference-implementations/ui-entrance/ground-skim-landing/
(RunwayGroundSkim.tsx)
Original footage source: clickup-30.mp4 ≈46–50s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
