---
name: omniailab-motion-neon-frame-forerun
description: The strong perspective right-angle neon frame is drawn from both ends of the left edge to take shape., The page changes from dark to light within the frame, within the box at the same time components/typography from 3D A soft shadow of the same shape is placed in the sky and falls on staggered peaks, Fitting is completed synchronously as the page lights up., The background neon tube group finally goes out and gives way.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Neon frame first

Use cases: Dark field branding film UI Panel made"debut ceremony"(Frame comes first, Content is lagging behind); Ribbon debuts; neon/The opening of the cybertonal passage
Duration: frame painting ~0.6s + light up&stick down ~2s + background extinguishes ~0.8s; whole section 4–4.5s
Energy: Medium-high(Three layers of action overlapping, But they all serve the same appearance)

## Intent
First set up the frame and then fill in the meat: The neon wireframe runs in both directions like runway lights to circle the position., declare
"Something is going to appear here"; The page changes from dark to light in the frame at the same time, Components take shadow from the air
stick down: The audience sees that the interface is"place"into the box.Three levels of action(frame painting/Page lights up/
Component placement)Must**synchronized occlusion**: The sticking process and the lighting process are advanced simultaneously, slightly lagging
outro, The frame light is eventually merged into the panel glow.The background neon tube group goes out at the end, Give up the brightness
The protagonist completes the ending.

## Core motion design
- neon frame: Strong perspective right angle frame(trapezoid), Draw from both ends at the same time from the center point of the left edge(stroke
  animation), Glow hair; After molding, the frame light gradually merges into the panel glow.
- Page lights up: The panel inside the frame progresses from dark gray to light development(lit window ~54f)
- Component placement: Set of all elements in the frame FloatWrap(Veneer low fly Same model):
  initial elevation 100–150px, easeFall Accelerate sticking, Isomorphic soft shadows converge with height,
  Sidebar top down/The main area is staggered from top to bottom; The attached window is synchronized with the lit window
  advance, slightly lagging ~20f outro
- background: The large neon tube group first brightens the atmosphere, Lights up and tail goes out in the final section(First go out in the middle and then at both ends)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| frame painting | ~18f Running at both ends | Single-head drawing read as drawing; >30f Audiences can't wait for the content |
| suspension height | 100–150px, Shadow follows highly convergent | Jurisprudence: height too small+Start too early=shadow cannot be felt(v3 No. 1 Increased round of rework 1.7x and postponed) |
| Sticky window | Synchronize with lit window, lag ~20f outro | Posting is completed before lighting=Fallen furniture in dark room; Too much lag to read as two scenes |
| stagger | stagger the starting point, Drop overlap parallel | Serial waiting to be cut(General jurisprudence on falling rhythm) |
| background goes out | Lights up and tail goes out in the final section ~22f | If the protagonist is not extinguished, the protagonist will not stand out.; All blackout in the same frame is read as power outage |
| Falling particle size | OK/card level(The original film is UI card level, finer) | The finer the particle size, the more expensive it is; Row level verified readable |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- hanging in the air=clickup Language core signature(Proven taste signals), This card
  with Veneer low fly share FloatWrap mode: If the shadow cannot be felt, it means that it has not been done.
- with Brand frame adsorption Division of labor: That one is where the brand frame clicks.
  beat drama; This card is frame first+Debut ceremony for content posting, The box is just the prologue
- Derived direction memo: View rotation variant(Lens left→Right arc rotation+stick down at the same time)
  Was laid off"Change and read again"(All components are required to be attached at the same time), has converged into Neon frame wraparound fit card

## Reference implementation
reference-implementations/ui-entrance/neon-frame-first/
(NeonFrameForerun.tsx)
Original film source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
