---
name: omniailab-motion-glass-pill-dictation-typing
description: A fixed-width glass capsule on a pure black background pops up slightly larger at approx. 1.25x and settles down smoothly into place, with an accent-colored light gradient layered internally from dark left to bright right; the cursor leads, followed by the typing of placeholder text, while the light gradually fades out with the typing progress, ending as a neutral dark glass bar
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Glass Capsule Dictation

Applicable: Entrance of a voice/AI input box; interaction prompt shot for "talk to it"; a quiet transitional beat between high-energy segments
Duration: Approx. 1.7s (50f@30fps)
Energy: Low (the quietest beat in the entire film, with only light retreating)

## Intent
Use "light extinguishing as input progresses" to tell a very small story: it glows while on standby (waiting for you to speak), and the moment you start speaking, it yields its light to the text. Only three things happen in 1.7s—pop up, typing, light retreat. Any extra motion (bouncing, color change, icon animation) will turn this beat into something other than a rest pause.

## Motion Core
- Capsule height 46px, corner radius 23px, `padding: 0 8px 0 16px`, **fixed width**
  `PW = measured text width + 168px` (≈ 2x the width of the full sentence), does not expand or shrink with typing
- Entrance `scale 1.25→1`, `seg(0→0.22, outCubic)` (≈ 0.36s);
  opacity jumps to full within the first 0.025 — "is there" first, then settles into place
- The embedded accent-colored light is a left-dark-right-bright gradient layer of `linear-gradient(90deg, α0 → α.35 @42% → α.95 @100%)` (the light is **inside** the capsule, not an external glow)
- Typing: Cursor appears ahead at t≈0.025, characters evenly populate 18 characters via `seg(0.06→0.73)`, held in the final segment; cursor removed at `0.75→0.8`
- Light fade-out `g = 1 − seg(0.08→0.76, inOutQuad)`, synchronized with the typing progress window;
  `g` simultaneously drives the convergence of three shadow layers: inner stroke `0.16+0.1g`, inner top light `0.03+0.04g`, outer glow `26g px / 0.28g`
- 5 vertical soundwave bars inside a 30px rounded stroke block at the right end, benchmark heights `[13,7,10,6,9]` (left high, right low), layered with extremely subtle breathing of `±1.6·sin(t·18 + i·1.7)`

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Capsule Fixed Width | Measured text width + 168px (≈ 2x sentence width) | **Fixed width is key**: Expanding/shrinking with text reads as a chip rather than an input bar |
| Entrance Scale | scale 1.25→1, t 0→0.22 outCubic | 1.25x is the amount for "dropping back down in front of the viewer"; 1.5x turns it into a pop-up window |
| Opacity Timing | Jumps to full in the first 0.025 (earlier than scale settling) | Synchronized fade-in makes it look like it's "gradually appearing", losing that slight physical solidness |
| Embedded Light | 90deg, 0 → .35@42% → .95@100% | The light must be inside the capsule; changing to an outer glow turns it into "notification pending" instead of "input pending" |
| Typing | 18 characters, t 0.06→0.73 evenly | Even speed ≈ 3f/character; adding ease reads as "someone is hesitating" |
| Light Fade-out | 1 → 0, t 0.08→0.76 inOutQuad | Sharing the window with typing is the film's only cause-and-effect: light yields to text |
| Shadow Convergence | Inner stroke 0.16+0.1g / Inner top light 0.03+0.04g / Outer glow 26g px | All three layers hang on the same `g`, naturally landing as a "neutral dark glass bar" at the end |
| Soundwave Bars | 5 bars, benchmark [13,7,10,6,9], ±1.6px, frequency 18 | An amplitude of 4px would become the active state of "recording", contradicting "standby" |
| Cursor | Appears ahead at t≈0.025, removed at 0.75→0.8 | The cursor appearing before the text is the signal that the "input box is ready" |

## Known Pitfalls
- Fixed width relies on a `visibility:hidden` measurement node to calculate `offsetWidth`, and the font must **exactly match** the official text (`400 21px` + `letter-spacing:.3px`); being off by even one tier causes incorrect width
- The soundwave bars breathe continuously (unaffected by t-segmentation), so the heights of the start and end frames differ — when used as loop footage, adjust frequency 18 to an integer multiple of 2π
- Typing progress `floor(seg(...)*len + 1e-6)`, that epsilon prevents the final character from missing at the t=0.73 exact point due to floating-point error; do not delete it
- ACCENT_RGB (default `146,126,212` purple) is shared by the embedded light and outer glow; change only this variable to switch project brand colors
- Placeholder sentence "Speak or type here" (18 characters); changing the sentence requires keeping the character count close, otherwise the rhythm of even-speed typing and the fixed-width ratio must be re-tuned

## Reference Implementation
reference-implementations/interaction/glass-pill-dictation/
(GlassPillDictationTyping.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
