---
name: omniailab-motion-type-assembly-moves
description: Four-part text assembly: split-text-stagger, letterform-drift-assembly, tracking-expand-reveal, text-on-path
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Text Assembly

Applicable: Main title/slogan entrances; belongs to the major title entrance category along with the two Text Entrance styles, Flip Screen Title, and Document Self-Typing. Maximum ≤ 2 styles per film.
Duration: Single style 4–5s (Action segments A ~56f / B ~104f / C ~58f / D ~99f, all including hold)
Energy: A Medium / B Medium-High / C Low-Medium / D Medium

## Intent
The title entrance category already features four "in-place deformation" styles (glitch decode, character drop, card flip, typewriter — characters transforming in place). This card adds the "assembly" category: characters **converge from elsewhere** to form the title, and the motion trajectory itself carries dramatic weight. Style A (Keyboard Style) — each character slides up from an invisible clipping line, rational and clean, with the highest versatility; Style B (Opening Style) — characters scatter with blur, drift in, and lock in one by one with darkened emphasis, carrying the ritualistic feel of Stranger Things, suitable for brand name reveals; Style C (Breathing Style) — letters expand while taking a breath from a stacked cluster, the quietest style, suitable for lyrical passages; Style D (Semantic Style) — characters flow in single file along an upward curve and then straighten out, where the curve can precisely follow a chart's growth line, telling a narrative where text and data share the frame.

## Four-Style Selection
| Style | Method | Applicable |
|----|------|------|
| A split-text-stagger (Splitting Rise) | Each character within an overflow box translateY(115%→0) with 10% overshoot, delay i×2f, baseline synchronized growth | Universal default; clean and rational |
| B drift-assembly (Drift Convergence) | Characters seed direction ±300px + blur 8px drift in with staggered return, lock frame with darkening pulse, post-fusion whole-word breathing 1.04 | Brand names / opening-level reveals |
| C tracking-expand (Letter-Spacing Breathing) | Letters expand from −0.42em stacked to 0.14em, blur 10→0 with the same curve | Quiet lyrical passages; subtitle follow-up |
| D text-on-path (Flow Along Path) | Characters slide along a Bézier curve in single file (tangent angle rotation), straightening horizontal after arriving at 12f | When the curve has semantics (growth line / flow line) |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| A Overshoot | 10% (original plan 6% was imperceptible, increased in actual render) | The fallback bounce must be visible at normal speed |
| B Lock Pulse | Font color darkens to #000 + stroke 0→3px→0 / 8f | Darken + stroke on white background, no glow (precedent) |
| B Drift Triple Binding | Displacement (1−p), blur 8(1−p), opacity 0.35→1 share a single p | If the three follow separate curves, characters will "remain blurred upon arrival" |
| C Implementation Core | letter-spacing remains constant at final state, per-character span only does translateX=(1−p)(i−word_center)(−0.56em) | Directly animating letter-spacing frame-by-frame will inevitably jitter |
| D Straightening | Stop for 8f upon arrival, then 12f lerp to horizontal baseline (y flattened rotate→0) | Without straightening, they remain "hanging on the line", making the title unreadable |
| D Curve | evolve (dashoffset) grows synchronously with the foremost character | If the curve finishes drawing before characters move, it reads as two separate animations |
| Wrap-up | Everyone settles into true stillness ≥ 30f | R1 |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are tuning starting points, not finalized combat specs; first-time deployment requires verification against real assets.
- The major title entrance category now features eight styles (the 4 styles in this card + 2 styles of Text Entrance + Flip Screen Title + Document Self-Typing), with the ironclad rule of **≤ 2 styles per film** (P4) remaining unchanged.
- Both Styles B and D are high-attention entrances, do not layer camera moves on top — the camera must remain stable while characters are flying in.
- Style C amplitude core: Initial stacking must be at least the −0.4em level (per-gap 80px+ displacement) to be perceptible; a −0.1em level "micro-expansion" is unreadable at normal speed (perceptibility precedent).
- Style D characters will briefly overlap in the lower section of the curve, which is part of the single-file reading feel; however, when font size > 80px, excessive overlap will blur into a clump — use a longer curve or fewer characters for large text.

## Reference Implementation
reference-implementations/typography/text-assemble/
(LetterformDriftAssembly.tsx / SplitTextStagger.tsx / TextOnPath.tsx / TrackingExpandReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
