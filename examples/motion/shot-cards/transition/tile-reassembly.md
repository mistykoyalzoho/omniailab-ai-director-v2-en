---
name: omniailab-motion-mosaic-reframe
description: 12 tiles morph between a regular grid, a feature mosaic, and a diagonal cascade. Interpolate position, width, and height separately, stagger their timing slightly, and hold between layouts.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Mosaic reframe

Applicable to: "Multiple views of the same batch of content" display transition: display of portfolio/template library/album product layout capabilities
Duration: Approximately 6.0s (180f@30fps; emerging 0 – 0.6s · A → B 1.6 – 2.5s · hold · B → C 3.7 – 4.8s )
Energy: Medium (continuous flow of rearrangements, no explosive points, calm temperament)

## Intent
Let the audience see "the layout itself is thinking": the same 12 piece of content changes from a neat archive state (grid) to a prioritized curatorial state (feature mosaic), and then to a dynamic state with attitude (diagonal waterfall). The three-paragraph layout is the three narrative tones, and the transformation process is the product capability.

## Core animation
- Three sets of layouts are hard-coded as coordinate tables: A=4 × 3 regular grid; B=6 × 4 cell mosaic (the first piece occupies 3 × 2); C= diagonal waterfall`x=1+i*6.4, y=-7+i*7.6, rot=-15+i*3°` incremental rotation
- Each pair`x/y/w/h/rot` five channels**independent interpolation**(`acc` Look up the table by segment + smoothstep), do not go to transform overall scaling - real changes in width and height, rounded shadows are not deformed
- Segment window A → B t=0.26 – 0.42, B → C t=0.62 – 0.80, leaving hold reading layout ≥ 0.2 in between
- Chip by chip stagger`i*0.007`(Approximately 2 frames per slice): Rearrangement sweeps like a wave rather than flickering across the page
- The opening scene emerges piece by piece:`i*0.012` Peak shifting + scale 0.82 → 1 + opacity ( outCubic ), the first piece is always zIndex elevated (it is the main picture of the mosaic segment)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| segment window| Deformation of each segment 0.16 – 0.18, hold ≥ 0.2| hold is the breathing position of reading the layout, compressed to < 0.1, three sections are merged into one|
| Micro stagger| 0.007/ slices (≈ 2 frames)| 0 = The whole page mechanical flicker; > 0.02 The wave is too obvious and overtakes the page itself.|
| waterfall parameters| Pitch 6.4/7.6%, rot − 15 °+ 3 °/piece| Increasing rotation is the soul of "string"; equiangular will degenerate into a diagonal grid|
| mosaic big bit| First slice 3 × 2 cells| Changing the slots table can rearrange the primary and secondary; ensure that there is an anchor point ≥ 2 × 2|
| emerging rhythm| 0.012/ film + 0.14 duration| The total number of 12 slices is approximately 0.27; when used for transition, the display can be cut off to directly start from the A state.|
| Tile content| Gradient bottom + dots + double information bars (placeholder)| When changing to real screenshots/pictures, keep the overflow:hidden rounded corner container, and interpolate the width and height without cropping the content.|

## Known pitfalls
- Five channels of independent interpolation mean**cannot**Replace with`transform: scale`——The width and height animation will cause the rearrangement of sub-elements. The placeholder content uses percentage positioning to make it adaptive. It needs to be replaced with a real picture.`object-fit: cover`
- C segment tiles intentionally exceed the frame (y from − 7% to 91%). The frame cropping is part of the composition. Do not add padding "repair"
- The three sets of coordinate tables are based on 92% content area + 4% margin. Changing the frame ratio requires recalculation of the entire table.
- After superimposing the segment window with stagger, the final segment B → C ends with 0.887. When adding additional segments, the previous segment needs to be compressed instead of delayed (to ensure that everything is settled before t=1)

## Reference implementation
reference-implementations/transition/tile-reassembly/
 (MosaicReframe.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
