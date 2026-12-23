---
name: omniailab-motion-outline-word-fill
description: Hollow text (1px gray stroke, 500 font-weight) shrinks and settles from 3.2x with an ease-in-out curve, a dashed outer circle then contracts to the text's perimeter from 2.8x and slowly rotates, while left and right horizontal dashed lines extend inward from the frame edges; the stroke first brightens slightly, solid white instantly ignites within 0.6 frames, and a brief flash of glow locks in the final frame
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Stroke Word Fill

Applicable to: The heavy-hammer beat for single-word value propositions/slogans; "nail" shots on rhythm sync points; emphasis frames in dark-background brand films
Duration: Approx. 2.5s (75f@30fps, short single beat)
Energy: High (3.2x contraction + instantaneous ignition, short-duration high impact)

## Intent
Making a word hit like a nail relies not on a slow fade-in, but on **two settling moments**: first, the giant hollow text rapidly shrinks into place (this is the spatial settling of scale), and then the stroke turns solid white within a single frame (this is the textural settling). The 1.5s interval in between—featuring the contraction of the dashed circle and the inward extension of the horizontal dashed lines—acts as the "targeting" process. Borrowing from technical drawing vocabulary, it makes the ignition moment read as a "confirmation." The fill **must be instantaneous**: a slow wipe fill turns the nail into a sluggish decorative animation.

## Motion Core
- Rapid ease contraction of hollow text: `zoom = seg(t, 0.05, 0.19, E.outCubic)` (approx. 4f→14f, only 10f), `scale(lerp(zoom, 3.2, 1))`; concurrently `born = seg(t, 0.05, 0.14)` fades in—**the contraction window is only 10f**, fast enough to feel like a single impact.
- Dual-layer text: `outline` (`color:transparent` + `-webkit-text-stroke:1px #565b63`) and `solid` (pure white, initial opacity 0) stacked, 48px / **500 font-weight** (medium weight, not the headline 800—overly thick hollow text blurs into a solid block).
- Large dashed circle (SVG r=88, `dasharray:6 8`): appearance `cin = seg(0.16, 0.3)`, contraction `shrink = seg(0.16, 0.76, E.outCubic)` from 2.8x down to 1—**contraction window is 45f, spanning over half the clip**, making it the slowest curve in the entire piece; simultaneously `rotate(t·18)` maintains a slow self-rotation throughout.
- Left and right horizontal dashed lines (`dasharray:5 7`): `ext = seg(0.5, 0.72, E.outCubic)`, x2 pushes inward from ±240 by 144 (frame edge → circle edge), with opacity synchronized to `ext`; followed by **instantaneous fill** `pop = seg(t, 0.742, 0.762)`—window is only 0.02 (approx. 0.6 frames), where solid and outline opacities hard-cross, creating a visual hard cut.
- Fleeting glow: `flash = pop · (1 - seg(0.762, 0.86, E.outQuad))`, `0 0 flash·16px rgba(255,255,255,.45)`, fades out within approx. 7f before locking into pure white.
- Stroke warm-up: `bright = seg(0.66, 0.73, E.outQuad)`, grayscale 86→145 — brightens one notch prior to ignition, providing a "charging" prelude to that 0.6-frame hard cut; background features 14 static micro-dust particles (stationary, random positions + 0.06–0.2 opacity).

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|------|--------|----------|
| Contraction | `scale 3.2 → 1`, window 10f, outCubic | 3.2x is the amount of "receding from right in front of the face"; <2x reads as a generic zoom; a window >25f turns it into a slow zoom, completely destroying the impact. |
| Weight & Size | 48px / **500** / `letter-spacing:.5px`, occupying approx. 30% of canvas width | Going above 700 on hollow text causes the 1px stroke to enclose a massive blank area, reading like balloon letters; 500 is the sweet spot for hollow text. |
| Stroke | `1px #565b63`, warms up to grayscale 145 before ignition | A thin 1px stroke is a "drafting" vocabulary; 2px+ turns into graffiti; removing that warm-up notch makes the hard cut feel unjustified. |
| Dashed Circle | r=88, `dash 6 8`, scale 2.8→1 (45f), rotation `t·18`° | The 45f slow contraction is the "breath" of the entire clip, forming a speed contrast with the 10f text contraction; compressing the window to 20f causes both to collide. |
| Horizontal Dashed Lines | `dash 5 7`, extends inward by 144 from ±240, window 0.5→0.72 | The endpoint of the inward extension must stop at the circle edge (not penetrating inside); extending across the full width reads as a crosshair, which is too far. |
| Instantaneous Fill | `seg(0.742, 0.762)` (≈0.6f) | **This moment is the goal of the entire cue**: any form of slow wipe (>3f) demotes the nail down to a decorative animation. |
| Glow | Peak 16px, `rgba(255,255,255,.45)`, fades out in 7f | Only a fleeting flash feels like "ignition"; a persistent glow reads as glowing font styling, instantly cheapening the texture. |
| Micro-Dust | 14 particles, static and stationary | Being static is correct (this cue is only 2.5s, moving dust would steal the focus); a count >25 makes the background noise too dirty. |

## Known Pitfalls
- The demo was calibrated on grayscale/placeholder assets—parameters are tuning starting points rather than final production sign-offs; initial live implementations must be verified against real assets.
- **Suitable only for a single short word (demo is `Faster`, 6 letters)**: The font size and dashed circle radius are hardcoded coordinate sets. Longer text will punch through the circle, and the endpoints of the horizontal dashed lines will overlap the text—switching to two words or four Chinese characters requires simultaneous adjustment of three properties: `font-size`, `r`, and the extension distance.
- `-webkit-text-stroke` is a prefixed property and only takes effect in Chromium/WebKit; under Firefox, the outline layer is completely transparent (the word does not suddenly appear until 0.742). Running Remotion via Chromium avoids this issue.
- The instantaneous fill window of `0.02` is less than one frame at a 75f clip length: this is **intentional** (a hard cut is required), but if this cue is stretched to 150f+, this 0.02 will turn into a visible 3-frame gradient—stretching the duration requires compressing the window proportionally.
- The seconds mentioned in time window comments (e.g., 4.83→5.15s) are remnants from the original cut's timeline and have nothing to do with this cue's 0–2.5s `t`; do not be misled when reading the code.
- Dedicated to dark backgrounds: `#050505` background + white stroke + glow make up the entire effect; on light backgrounds, hollow text is almost invisible and requires a complete reconfiguration.
- Heavy audio dependency: The ignition frame must feature a short, punchy accent sound (metal/switch/low-frequency impact). This is half of what gives this cue its "nail-hitting" feel; alignment guidelines can be found in `sound-design.md`. Division of labor with Value Proposition Geometric Relay: that cue features a three-word relay (this cue is the independent + upgraded version of its first segment); the two should not be juxtaposed in the same film.

## Reference Implementation
reference-implementations/typography/outlined-word-fill/
(OutlineWordFill.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
