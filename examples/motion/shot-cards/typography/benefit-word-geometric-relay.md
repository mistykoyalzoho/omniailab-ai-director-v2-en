---
name: omniailab-motion-word-relay-geometry
description: Three benefit words each accompanied by an exclusive geometric relay — dashed large circle auto-rotating and contracting → three solid circles trim growing sequentially (phase difference 0.06) → metal sheen sweeping followed by a beat collapsing into pure white; old word shrinks to 0.86 and fades out, new word stroke → fill reveal.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Benefit Word Geometric Relay

Applicable to: Three-point benefit statements (Faster/Better/Stronger); brand value paragraphs; mid-section pacing that requires "one word, one world".
Duration: Approx. 6.0s (180f @ 30fps: three segments of 0.36 duration window each, with 0.04 overlap between segments).
Energy: Medium-high (three-beat progression + continuous geometric motion + background particles, no static frames).

## Intent
Three-point benefit statements are most prone to becoming three hard-cut title cards. The relay approach equips each word with a set of
**geometry that belongs exclusively to it**: a dashed circle represents "rotation" (faster), three interlocking circles represent "interlocking" (better),
and a metal light sweep represents "material hardness" (stronger) — the geometry itself argues on behalf of the adjectives. The third word
receives an upgraded treatment (sheen sweep + collapse to white) because it is the conclusion. Twenty floating background dust particles
stitch the three beats into a continuous space, otherwise, it remains just three cards.

## Core Motion Design
- Three segments with overlapping timeframes: `[0, 0.36] / [0.32, 0.68] / [0.64, 1.0]` — entry window for each segment
  is 0.07 (≈13f, outCubic), exit window is 0.05 (≈9f, inQuad, landing at the end of the segment),
  and the 0.04 overlap acts as a handoff rather than a hard cut; the final segment has no exit (concluding at the end of the clip).
- Double-layer text for each word (56px/800): `outline` layer `-webkit-text-stroke:1px #6a7186`
  + transparent fill, `fill` layer pure white — **stroke arrives first, fill is revealed afterwards**.
- The fill of the first two words wipes in horizontally: `fill.clipPath = inset(-20% (1-fillp)·100% -20% 0)`,
  `fillp = seg(t, t0+0.06, t0+0.18, E.inOutCubic)`, while outline opacity
  drops to 0.25 (`1 - fillp·0.75`, leaving a trace of the stroke as a ghosting effect).
- The dashed circle of the first word (r=100, `stroke-dasharray:5 7`): `scale(lerp(grow,0.4,1))`
  grows from 0.4 to 1, while simultaneously `rotate(-90 + t·30)` — **driven by the global time `t` for rotation**, so it
  keeps rotating continuously throughout its segment rather than stopping once grown; the three solid circles of the second word (r=62, x-axis
  -110/0/110) execute SVG trim: `pathLength=1` + `dasharray=1` + `dashoffset`
  shrinks from 1 to 0, with the three circles growing sequentially at delays `d = 0/0.06/0.12`, and trim shrinking back in reverse upon exit.
- Stronger's sheen: `linear-gradient(100deg, ...#fff 50%...)` + `background-size:280%`
  + `background-clip:text`, `backgroundPosition` sweeps from 100% to 0%
  (window t0+0.08→+0.26, inOutCubic), followed by `white = seg(t0+0.27, t0+0.34)`
  replacing the sheen with a pure white fill and applying an 18px white glow.
- Unified exit via `scale(lerp(tout, 1, 0.86))` scaling down and fading out (**scaling down rather than scaling up**, read as
  "retreating" rather than "rushing out of frame"); 20 background dust particles
  `y = (1 - ((t·sp + ph) % 1))·110 - 5` (%), with varying speeds `sp = 0.5 + rand·0.8`.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|---|---|---|
| Three segments | 0.36 each (≈65f), 0.04 overlap (≈7f) | Approx. 2s per word is the lower limit for "reading the word + viewing the geometry"; overlap <0.02 reads as a hard cut, >0.08 causes the two words to fight on screen |
| Entry/Exit windows | Entry 0.07 outCubic / Exit 0.05 inQuad | Exit being shorter than entry is correct (retreating must be decisive); using an "out" curve for exit reads as "reluctant to leave" |
| outline→fill | Window 0.12 (≈22f) inOutCubic, outline leaves 0.25 | Leaving a bit of stroke for ghosting is the source of texture; dropping to 0 makes the text look flat; window >0.25 makes the wipe-in feel sluggish like a loading bar |
| Dashed circle | r=100, `dash 5 7`, scale 0.4→1, rotation `t·30`° | Rotation tied to global time `t` so it never stops — this is the proof of "fast"; scale starting >0.7 loses the sense of "growing out" |
| Trim growth | `pathLength=1` + dashoffset 1→0, phase difference 0.06 | Phase difference is the key to "interlocking sequentially", simultaneous growth reads as three independent circles; window 0.12 converges synchronously with fill |
| Sheen sweep | `100deg` gradient, `background-size:280%`, position 100%→0% | 280% ensures the white band occupies only a small fraction of the word width (= metallic highlight); at 100% the entire text brightens together rather than a sweep |
| Collapse to white | `seg(t0+0.27, t0+0.34)` ≈13f + 18px glow | This beat is the film's only "conclusion" treatment; deleting it makes the three words flat with no landing point for the third benefit |
| Font size & palette | 56px/800, stroke `#6a7186`, geometry `#565e78`, background `#07080c`, 20 dust particles | Geometry color slightly darker than the stroke establishes hierarchy, geometry brighter than the text steals the protagonist's spotlight; dust particles are the glue stitching the three beats into one space, >40 particles reads as snow |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are tuning starting points rather than finalized production specs;
  initial production runs must be verified against real assets.
- **The three words must be three points of the same syntactic structure (demo uses comparative adjectives, 6–8 letters)**:
  Timeframes are evenly split, and when word length variance is large, the geometry (circle radii, spacing) uses hardcoded coordinates,
  causing long words to push past the dashed circles or overlap with the interlocking circles — changing the word list requires synchronizing `CIRC_R` and x-offsets.
- `-webkit-text-stroke` is a prefixed property: specific to Chromium/WebKit, under Firefox the stroke layer
  becomes directly transparent (words disappear). Remotion rendering runs on Chromium without issues, but preview environments require caution.
- Exit trim is calculated by directly subtracting "entry trim minus exit seg": if the two windows are too close
  (segment length <0.2), it will start shrinking before it finishes growing, resulting in the circle only drawing a tiny segment.
- The sheen layer and fill layer are overlapping DOMs: switching relies on opacity crossfading; if the `white` window
  and `sh` window are tuned with insufficient overlap, there will be 1–2 frames where both layers are semi-transparent (text appears grey).
- The upgraded treatment for the third word can only be applied once: if all three words in the piece use sheen, it loses the conclusion feel
  (P4 de-duplication principle); audio-wise, the three entrances are three rhythmic points, and the collapse-to-white of the third word deserves
  a distinct heavy accent, see `sound-design.md` for mixing discipline.

## Reference Implementation
reference-implementations/typography/benefit-word-geometric-relay/
(WordRelayGeometry.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is prohibited.
