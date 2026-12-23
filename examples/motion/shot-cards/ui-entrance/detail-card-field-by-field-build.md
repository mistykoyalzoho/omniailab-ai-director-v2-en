---
name: omniailab-motion-product-card-progressive-assemble
description: Detail cards are self-created as if they were captured field by field.: Figure→Title→breadcrumb pill in turn pop→The original price was downgraded after it appeared., Accent color new price spring Jump out→The text is revealed line by line and the highlighted blocks are brushed from left to right.→Color card lights up, The entire card process is extremely slow scale push forward
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Detail card is self-built field by field

Use cases: merchandise/Capability display on item details page; "Structured extraction""autofill""Data grows on its own"quasi-narrative main shot
Duration: approx. 5.0s(150f@30fps)
Energy: Medium(Continuous small events are densely arranged, No single point of outbreak; Push forward to maintain a sense of propulsion)

## Intent
A detail card fades in directly, The audience only sees"have a card".Place the card one by one to turn the card into one**being filled in
form**: Each field is in place, The audience's attention is drawn through the card's information structure.: where is the picture, where is the title,
where is the price, What is the focus of the text?.The price downgrade is the only semantic event in the film(No"appear"Rather"change"),
So it is arranged in the most conspicuous position in the middle.

## Core motion design
- For field schedule"recipe frame"writing: `F = f => f/60`, put 60 The frame number of the denominator is converted into t.Figure f=0, Title f=4,
  three pill f=8/10/12, price line f=16, Three lines of text f=30/32/34, Three color cards f=40/42/44 :
  The distance between adjacent fields is only 2 frame, Yes"crawl"density rather than"Display item by item"density
- Each field shares the same placement curve: `seg(t, t0, t0+0.1, E.outCubic)`, Two placement modes:
  `rise` Yes `translateY(6→0)`(Figure/Title/price line/body line), `pop` Yes
  `scale(lerp(E.outBack(k), 0.4, 1))`(pill with color card); For small items pop For large items rise
- Price downgrades occur on f=26(recipe frame), Yes**hard cut**: `oldP` Color change in the same frame(`#17181c`→`#9a9da6`),
  add `line-through`, Font size 21px→15px three things happened together; Immediately after `seg(t, F(26), +0.12)` let
  accent color new price `E.spring(nk, 0.35)` from 1.15 received 1
- Marker highlight: Each of the two highlighted clips has a layer of absolutely positioned `ACCENT_SOFT` bottom block, `transform-origin:
  left center` + `scaleX(0→1)`, window is `F(30+li*2+4)` from, itinerary 0.085(≈5f): than field
  It's pretty fast, read as"One stroke of the pen"
- Breathe whole card: `seg(t, 0, 0.75, E.outQuad)` drive `scale(1→1.06)`, Slowly rise, slowly close, spread in front 75%:
  This layer of movement is independent of all fields, The function is to keep the picture still advancing between dense small events.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| field schedule | recipe frame 0/4/8/10/12/16/30/32/34/40/42/44(`F(f)=f/60`) | Interval between similar fields 2 frame, Cross-class interval 4–14 frame: The density of intervals is the grouping of information; If all are changed to equal intervals, it will be read as mechanical roll call. |
| Single field itinerary | 0.1(≈15f) | The distance is much greater than the distance → There are five or six fields moving at the same time, The picture is"gushing"rather than"point"; pressed to 0.04 The following will become hard flashes one by one |
| rise Displacement | 6px | only 6px, The fields are"sink a little bit"; >20px It will fight with the sense of direction of pushing the entire card forward. |
| pop Start zoom | 0.4 + `E.outBack` | 0.4 is clear"From scratch"; pill Small size with color card, Overshooting will not hit your neighbor, For large items pop It will look cheap |
| price downgrade point | recipe frame 26(t≈0.433) | Arrange on price line(f=16)after 10 frame: must be set aside"Check the original price first"time, If it is placed closely, it will read that it is always a discounted price. |
| new price spring | `E.spring(nk, 0.35)`, 1.15→1, window 0.12 | The only overshoot event in the entire film; When the damping is turned down, it will vibrate twice., Grab attention with the line-drawing action next to it |
| Highlighted | window 0.085(≈5f), `scaleX` from left | 5f is the marker pen speed; >0.15 Read as background color gradient instead of strokes |
| Push the entire card forward | `scale 1→1.06`, window 0→0.75, outQuad | 6% spread on 3.75s It's pure breathing; >12% The card will hit the frame, and 4.5% of padding The text within will be pushed out of the boundary |

## Known pitfalls
- The timetable uses 60 denominator"recipe frame", And the actual duration 5000ms = 150f@30fps.These two sets of frame numbers are incompatible:
  Want to press 30fps The number of frames row events, The recipe frame must first be converted into t Compare again(f=44 → t≈0.733 → 110f@30fps)
- The last field is in t≈0.733 put into position, after 1.3s Only the entire card is pushed forward(and push forward t=0.75 stop):
  An appointment at the end 1.2s completely still.This is time for the audience to read through the entire card, Don't take it for granted bug cut off
- For three lines of text `white-space: nowrap` Write to death without line breaks, card width 78%.It will overflow when changing to longer copy or Chinese text.
  Be `overflow` cut off, The font size and line length must be re-configured when implemented.
- All content is placeholder("Sample Product Title", `$249/$189`, "Placeholder copy for...",
  Three solid color swatches), The field structure itself is the reusable part.The number of fields often changes after switching to real product data.,
  Timetable needs to be grouped by new fields and rearranged at intervals
- Highlight block `t0 = F(30+li*2+4)` Position than the row(`F(30+li*2)`)late 4 recipe frame, The two are coupled
  offset of; The row placement time must be changed and highlighted simultaneously., Otherwise it appears"Highlighted first, Text comes later"
- `ACCENT` / `ACCENT_SOFT` It is the only source of hue in the entire card(new price text + Two highlights), Change the brand color and change this
  Just two variables; The rest are all neutral grayscale

## Reference implementation
reference-implementations/ui-entrance/detail-card-field-by-field-build/
(ProductCardProgressiveAssemble.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
