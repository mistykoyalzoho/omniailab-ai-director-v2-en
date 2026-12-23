---
name: omniailab-motion-cloner-depth-echo
description: Clone Column - The main card instantly "photocopies" 7 translucent clones aligned in a diagonal depth queue, pauses a beat, then all accelerate and collapse back into the main body with a bounce.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Clone Depth Split

Applicable: "Multi-instance / multi-tenant / sense of scale / batch processing" selling points; telling the story of "one = many" in a single shot
Duration: 4–5s
Energy: Medium (Array-Convergence type)

## Intent
UI translation of Spline/C4D Cloner vocabulary: A main card "snaps" to photocopy 7 clones aligned equidistantly backward along the Z-axis (120px spacing, opacity decreasing from 100% to 20%), popping out staggered into a column; pauses ~25f so the audience can count that "there are many"; then all accelerate with ease-in and collapse back into the main body, with the main body bouncing to 1.08x at the exact moment of merging. Division of labor with Layered Parallax Camera (parallax for different content layers): This is an equidistant ghost array of the **same content**, where the semantic is scale, not space.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Diagonal Offset | dx=64·idx / dy=−34·idx | **Crucial Point**: Pure translateZ alignment results in clones completely blocked by the main body under straight-on views (imperceptible); diagonal offset makes the column visible to the naked eye. |
| Side Viewing Angle | Entire group rotateY 16° | 8° is still close to head-on, 16° makes the column clear. |
| Clone Count/Spacing | 7 items / 120px | Fewer than 5 fails to read as a "queue", more than 9 blurs the tail into a clump. |
| Opacity Falloff | 100%→20% linear | Fading further away = evidence of depth; uniform opacity reads as a sticker array. |
| Deployment/Recall | Spring staggered 1.6f/item; merge ease-in 10f fully synchronized | Deployment must be staggered (photocopy feel), recall must be synchronized (convergence feel) — asymmetrical pacing is intentional. |
| Merge Bounce | sin(spring×π) single pulse 1.08x | Recall without bounce reads as a fade-out; bounce = evidence of mass. |

## Known Pitfalls
- The demo was tuned and validated on grayscale/placeholder assets — parameters are tuning starting points, not production-ready finals; initial live deployments must be re-verified with real assets.
- Clones must be rendered from back to front to ensure correct occlusion; conditional unmounting when opacity ≤ 0.005.
- Other two items in the same batch of 3D channels (thick slab turntable discarded, corridor needs revision) — pure display-type 3D camera compatibility is questionable. This card passes the review because of its "deploy-recall" narrative action; in actual production, do not let it degenerate into a static column display.
- Audio: Deployment features a string of subtle staggered "snaps", recall features an ascending whoosh, and the merge features a solid "thud".

## Reference Implementation
reference-implementations/ui-entrance/clone-depth-split/
(ClonerDepthEcho.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
