---
name: omniailab-motion-ui-to-brand-morph
description: Two UI-to-brand variants: icon-flip-bloom flattens an icon along Y into a vertical line, blooms into a flower mark, and settles the wordmark letter by letter; input-morph-assemble shrinks an input into a capsule while three falling primitives assemble into one logo petal
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# UI-to-Brand Morph

Use cases: the last beat before brand outro/outro; visual proof that the UI used daily embodies the brand
Duration: A ~4.3s (130f) / B ~4.7s (140f)
Energy: Medium-high (a final accent conveyed through one complete transformation)

## Intent
The brand-ending library already offers three routes: Ink-Line Crosshair Opening draws and embosses the opening,
Primitive Morph turns primitives→UI containers (the opposite direction),
Group Photo Launch gathers elements without transforming them. This card adds a fourth route:
**The product's UI elements transform into its brand symbol**: in variant A, an icon flips into a logo
(an in-place shape swap); variant B uses the recurring input field's final submission to assemble a
logo petal (multiple elements landing and assembling). The audience sees more than "a logo appeared":
"the thing we just used was the brand all along"; the causal chain itself makes the branding argument.

## Choosing Between the Two Variants
| Variant | Method | Use cases |
|----|------|------|
| A icon-flip-bloom | Icon anticipation with two wobbles→Y-axis scaleX flattening to a vertical line (double ghost+blur)→shape swap at the thinnest frame, spring bloom into a 5-petal flower mark→mark shifts left, wordmark settles letter by letter | Single-icon products; a large difference between icon and logo calls for a magical flip transformation |
| B input-morph-assemble | Cursor clicks send→text flies out→input x/y/w/h/r spring-interpolate into a rounded capsule→three primitives fall from offscreen in staggered order to form an abstract petal→the group breathes | Films led by rectangular UI such as inputs/cards; logos decomposable into geometric primitives |

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A anticipation | 12–34f tilt -12°/+14°/-18°→0°, inOut(sin), transformOrigin anchored at bottom 78% | Increasing amplitude communicates anticipation; a single wobble does not establish preparation |
| A flatten | 12f Easing.in(cubic), scaleX 1→0.04; two ghosts opacity 0.22/0.14 + blur 6px, lagging 0.12/0.24 | Acceleration creates the whip; a constant-speed flip reads as a card flip. Swap shapes at 0.04, the thinnest frame |
| A bloom | spring(damping 11, stiffness 130); 5 ellipse petals open from -90° (vertically overlapped) to even spacing, growing length 20→38 and width 3→15 together | Petals must open from the closed vertical line to follow the thinnest-frame flip; scaling the entire flower breaks the causal connection |
| A wordmark | mark shifts left -420px over 16f; letters stagger by 2.2f, each lasting 10f | **Match the reference wordmark settling: letters shrink into place, blurred when large and sharp on arrival (coupled per-letter scale+blur), rather than sweeping horizontally**; the demo's translateX -70→0 + blur 16→0 sweep still needs revision |
| B send feedback | Cursor enters and presses at 22f, scale 0.82 + white button flash 6f; text accelerates upper-right over 12f Easing.in (+700,-380) + rotate -10° + fade | The departure must accelerate; constant speed reads as translation rather than sending |
| B morph | From 34f, spring(damping 13, stiffness 90), 860×120 r26 → 300×108 r54 with all five quantities synchronized; white outline fills solid with progress | Drive all five quantities with one spring; separate interpolation causes the shape to break apart midway |
| B three-piece drop | Stagger at 56/70/84f by 14f, each using spring(damping 12) from offscreen -260px to its assigned position | Stagger creates assembly rhythm; simultaneous drops look like rain |
| B settled breathing | From 108f, entire group scale 1±0.03 sine (0.18 rad/f), transformOrigin anchored at petal center | Breathing ends on a living logo; without it, settling becomes a dead frame |

## Known Pitfalls
- The demo was tuned using grayscale/placeholder assets; parameters are starting points, not final production settings,
  validate against real assets on the first production use
- Variant A must swap shapes at the thinnest frame, scaleX ≤0.05; an earlier swap reveals overlapping shapes and breaks the illusion
- After updating variant A's wordmark to the per-letter scale+blur settling described above, the stagger may need widening (each letter shrinks independently, which may be unreadable at 2.2f); review at normal speed using the perceptibility precedents
- Variant B assembles an abstract petal (teardrop+capsule), not the actual Slack logo; use your own logo's geometric decomposition in production, ideally 3–4 primitives; more reads as particles rather than assembly
- Do not layer other animation over the morph (same precedent as Primitive Morph); the morph carries the entire message
- Compared with Group Photo Launch: that brings the film's elements around the wordmark (gathering); this card transforms UI into branding (metamorphosis). Choose one ending per film
- Sound: A uses a swish on flattening and a tap on bloom settling; B uses send on submission, pop on each landing, and silence during breathing

## Reference Implementation
reference-implementations/outro/ui-becomes-brand/
 (IconFlipBloomLogo.tsx / InputMorphsIntoLogo.tsx)
Reference source: A perplexity-promo 88–91.5s / B slack-promo 40–41s

Implementation status: both variants have reference implementations and animated Gallery demos.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
