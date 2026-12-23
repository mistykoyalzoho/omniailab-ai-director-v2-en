---
name: omniailab-motion-research-card-stack-scroll
description: Dark essay cards each 12 One frame flies into the center and is stacked along the lower right axis., Drop zone 1 frame compression, Only the last full clear rendering title+Author+Summary, The cards below are blurred and darkened as the stacking depth increases, revealing only the title bar., background landscape grid Move down synchronously for speed reference
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Thesis Card Overlay Scroll

Use cases: "Read a lot of information/Processed massive amounts of documents"Magnitude explanation; Research, Search class, Capability lens of batch processing products
Duration: approx. 4.8s(144f@30fps)
Energy: Medium-high(Uniform high frequency, No outbreak but continued oppression)

## Intent
What I want to say is"Quantity", But give it once 13 A card will read as a wall.Change to pipeline: Cards are entered one by one, Every one is
read(The last picture is always the one with the full text rendered.), After reading it, it sank into the pile and became blurry..What the audience feels is continuous
throughput, rather than a static heap.background grid Moving down at the same speed is the speed reference: without it, Heap will be read as
"stuck in place zoom out".

## Core motion design
- The timeline uses real frame numbers instead of normalization t: internal `F=144`, Local time for each card `e = t*144 - i*12`,
  Everything is arranged(entrance, pile up, Depth)All with `PER=12` Frames are programmed in beat units
- Admission is 6 frame short action: `seg(clamp((e+6)/6), 0, 1, E.outCubic)`: Note that the starting point is `e=-6`,
  That is, getting stuck before your own beat arrives 6 Frames start flying, `translateY(-40→0)` + `scale(0.94→1)`
- put into position squash: `e ∈ [0, 1.6)` time y axis scale extra times 0.97, Just press 1.6 frame: Too short to read
  deformation, Read only as"Smashed"
- stack drift: After placement `drift = e/12*30`, every beat down 30px, right `XOFF=9`px, form slightly
  axis to the lower right; The existence of the axis makes 13 The cards are not stacked concentrically but in a thick stack
- depth attenuation: `depth = min(1, drift/(30*3))`: Decay to the end within three beats, `blur(depth*4)` +
  `brightness(1-depth*0.25)`; further down `(drift-30*3.2)/(30*1.6)` put opacity pull to 0 Recycle
- The only focus: `focus = floor(f/12)`, only `i === focus` card shows body(Author row + 4 abstract
  skeleton), The rest of the cards body direct `opacity:0` Just leave the title: "The one I am reading"There is always only one
- background grid: `translateY((f/12*30*S) % 24)`, Displacement and card drift Use the same one `GAP=30`
  Derivation, So grid Strictly the same speed as the card stack; Yes 24px Take the mold and make it loop seamlessly

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| beat | PER=12 frame/Zhang, 13 Zhang | 12f Yes"Tight but visible"The lower limit of; <8f The title is too late to read, >20f The sense of magnitude collapses and becomes a one-by-one display |
| Admission itinerary | 6 frame(outCubic), lead time -6 frame | The stroke is only half the beat → Each one is settled before the next one comes; itinerary ≥ PER Sometimes there will be two flying at the same time |
| Entry Displacement/Zoom | `translateY(-40→0)`, `scale 0.94→1` | 40px relatively 96px The card height is small: The card is"fall in"No"fly in"; The scaling difference is only 0.06, Reading as a pop-up window |
| Drop compression | 1.6 frame, y axis ×0.97 | 3% It's an amount that's just perceptible; >6% or duration >3f You will see the rubber deformation |
| accumulation axis | per beat y+30px, x+9px | 9/30 The ratio of determines the axis slope; x Returning to zero will become concentric stacking directly below., The feeling of thickness disappears |
| depth attenuation | `depth = drift/90`, blur 0→4px, brightness 1→0.75 | 90px(3 beats)Completed internal attenuation → There is always only about 3 Zhang is"semi-clear"of; Extending the attenuation distance will make the pile of cards below too thick., Screen becomes dirty |
| recycling window | `drift > 96px` fade out, 48px Inside 0 | If you recycle it too early, you will see the card disappear in the center of the screen.; too late 13 Zhang Quan is present, DOM with blur All expenses go up |
| content coordinate system | logic 420×250, Whole `scale(min(W/420, H/250))` | All pixel values are written in the logical coordinate system, Change canvas size without rearranging; card 296×96, Font size 9.5px All are logical values |

## Known pitfalls
- The number of cards and the beat are bound: `13 Zhang × 12 frame = 156 frame > F=144`, The last two are here t=1 Still on the way to the entrance,
  The last frame is not clean static.To make a freeze-frame ending, Press the number of cards to `F/PER - 1` within(12 frame rate ≤11 Zhang)
- `focus = floor(f/12)` Will exceed the upper limit of card number(f=144 time focus=12, It happens to be the last one): Number of cards added
  Or you need to confirm after changing the tempo focus Will not permanently point to a non-existent index, Otherwise it appears"None of them are clear"
- All time constants are written in 144 frame assumption(`F=144`, `fr=f/F`).The duration must be changed at the same time F,
  Otherwise, the beat will expand and contract at any time., 12 Frame compactness is lost
- The title is 13 A realistic paper title placeholder, `preprint:24xx` The number is generated from the index, Implementation needs to be replaced by projects
  Real document title; `rand(i*5+k)` The generated summary skeleton bar width is deterministic pseudo-random, Don't change to Math.random
- dark card(`INK` Bottom + `#2A2A2A` stroke)press on `#FAFAFA` The shallow bottom is the premise of this set of contrast; card color
  After changing to shallower `brightness(0.75)` The depth attenuation is barely noticeable, Need to use instead opacity or grayscale attenuation

## Reference implementation
reference-implementations/ui-entrance/paper-card-stack-scroll/
(ResearchCardStackScroll.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
