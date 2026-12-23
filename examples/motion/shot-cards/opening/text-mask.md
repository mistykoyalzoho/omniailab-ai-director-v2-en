---
name: omniailab-motion-text-as-mask
description: Text video mask - Ultra-thick headline with product footage slowly panning inside, ending with the glyph scaling up 26x to overflow, and internal footage taking over the full screen.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Text Mask

Applicable: Opening or chapter card combining a brand word/slogan with product footage; the text is the door, the product is inside the door.
Duration: 5s (hold 20f + drift within text 80f + zoom-in take-over 30f + static 20f)
Energy: Medium-High (steady drift segment, single explosive take-over segment)

## Intent
Titles and product footage fighting for screen space is an old problem—putting text first then footage is too slow, putting footage under text creates crowding. This pattern unites the two: the glyph itself is the mask, the product is revealed only through the strokes, and the audience reads both the word and the footage texture simultaneously. At the end, the glyph expands and overflows the frame, and the product naturally takes over the full screen—telling the story of "stepping from the brand word into the product" in a single shot, also serving as a chapter transition (belonging to the same family as the C-type Cavity-Through Transition: there the camera drills into the glyph cavity, here the glyph expands itself; the former moves the camera, the latter moves the door).

## Motion Core
- Dark background + SVG white text on black background data-URI handed over to CSS `mask-image`, with the mask layer wrapping the product footage.
- Intra-text drift: Product layer `scale 1.15` + constant velocity `translateX ~220px/80f`—the glyph remains static while the content flows, creating the illusion of "a world outside the window" as the core technique.
- Zoom-in take-over 30f single segment `bezier(0.4,0,0.2,1)`: Mask wrapper `scale(1→26)`, **`transform-origin` must be pinned inside a solid stroke** (demo uses 61.5% of the L vertical stroke)—pinning it in the cavity void will reveal the background color after zooming in.
- Content layer inverse compensation: Wrap in a `scale(1/maskS)` layer to offset the mask zoom, ensuring the product footage does not geometrically distort with the mask (a mirror image of the same critical vulnerability in the Shot Hand-off F pattern: "window geometry and intra-window scene driven synchronously").
- Take-over safety net: Overlay an unmasked full-screen layer sharing the same `translateX`/`scale` transformation in the later zoom-in segment (`endT 0.25–0.9`) with a fade-in—pure mask scaling leaves dark background residues at the stroke seams.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Font Size / Weight | ≥360px / 900 | Strokes equal the viewport—thin weights cram the product into door cracks. |
| Drift Speed | ~2.75px/f constant | Too fast and the intra-text footage becomes unreadable; choose the drift axis where footage information is densest. |
| Zoom Ratio | 26x (matched to glyph/frame ratio, enough to fill the void) | Insufficient ratio leaves stroke-edge ghosting visible during the take-over frame. |
| Ending | True static after take-over ≥20f | R1; the take-over completion frame should land the product on the standard composition. |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not final production specs; initial production runs must re-verify with real assets.
- Product footage revealed inside the text is watched under a close-up throughout—real assets must first pass the high-resolution rasterization technique of aesthetic guideline Q2, as low-magnification crops will blur into a mess inside the strokes.
- Manual origin values will fail after changing words/fonts—check the zoom direction post-rendering; micro-adjust the origin if the void is off-center (same as the cavity drift pitfall in C-type Cavity-Through Transition).
- Do not use in the same film as the C-type Cavity-Through Transition—both feature "a world growing out of text," and the audience will perceive it as using the same trick twice (P4).
- The `transform` of the mask layer and content layer must be driven separately (wrapper scales / content inversely compensates); combining them into a single layer causes the product to bloat into 26x garbage along with the glyph.

## Reference Implementation
reference-implementations/opening/text-mask/
(TextAsMask.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
