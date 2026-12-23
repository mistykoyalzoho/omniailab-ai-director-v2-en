---
name: omniailab-motion-brace-expand
description: A pair of curly braces first appears at a small font size in the center, immediately overshoots sliding left and right to ±148px while scaling up to title size. The text clip width is strictly bound to the brace spacing, revealing the text like pulling open a curtain, after which the letter spacing subtly relaxes.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Brace Expand

Applicable: Title title cards for developers and tech products; chapter openings; minimalist beats that require "a single symbol to complete the reveal".
Duration: Approx. 3.8s (114f@30fps: 7f appearance -> spring open -> letter spacing relaxes after settling -> hold)
Energy: Medium (single overshoot is the only peak, the rest is static)

## Intent
Among title reveal techniques, this card is the most economical: no mask bars, no typewriter effect, no positional shifts—just letting a pair of braces move outward to both sides, with the text being "bracketed out". It inherently carries a coding sensibility (`{}` are curly braces), so in the context of tech products, it reads as "this is the content itself". The crucial point is that the clip width **must be strictly bound to the brace positions**: once the text fades in or wipes in on its own, the braces degrade into mere decoration, and the curtain-like feeling is completely lost.

## Motion Core
- Braces appear individually first: `on = t >= 0.07 ? 1 : 0` (around 7f, **hard cut with no fade-in**), at this point they are still at the 44px original font size and tightly packed in the center—first establishing "this is a pair of braces".
- Spring open: `ex = seg(t, 0.13, 0.34, E.outBack)` (approx. 15f→39f, completed within 24f), with about 8% overshoot before bouncing back.
- Synchronized scaling: `sc = lerp(ex, 0.6, 1)`, final brace half-distance `x = HALF · ex · sc` (HALF=148)—**displacement and scaling are multiplied together**, so the scaling itself also pushes the braces apart, which feels more like "panning/stretching open" than two separate curves.
- Text reveal width: `clip.width = max(0, x·2 - 34)`: subtracting 34 reserves space for the brace bodies themselves; without this subtraction, the text would press against the brace strokes.
- Text synchronous `scale(sc)` (38px baseline × 0.6→1), sharing the exact same `sc` with the braces (different magnification multipliers would read as two independent elements each doing their own thing); letter spacing relaxes after settling:
  `letterSpacing = lerp(seg(t, 0.42, 0.62, E.inOutQuad), 1, 2.6)`px
  (approx. 48f→71f)—a detail like "taking a breath", and the final motion of the entire clip.
- Positioning uses a `root` zero-size center anchor + three absolute positioning child elements (`translate(-50%,-50%)`), **no flex**: the width changes throughout the entire process, and flex would trigger re-layouts.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Brace Appearance | `t >= 0.07` (≈7f) hard cut | A hard cut is correct (the symbol appears with a "pop"); changing it to a fade-in loses the 2-frame window of "recognizing the braces first", making the spring-open feel abrupt. |
| Spring Window | 0.13→0.34 (≈24f), `E.outBack` | The overshoot of `outBack` is the only peak in the entire shot; pure `outCubic` reads as sliding apart without the force of "stretching"; a window <14f makes the text reveal unreadable. |
| Half-Distance | HALF = 148px | Determines the character capacity of the title; if the copywriting becomes longer, this must be increased synchronously, otherwise the text gets clipped away by the clip (the clip only crops, it does not scale the text). |
| Scaling | `lerp(ex, 0.6, 1)`, braces 44px / text 38px | A 0.6 start point is the right amount for a "small font size"; a start point >0.85 makes the scaling imperceptible, while <0.4 makes the braces initially look as small as punctuation marks. |
| Clip Space Reserve | `x·2 - 34`px | 34 is the empirical value for the stroke width of the braces; without subtraction, the text presses against the braces; subtracting too much causes the text to be cropped too early and not fully revealed. |
| Letter Spacing Relaxation | `1 → 2.6`px, window 0.42→0.62 `inOutQuad` | This beat is the "post-settling breath"; >4px makes the title fall apart, and deleting the ending makes the wrap-up slightly rigid, though not strictly incorrect. |
| Layout | Zero-size `root` + three absolute positioning child elements | Width changes throughout the entire process, **must use absolute positioning**; using flex would cause the braces to be pushed along with the clip width (precedent case). |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points rather than finalized production specs. Initial production usage must be verified against real assets.
- **Copywriting length must match HALF**: The placeholder copy is `Your title` (10 characters), and the clip only crops without scaling—when switching to a long title, the text edges will be cropped off by the braces, requiring HALF to be increased synchronously (or the font size decreased); Chinese character widths are about twice that of English, so 6 Chinese characters approach the limit.
- The clip width grows from 0, so the text **is always revealed from the center outwards to both sides**: the visual center of the copywriting must be in the middle (centered single-line short phrases are best); asymmetrical long and short phrases will look awkward when revealed.
- Braces and text must share the exact same `sc`: writing two separate scaling curves (even with identical numerical values) will cause a misalignment during the overshoot frames where the braces have already arrived while the text is still growing.
- Overshoot only happens once: all other motions in the entire clip have no overshoot, which focuses attention entirely on the "stretching open" action; layering other back easings will diminish its impact.
- The `overflow:hidden` clip height is hardcoded to 60px; update it synchronously when making major changes to the font size—otherwise the top and bottom will be cut off.
- Audio: The spring-open moment deserves a crisp mechanical/wooden open-and-close sound, with silence after settling. For scoring discipline, refer to `sound-design.md`.

## Reference Implementation
reference-implementations/typography/curly-brace-expand/
(BraceExpand.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
