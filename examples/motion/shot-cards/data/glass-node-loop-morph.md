---
name: omniailab-motion-cycle-glass-node-morph
description: Diagram of a single subject shrinking inward during a diagonal wipe, with three cycle labels sequentially establishing along an arc. During a continuous push-in, three glass nodes rise from below and take over the original labels, and finally, diagnostic markers stagger-pin the system state.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Cycle Glass Node Morph

Applicable to: Perception-reasoning-execution loops in AI agents/automation/control systems; explanatory shots where "an object has three mechanisms behind it"; technical B-roll transitioning from real-world scenes to abstract system diagrams.
Duration: Approx. 8.6s (257f @ 30fps; final state holds for 34f).
Energy: Medium-High (scene transition in the first segment, cycle establishment in the middle, push-in and consecutive node-lifting in the final segment).

## Intent
Cycle diagrams easily degrade into "drawing three circles plus two arrows." This card grounds mechanism explanation in a continuous subject: instead of being replaced by another grayscale duplicate, the subject simultaneously shrinks inward toward the system center as the diagonal wipe occurs. Loop text first appears as black concept labels, and after the push-in, glass nodes rise from beneath them, converting the same labels into white node titles.
Consequently, the audience reads that **the object in the scene is being interpreted as an operating mechanism**, rather than cutting to another PowerPoint slide.

## Motion Core
- f0–61: Large subject and context bar remain completely static. Let the audience clearly see the "subject being explained" first; do not shrink it right at the start.
- f62–94: Subject continuously shrinks and approaches the system position using `inOutCubic`; simultaneously, from f66 to f90, the diagonal wipe pushes from top-left to bottom-right, revealing the light-toned mechanism field. Both share the exact same subject DOM without dual-subject cross-dissolve.
- f66–110: Background content circle grows from .3× to 1×; mechanism titles settle briefly from f84 to f90.
- f124/129/134: The three labels stagger by 5f, established via a controllable flash sequence of seven frames: `bright → off → off → bright → dark → bright → dark → lock`. They continue to slide along the arc to the wide shot's final position rather than stopping immediately after the flash.
- f127–176: Upper and lower arcs grow with synchronized stroke drawing, arrowheads traveling along the line ends until forming a closed loop at f176.
- f176–198: The entire group undergoes a continuous push-in with keyframe scale progression `.61 → .659 → .935 → 1`. Intermediate keyframes only constrain the path; pauses or secondary restarts are strictly prohibited.
- f184–208: Three 64px glass nodes rise consecutively from 86px below every 8f, settling after an overshoot of about 18px magnitude via `outBack`. Where the nodes cover, the labels transition from black to white.
- f208–222: Left, top, and right triangular diagnostic markers settle with independent staggering; f222–256 are entirely static.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Scene hold | f0–61 | Keep at least 1.5s to see the subject clearly; shortening this feels like a botched opening buffer. |
| Subject shrinking | f62–94, width 332→154px | **Core Mechanism**: It must always be the exact same subject object; duplicating and cross-dissolving a grayscale subject breaks continuity. |
| Diagonal wipe | f66–90, 135° hard-edge gradient stop -40%→140% | The wipe line must cross both diagonals and occur simultaneously with the subject shrinking; ending early reveals a "two-worlds" seam. |
| Label rhythm | Starts at f124/129/134, locked after 7-frame flash | The flash merely conveys a "system recognition" tone; random glitching throughout sacrifices readability. |
| Arc establishment | f127–176 | About 1.6s of continuous growth allows the audience to read along the relationships; compressing to 20f leaves only decorative sweeping lines. |
| Continuous push-in | f176–198, scale .61→1 | Intermediate keyframes must not have holds; velocities returning to zero after being split into three easings will produce three start-stop jerks. |
| Node lifting | Starts at f184/192/200, 8f each, rise 86px | Each node is allowed only a single overshoot and fallback; popping all three simultaneously destroys the reading order. |
| Diagnostic markers | Starts at f208/213/217, 5–6f | Markers are concluding evidence and do not share transforms with nodes, preventing the "entire group popping together" effect. |
| Final hold | f222–256 | 34f is the reading time for the three-part mechanism; if labels are longer, prioritize extending the total duration. |

## Known Pitfalls
- The diagonal wipe boundary must enter from off-screen and cross to the opposite off-screen; simply interpolating 0% → 100% leaves remnants of the old scene corners in the start and end frames.
- The z-index of the subject, background circle, arcs, and labels must be explicit: subject on top of the circle, arcs on top of the circle but not covering the subject, and nodes pressing over the labels last.
- Glass nodes require three layers of texture: true `backdrop-filter`, inner highlights, and outer shadows. A single semi-transparent gray fill looks like an ordinary round button.
- Label whitening must only occur within the area covered by the glass circle. The demo simulates this with identical white text inside the node; when scaling to long labels, use a circular mask to crop the same text layer to avoid dual-text misalignment.
- The push-in applies to the mechanism group, not the opening background and diagonal wipe layers; scaling the entire frame together will cause transition boundaries to drift.
- The demo is an original generic DOM/SVG refactor and contains no vehicles, brands, roads, or UI assets from the reference study.

## Reference Implementation
reference-implementations/data/glass-node-loop-morph/
(CycleGlassNodeMorph.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
