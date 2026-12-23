---
name: omniailab-motion-hashtag-to-pill-materialize
description: Hashtag typing to pill materialization — centers and types "#word" (red solid cursor stays steadily lit), hard cuts on frame 1 to a wide pill label, holds then shrinks and moves left to settle into the page label position, followed by another 1-frame hard cut to reveal the final product page; the rhythmic backbone of "two hard cuts sandwiching one slide".
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Hashtag Materialization

Applicable to: Demonstration segments for label/category/keyword functions (note-taking app tagging, hashtag aggregation); a three-act narrative of "input -> transforms into UI entity -> settles into final position"
Duration: Typing ~40f + hard cut pill hold ~18f + shrink-shift ~14f + static hold after hard cut reveal; entire segment approx. 3.5s (original footage 18–21.5s)
Energy: Medium (crisp and decisive, driven by hard cuts rather than bouncing)

## Intent
The conventional approach for text transforming into an entity is gradients/morphing/expansion, but frame-level analysis of the original footage proves Bear does the opposite: **materialization is a 1-frame hard cut** — the previous frame still shows text + cursor, and the next frame instantly presents the complete pill, with no expansion, no cross-fade, and no rebound. The hard cut provides a decisive "snap, it's done" feeling, and any gradient would soften the "entity" into a "special effect". The backbone of the entire segment is **two hard cuts sandwiching one slide**: hard cut to materialize -> smooth shrink and shift to settle -> hard cut to reveal the final product page. The only continuous motion (shrinking and shifting) is framed by two hard cuts, making it feel both fast and steady. This rhythmic backbone is the lifeblood; altering the nature of any of the three segments (changing a hard cut to a gradient, or a slide to a hard cut) causes the entire card to collapse.

## Motion Core
- Typing segment: Geometric sans-serif (Futura aesthetic) centered typing of "#word", with a **red solid cursor that remains steadily lit without blinking** (verified in original footage, do not add blink); human-like pacing at 4–6f/char with deterministic jitter
- **Materialization = 1-frame hard cut**: The text + cursor layer vanishes entirely, while on the same frame an unstroked light gray pill + icon + word appears (font size unchanged, same original size, # replaced by the icon); only a 3f 1.03→1 micro-settle is allowed to prevent stiffness
- Pill holds for ~0.6s -> a bezier easeInOut shrinks and shifts it left (~0.55x, ~14f) to settle into the page label position, with position/scale sharing the exact same curve, start, and end, without segmentation midway
- After settling, **another 1-frame hard cut** reveals the final product page: background color, title, body text, and pill color scheme all change on the exact same frame, followed by a true static hold to conclude
- Implementation key points: The pill is drawn at a large font size and scaled via overall transform, and `transformOrigin` must be set to `0 0` with `translate` applied first; otherwise, the settling center will drift

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Typing Rhythm | 4–6f/char (original footage ~6 chars/sec), mulberry32 jitter | Even intervals read as machine-typed; cursor must stay steadily lit (**verified in original footage**, no blinking) |
| Materialization | **1-frame hard cut** (verified frame-by-frame in original footage with zero transitions) + 3f 1.03→1 micro-settle | Adding fade-in/expansion immediately degrades it into a generic morph; micro-settle >4f reads as a bounce |
| Pill Geometry | 740×236@1920 (**verified in original footage** 493×157@720p ×1.5), unstroked | The pill needs to be "oversized" to feel tangible; adding a stroke reads as a button |
| Hold | ~18f (0.6s, **verified in original footage**) | <12f means the audience cannot clearly see what the pill looks like before it flies away |
| Shrink & Shift | ~0.55x (**verified in original footage** 273/493), 14f, bezier(0.5,0,0.25,1) | Scale and displacement must use the same curve; tuning them separately reads as two independent animations |
| Reveal | Settled + 3f, then another 1-frame hard cut for the full page | If the reveal uses a transition, the second hard cut is lost and half the backbone collapses |

## Known Pitfalls
- The demo was tuned and approved using grayscale/placeholder assets — parameters are tuning starting points rather than finalized production specs; initial production deployment must be verified against real assets
- Conflicts with domains of `typewriter/liu-shi-xiang-ying-hui-ru` (typing presentation) and `Prototype Morphing` (primitive geometric shapes grading into shapes): the core of this card is **hard cut materialization rather than gradient morphing** — whenever you want to add a transition, you should use those cards instead of modifying this one
- Early versions fabricated a "pill flies in and slides down into the note card" segment, which has been falsified and cut based on original footage comparison; do not resurrect the flying segment
- `transformOrigin` defaulting to `50% 50%` will cause the scaling settlement center to drift by $(1-s) \times \text{half-width}$; you must use `origin 0 0` + `translate` to the target center before applying `scale` (noted within the demo)
- Residual discrepancies with the original footage: hand-drawn SVG curve for the note icon, Futura fallback font weight, body text line spacing deviation at the ~10px level; rhythm and hard cut timing have been sub-frame aligned

## Reference Implementation
reference-implementations/interaction/topic-word-materialize/
(HashtagToPillMaterialize.tsx)
Original footage source: bear-app.mp4 18–21.5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary redistribution is strictly prohibited.
