---
name: omniailab-motion-wipe-transitions
description: Two geometric wipes: clock-wipe replaces a page with a full radial sweep; blinds-slice replaces it through 12 staggered vertical strips.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Geometric wipe transitions

Applicable to: A universal transition that does not move the old and new pages, and a geometric boundary sweeps across to complete the handover; it does not rely on suitable elements in the composition and can be used anywhere
Duration: Single Preface ≥ 20f + Erase 32 – 60f + Ending ≥ 40f, about 5s (150f)
Energy: Medium

## Intent
There are three types of transitions in the transition library: the time-travel system (drill in), the hidden-cut system (cover the cut), and the block-based system (the page is
entity). Benka is the fourth clan**Geometry Erase System**——The old and new pages do not move, a geometric border sweeps across
After completing the handover, the erased shape is the semantics: A circular sweep means "the dashboard refreshes a screen of data", B bar sweep
It is "the blinds turn leaf by leaf and change pages". The difference between shot transitions F element mask erasure:
F uses real elements on the page as masks (depending on composition). This card is pure geometry - versatility means positioning.
Select according to semantics: use A for data refresh and B for horizontal advancement and page turning.

## Choose between two variants
| Variant | Method | Use cases |
|----|------|------|
| A clock-wipe | The upper layer of the B page is covered with a fan shape clip-path polygon. The pointer sweeps 360° clockwise from the center of the screen 12 at a constant speed, and B is exposed at the swept point; there are multiple layers of bright lines along the scanning edge| data/ status refresh semantics; dashboard page|
| B blinds-slice | 12 root 160px vertical strip overflow hidden + inner full page negative margin alignment; inside the strip A scaleX(1-p) left edge shrinks, B scaleX(p) right edge expands, staggered timing delay forms a wave, and the bright line on the seam sweeps with the wave| Page turning/advancing semantics; horizontal reading of dynamic pages|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A sector| The center screen (960, 540), the radius 1400 covers the four corners, and the 73 vertex (SEGS=72) is fixed| The number of vertices is constant and dense enough (40+) to prevent sawtooth jump - Mingmen|
| A scanning speed| 30 – 90f pointer 0 → 360 ° pure linear, bidirectional clamp| The radar must move at a constant speed; if it moves slowly, it is not a radar but a pendulum.|
| A bright line| Four layers of SVG line: 26px white 0.35 soft light + 13px white 0.60 + 9px black 0.55 dark stroke + 4px white core| Case study on white background: pure brightening is not visible, and dark strokes must be added; the white line of 3px in the first rendering is too weak, so 1.5x is added to pass.|
| B wave| 20 – 52f: delay= serial number × 2f, each 10f Easing.in(cubic)| The junction point is always x+160(1-p), and there is no bottom in mathematics|
| B bright thread| Three layers of SVG: 16px white 0.45 soft light + 6px black 0.55 dark stroke + 3px white core, in and out 2f fade in and out| Same as A white background case|
| Take off the mask| A 96f / B 52f conditionally unloads all erase structures, and B pages are output directly.| opacity 0 does not count, remains clip-path destroys the complete stillness|
| ending| A 54f / B 98f complete stillness (≥ 40f)| R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The erasing boundary must have bright lines/highlights - wipe without bright lines is read as PPT transition, life gate;
  Bright lines should be outlined with black in light areas and white in dark areas. Both sides should be readable.
- The difference between A and center-matching aperture: iris is a circle exploded from the anchor point (radius is long),
  clock is the angle sweeping (the radius is constant) - don't mix them because they are circles.
- Geometrically erase the entire chip ≤ 2 times, and A/B are not used together with the same chip (two "border sweeps" are read as template sense)
- The bright line fade-out and mask removal must be connected in the same frame (A 90 – 96f fade-out, 96f unload),
  One frame short of that is the residual thread crossing the gang

## Reference implementation
reference-implementations/transition/geometric-wipe-transition/
 (BlindsSlice.tsx / ClockWipe.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
