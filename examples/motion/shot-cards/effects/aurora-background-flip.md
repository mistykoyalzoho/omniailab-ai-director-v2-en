---
name: omniailab-motion-aurora-bloom-bg-flip
description: A light gray background has a purple-orange soft-focus blob rising from the bottom, followed by the entire background dimming to near-black in about 0.36s, compressing the blob into afterglow; the copy simultaneously blur-outs to switch sentences via blur-in, with a gap left between sentences instead of cross-fading
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Aurora Background Flip

Applicable to: Narrative turning points ("For years... → Everything changed"); brand films pulling from buildup to the accent beat; scene transitions between light and dark themes
Duration: Approx. 5.2s (156f @ 30fps)
Energy: Low to high (the first 2/3 is buildup; the dimming moment is the accent beat of the entire piece)

## Intent
Treat the "background flip" as an accent mark: the first 62% lets the aurora slowly rise and the audience adapt to the light background, then in under 0.4s plunges the entire frame into near-black—this single motion feels more like "turning the page" than any zoom or flash-white. The sentence switch in the copy must lock in right after the flip, leaving a gap in between so the audience can absorb the visual change before reading the new sentence.

## Motion Core
- Three-layer `blur(60px)` blobs rise from the bottom of the frame: main purple `rgba(107,79,224,.85)` 90%×85%, orange core `rgba(217,122,74,.9)`, white blending edge `rgba(255,255,255,.8)`
- Rise `seg(0.04→0.62, outCubic)`: `translateY 32%→−6%` + `scale 1→1.25`
- Flip `flip = seg(0.63→0.70, inOutQuad)` (normalized 0.07 ≈ 0.36s):
  Background color `mix([236,236,236] → [10,10,18])`, blob opacity 1→0.4 compressed into afterglow, white blending edge layer `1−flip` directly collapses
- Orange core independently `translateX ±8%` (2.2 cycles/whole piece) drifts slowly horizontally, giving internal relative motion to the blob instead of lifting/lowering as a solid block
- Sentence A word-by-word `blur 0→8px` + fade-out (stagger 0.04, 0.10 each, inQuad);
  Sentence B word-by-word `outQuint` blur-in (stagger 0.06, 0.11 each), settling into color transition from DEEPP purple to white within 0.16 after landing

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Blob blur/size | blur(60px), main layer 90%×85%, container inset −10% | Blurring less than 40px makes it visibly a circle, turning it into a "color ball" rather than "light" |
| Rise | translateY 32%→−6% + scale 1→1.25, t 0.04→0.62 outCubic | Occupying 60% of the duration is intentional: the longer the buildup, the more weight the flip carries |
| Flip duration | t 0.63→0.70 inOutQuad ≈ 0.36s | **Critical Gate**: Dragging it to 1s turns it into a gradient crossfade rather than an accent beat |
| Background | #ececec → #0a0a12 (not pure black) | Pure black causes color banding on the edges of the afterglow blob |
| Blob dimming | opacity 1→0.4, white blending edge layer simultaneously zeros out | Without dimming the blob, the purple and orange in the dark field will overexpose and blur into a mess |
| Orange core drift | translateX ±8%, 2.2 cycles/whole piece | Reaching 15% amplitude makes it visibly "a ball moving" |
| Sentence A blur-out | Word-by-word stagger 0.04, 0.10 each, inQuad, blur→8px | inQuad makes the disappearance accelerate, read as "swallowed by light" |
| Sentence B blur-in | Word-by-word stagger 0.06, 0.11 outQuint + purple→white within 0.16 | Color settling is slightly later than entrance; turning white only upon settling is the signal of "finalization" |
| Sentence switch gap | Sentence A finishes t≈0.64 → Sentence B starts 0.76 (≈0.6s textless) | Cross-fading blurs the two sentences together; a gap conveys "turning the page" |

## Known Pitfalls
- The white blending edge layer (blobC) only works on light backgrounds and must be collapsed via `1−flip` during the flip, otherwise a patch of gray mist remains in the dark field
- DEEPP/PURPLE is the **core light color** of this effect, not a brand color slot; replacing it with project colors requires swapping the three blob layers + Sentence B text color as an entire group. Swapping only the text color will detach it from the background
- The copy is a neutral placeholder ("For many years" / "everything changed"); the rhythm of word-by-word stagger depends on word count and length, so switching sentences requires recalibrating the 0.04/0.06 intervals
- The background writes `background` frame-by-frame via JS (`mix()` outputs solid colors); do not use CSS transitions, otherwise colors will be indeterminate when seeking to arbitrary frames

## Reference Implementation
reference-implementations/effects/aurora-background-flip/
(AuroraBloomBgFlip.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is prohibited.
