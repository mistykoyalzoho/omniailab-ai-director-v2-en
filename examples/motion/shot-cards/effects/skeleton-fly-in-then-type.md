---
name: omniailab-motion-assemble-then-type-flyin
description: On a blank dark grid, textless component skeletons first fly in from all directions and snap into place; subsequently, text elements everywhere rotate and fly in character by character to settle, headlines first followed by small captions, forming the final page layout upon completion
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Skeleton Fly-In Followed by Typing

Applicable to: Opening sequences where a page/poster "grows itself"; capability showcases for typography products; two-stage narrative transitioning from skeleton to final composition
Duration: Approx. 5.2s (156f @ 30fps)
Energy: Medium-high (sparse skeleton phase, dense text phase, energy monotonically rising to the finale)

## Intent
Deconstruct "page generation" into two semantically distinct phases: first establish the skeleton (frames, cards, dividers, color blocks, all without text), then fill in the text. The text lands via character-by-character 3D rotational placement because the skeleton phase uses only planar displacement—the motion dimensions of the two phases must differ, otherwise the audience cannot perceive "this is step two."

## Motion Core
- 6 skeleton pieces (top-bar URL pill, right-side short line, logo dot-matrix, module card, CTA pill, social block) fly in sequentially at `ft` 0.04/0.07/0.10/0.13/0.17/0.20, snapping into place with `seg(ft, ft+0.14, outBack)`, with a `from` displacement of 60–220px + ±8° rotation
- Skeleton motion features `blur(≤2px)` motion blur, cleared to `none` when `a>0.97`
- 13 text blocks start sequentially from `start` 0.34→0.76: headlines first (0.34/0.40), followed by logo wordmark, decorative large text, and finally MONO small captions everywhere
- Character-by-character 3D: each character possesses a deterministic pseudo-random seed with `dx ±170px / dy ±130px / dz −120→−420 / rotateX ±170° / rotateY ±190° / rotateZ ±120°`, executing via `perspective(600px) translate3d + rotateX/Y/Z`, settling via `seg(ft, ft+0.13, outCubic)`, and setting transform directly to `none` when `a>=1`
- Intra-block character spacing adaptation: `step = clamp((0.94 − start − 0.13)/char_count, 0.002, 0.012)` — guaranteeing all characters settle before t≈0.95 regardless of block length
- Randomness sourced entirely from `rand(i) = frac(sin(i*127.1 + 311.7) * 43758.5453)`, deterministic and seekable

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Skeleton Timing | 6 pieces, ft 0.04→0.20 (interval 0.03–0.04) | Skeleton phase occupies the first 35%; compressing within 0.15 blurs it together with the text phase |
| Skeleton Fly-In | outBack, 0.14 duration, displacement 60–220px + ±8° | Same technique as `Scanline Assembly Fly-In`, relying on timing for sequence readability once scanlines are removed |
| Skeleton Blur | blur ≤2px, set to none at a>0.97 | Leave a 3% margin for the threshold; evaluating directly at a>=1 leaves a blurry layer due to floating-point residue |
| Text Start Points | Headlines 0.34/0.40, captions 0.58→0.76 | Large text landing first is a readability requirement: if small text lands first, the audience will try to read it |
| Character Displacement | dx ±170 / dy ±130 / dz −120→−420 | `dz` is the primary driver for "coming from afar"; using only `dx/dy` results in a flat scattering effect |
| Character Rotation | rotateX/Y/Z each ±120°–190° | Large angles provide the feel of "flipping in flight"; ±30° just looks like jitter |
| Perspective | 600px (written in each character's own transform) | Smaller values exaggerate perspective; above 1200px, the 3D effect basically disappears |
| Character Spacing | clamp((0.94−start−0.13)/n, 0.002, 0.012) | Adaptive upper limit of 0.012 is the lower bound speed for "individually discernible characters" |
| Settlement Reset | a>=1 → transform:'none' | Failing to reset leaves 13 block compositing layers, causing frame drops in long videos |

## Known Pitfalls
- Character spans follow normal layout flow (`display:inline-block`), with animation affecting transform only—do not position characters individually using absolute positioning, or changing the copy will break everything
- Space characters must be explicitly rendered as `' '` (using `ch === ' ' ? ' ' : ch` in code), otherwise empty inline-block spans collapse to zero width, destroying word spacing
- `start` consists of 13 hardcoded values; when changing copy (especially with large variations in character count), verify whether the final block still settles before t≈0.95; `step` only guarantees intra-block timing, not inter-block timing
- Content uses a neutral placeholder template ("The headline for your product here" / "Acme Studio", etc.), to be fully replaced upon production; A_RGB (`159,182,232`) serves as the accent color slot
- The difference from `Scanline Assembly Fly-In` is **the absence of scanlines**: that version relies on scanlines to explain the sequence, whereas this version relies on a two-stage "skeleton first, text second" narrative. Do not mix the two.

## Reference Implementation
reference-implementations/effects/skeleton-fly-in-then-type/
(AssembleThenTypeFlyin.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is prohibited.
