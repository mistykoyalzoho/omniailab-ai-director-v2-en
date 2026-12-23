---
name: omniailab-motion-paper-craft-moves
description: Two paper-craft styles—masking-tape-slap (floating micro-shake "slapped" dead) and popup-book-rise (cards rising into walls staggered along their bottom edges)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Paper Craft Texture

Applicable: Physical material language for paper-and-ink key-visual films: A for single-card makeup entrance, B for full-board dashboard opening buildup; naturally homonymous with the paper-and-ink + accent color key visual (template film uses paper/ink/amber)
Duration: A 3–4s / B 4–5.5s
Energy: A Medium (two-beat strike) / B Medium-high (wall-raising with depth impact)

## Intent
UI translation of Wes Anderson-style journal art and pop-up book papercraft. A: After the card floats lightly into position and hovers with a micro-shake (unfixed paper), two torn-edge translucent tapes slap diagonally one after another. On the **exact same frame** as the second tape hits, the card stops shaking, the drop shadow thins, and the whole card sinks—the moment of being "slapped dead" is the hero, and the two "slaps" serve as natural sound effect cues. B: The entire page lies flat like an open book (top-down view), and the cards—like paper pieces pasted onto the page—rise into walls along their respective bottom edges, overshooting from 95° to spring back to 90° (paper resilience), with root shadows narrowing as they rise.

## Style Selection
| Style | Approach | Applicable |
|-------|----------|------------|
| A masking-tape-slap | Shake = amplitude envelope × sine (rot ±1.5° / bob ±5px); tape pounces in 6f: scale 1.45→1 + rotation under 16° → overshoot 7° → reset + landing frame scaleY 0.72 flattened for one frame; 14-point serrated clipPath for torn edges | Single card / badge makeup entrance; copy accent alignment |
| B popup-book-rise | Dual-layer 3D: scene rotateX 75° top-down view (persp 2600), each card rotateX 0→-90° spring (damping 11, overshoot -95°), origin at bottom edge, preserve-3d throughout; back row first, front row last, staggered by 7f | Full-board dashboard opening; "system being built up" |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| A Slap-Dead Trinity | Same frame: shake drops to zero over 2f + shadow 34px→8px + whole card sinks 2px | Splitting these three frames destroys the "slapped dead" feeling; the first tape only decays the envelope to 0.45 (half dead) |
| A Tape Texture | Translucent + serrated torn edges + landing points intentionally tilted by 2–3° | Tilt imparts a designed handmade feel; straight alignment reads as a UI element |
| B Rise Direction | rotateX 0→**-90°** (rising toward the viewer) | Demo trap: writing the direction backward causes cards to fall inward and get clipped by the baseboard |
| B Root Shadow | Blur rectangle does not rise with the card; height 104→14px, opacity 0.26→0.1 interpolated with angle | No shadow makes the paper look like it's floating; shadow rising with the card breaks immersion |
| B Ending | After all settle, scene gently resets from 75°→68° (in-out cubic) | Direct freezing lacks a breath of life |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not final production specs; initial production runs must re-verify with real assets
- A's shake is a narrative setup for being "unfixed," not handheld jitter (Q3 boundary): the amplitude envelope must eventually zero out, existing in the film only before being slapped dead
- B vs. tilt-reveal division of labor: tilt is the **camera** looking up at a static page; here the camera is basically stationary while the **components themselves** stand up
- After B's wall-raising, cards rest in a 90° side-standing state where text is unreadable—wall-raising is a compositional action; information handling is left to the subsequent front-facing section (Q6 homonymous)
- Audio: A features two "slap" sounds (paper impact foley); B features a light paper rustle for each row's rise, with staggered alignment (S2/S4 homonymous)

## Reference Implementation
reference-implementations/ui-entrance/papercraft-texture/
(MaskingTapeSlap.tsx / PopupBookRise.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
