---
name: omniailab-motion-letterspace-materialize
description: Wide letter-spacing all-character parallel continuous tracing crystallization—all letters start writing on the same frame, strokes grow continuously like handwriting, and converge into a word on the same frame; brand logo rendering on an atmospheric background.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Wide Letter-Spacing Crystallization

Applicable to: Outro/intro brand logo appearance (SUPERHUMAN-style wide letter-spacing all-caps); chapter title cards; closing frames that require a tranquil / high-end texture.
Duration: Static ~15f + tracing ~50f + final state static ≥30f; total segment 3–4s.
Energy: Low (tranquil ritualistic feel, completed in a single breath).

## Intent
The logo neither fades in nor uses a typewriter effect, but "crystallizes": the strokes of all letters begin continuous growth simultaneously, like an invisible hand writing all letters at once, converging into a word in the exact same instant. Two core keys: **Continuity** (strokes must be a continuously drawn process; no segmented masks allowed—doing the first half then the other half will be easily exposed; any intermediate frame should look like "halfway through writing"); **Synchronization** (all letters start and finish on the exact same frame—staggered character-by-character timing is the typewriter semantic; here it is the ritualistic feel of the entire word as a single entity).

## Motion Core
- Each character uses a skeletal stroke SVG path (single-line glyph), pathLength normalized + strokeDashoffset from 1→0 for continuous tracing.
- All characters share the same progress $p$: same-frame start, pathLength normalization ensures letters of different stroke lengths finish together on the same frame (no per-char delay/jitter).
- Glyph proportions: Square yet slightly wide (aspect ratio ≈1.07, tested precedent: vertically elongated glyphs were rejected as "too vertical"); thin strokes + wide letter spacing (letterSpacing ≈0.6em).
- Tracing curve: Overall ease-in-out, slightly faster in the middle and slower at the ends (handwriting feel for starting and stopping strokes).
- Background: Atmospheric gradient / live-action blank plate (dusk mountain landscape style), with the logo being the sole action in the frame.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Tracing Duration | ~50f (starts f16, ends f68 @30fps) | <30f fails to convey the "drawing" process; >80f drags. |
| Synchronization | All characters start/finish on the same frame, zero stagger | Precedent: The staggered version was rejected because "all letters should finish writing at the same time." |
| Continuity | pathLength grows continuously, no segmented jumps | Precedent: The segmented mask version was rejected because "strokes should be drawn continuously." |
| Glyphs | Skeletal single-line, aspect ratio ~1.07, thin strokes | Vertically elongated (ratio <0.8) gets rejected; thick strokes lose the crystallization feel. |
| Letter Spacing | ~0.6em | Wide letter-spacing is this card's identity; <30em requires switching to a standard tracing card. |
| Final State Static | ≥30f | After crystallization completes, the audience must be given time to read the full word. |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not production-ready final specs; initial production runs must re-verify against actual assets.
- Division of labor with Stroke Growth Highlight: That card is for general tracing (icons/illustrations/single elements); this card's core is the **all-character synchronized** whole-word crystallization ritual, restricted to the brand logo context.
- Division of labor with Text Assembly: That card is for text block assembly (positional merging); this card's strokes grow from nothing without character repositioning.
- Skeletal glyphs require hand-drawn paths (ready-made font outlines are double-line strokes with a different visual tracing feel); workload for 9 glyphs ≈1h, production should prioritize reusing the glyph library in the demo.
- Original footage (superhuman-promo) background is live-action dusk mountain scenery + water reflection; demo uses gradient approximation, actual production recommends using live-action or AI-generated blank plates.

## Reference Implementation
reference-implementations/opening/wide-tracking-crystallize/
(LetterspaceMaterialize.tsx)
Original footage source: superhuman-promo.mp4 ≈4.5–6.5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
