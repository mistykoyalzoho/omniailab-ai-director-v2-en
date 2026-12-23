---
name: omniailab-motion-depth-layer-moves
description: Two layered-depth moves: a multi-layer parallax slide uses a 3-layer speed gradient; a simulated dolly-zoom holds the subject in place as the background expands or compresses.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Multiplane parallax camera

Applicable: Flat screenshots require "thick" paragraphs; use dolly-zoom for dramatic charging moments (one piece ≤ 1 times)
Duration: Parallax slide 4 – 5s continuous; dolly-zoom 3 – 4s one-way travel
Energy: Parallax = medium (texture type); dolly-zoom= medium high (sense of pressure gradually increases)

## Intent
Full-page panning is "looking at the page", and layering depth is "in the space of the page". Parallax slider gives traverse movement
Add depth (Disney multi-plane camera principle, Linear film has the same texture); fake dolly-zoom
The other way around - the protagonist remains motionless while the world presses in, building up momentum for the dramatic moment.

## Core animation
- **Parallax slider (3 layer)**: Background full page (coefficient 0.35 + blur 2px + desaturation
  0.92 + opacity 0.85, retreat to the environment), mid-ground real card slicing (coefficient 0.7,
  Main reading layer, no blur), foreground float (coefficient 1.4 + blur 3px, swept lens).
  The same drive displacement multiplied by the coefficients of each layer
- **Pseudo dolly-zoom**: The main HD card is fixed on the px pin screen (does not participate in any transformation);
  Background layer (full page + card group in one) scale 1 → 2.25 Expand from the center of the screen + blur 0 → 3.5px
  Gradually deepen; the shadow of the subject deepens as the process progresses (12 → 28px offset) to strengthen the "nailed feeling"
- Both models do not dismantle the real page layout: the entire page is layered as a whole, and independent elements are separated into separate layers using slices.
  ——The relationship between layers is "depth of field", not "the page is torn apart"

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Parallax layer coefficient| 0.35 / 0.7 / 1.4 | Gradient ≥ 2 times to distinguish between layers; number of layers ≤ 4 to prevent overload|
| hierarchical anchor| Front and rear background blur + background desaturation| There is no blur/ saturation anchor, which reads "patch flying around"|
| dolly expansion stroke| scale 1→2.0–2.5 | The stroke is small and the sense of pressure is insufficient; the background opacity ≤ 0.6 prevents reading failure.|

## Known pitfalls
- Main reading layer/body must have HD textures and no blur - the audience is reading it
- The combination of parallax and PageCam rot 3D (oblique parallax) has not been verified, and the actual rendering of still is confirmed
- dolly-zoom is "drama seasoning": one piece ≤ 1 times, parallax slide for daily paragraphs
- Parameters were approved after tuning with placeholder assets, not finalized in production; revalidate after the first production use.

## Reference implementation
reference-implementations/camera/layered-parallax-camera/
 (DollyZoomReal.tsx / MultiplaneReal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
