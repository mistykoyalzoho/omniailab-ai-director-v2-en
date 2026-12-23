---
name: omniailab-motion-brand-frame-snap
description: Brand Color Frame Grammar: A thick solid color frame grows before the content and covers the entire screen, The screen recording window falls into the frame; When switching modes, the entire circle of the picture frame is hard to flip in the same frame.+Window layout same frame change, one borderColor Finish Chapter Navigation/Status prompt/Brand reveals three things
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Brand frame adsorption

Use cases: dual mode/Full sheet packaging layer for dual chapter product sheets(blue=mode A, green=mode B Color coding); Branded package of real screen recording materials
Duration: Single color flip ~4.3s(130f); The frame itself can be used for the entire film
Energy: Medium(Turn color instantly high, The rest of the time it's a quiet wrapper layer)

## Intent
The real screen recording directly fills the screen and has no sense of brand presence., add logo Watermarks are cheap.Use this card once
Bold brand color frame to record screen"framed"Get up: picture frame**appear before content**(Set up the frame first and then place it
draw, sense of ritual), The color of the frame then becomes the semantic encoding of the entire film.: blue=Design, green=Dev
Mode.When switching chapters, the entire circle of the frame is hard to change color within one frame., No gradient, The color is hard to cut"shift gears"
Visual equivalents of sound effects; Layout within the window in the same frame A→B, The corner mark and logo are synchronously changed., Three places in the same frame
Resonance bar"Mode switch"Smash it down.with theme switching Division of labor: That was replaced by UI Ontology
skin color(Have swept the border), This card is replaced by"picture frame"This packaging layer(Same frame without borders),
Semantics are patterns/Chapter switching is not topic switching.

## Core motion design
- For picture frame 4 solid ribbon(Not border Properties), Thickness 0→44px ease-out 18f
  grow out; Turn color = Same frame change background, Frame OK
- Screen recording window spring(damping 16) from below 560px + scale 0.82→1 fall into the frame
  (frame 14 from, The frame grows out of the middle: The frame unformed window comes first will be pronounced as the frame chasing window)
- Flip color frame three things in the same frame: Frame color change + window layout A→B hard cut + Frame with corner mark/window
  Logo word replacement(DESIGN→DEV MODE)
- Flip colors instantly 2 frame white flash pulse(opacity 0.55 Step decay)+ Frame thickness damping
  bounce(exp(-0.22t)·cos(0.9t)·10px), give"shift gears"Feeling of impact

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Frame thickness | 44px(1080p) | Too thin is read as stroke and cannot be read as"framed"; >60px Start eating the content area |
| picture frame growth | 18f ease-out, before window 14f | The picture frame must be erected first: The content comes first to the frame and then the package is read as a remedy. |
| Window in place | spring(damping 16, stiffness 110), y 560→0 + scale 0.82→1 | fall into"inside the box"is the semantic key, The landing point must be completely inside the frame |
| Color turning moment | demo 78f; Stop for a beat(After the window settles ≥30f)Turn over again | If you don't sit firmly, you will turn over., The audience has not been established yet"blue=Current mode"encoding |
| white flash pulse | 2–3f, 0.55→0.19 ladder | Register your eyes"This frame changed"; >4f Robbed cel-flash life |
| thickness bounce | exp Attenuation cos, First picture 10px | Pure hard cut slightly dry; Bounce is"The gear is stuck in"mechanical feedback |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- Color flipping must be in the same frame: picture frame, window layout, Even if the three corners of the text are staggered 2f, "shift gears"It's divided into three small animations
- Color coding must be adhered to throughout the film: No green headings are allowed in blue box paragraphs UI element, After the code is diluted, flipping is just a color change.
- The picture frame is the packaging layer, not the protagonist: Full film color flip ≤2 times, If you read it too much, it's pronounced neon light.(P4 restraint principle)
- The brand color contrast between the two modes should be sufficient(demo blue #3E7BFA / green #1BC47D); If adjacent colors with the same brightness are turned over, it means they are not turned over.
- sound: The color-changing frame is nailed with a crisp mechanical sound click/gear shifting sound, White flash and sound in the same frame; The growth section of the picture frame can be quiet

## Reference implementation
reference-implementations/effects/brand-frame-snap/
(BrandFrameSnap.tsx)
Original film source: figma-devmode 0:28–0:32 + 0:43–0:47

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
