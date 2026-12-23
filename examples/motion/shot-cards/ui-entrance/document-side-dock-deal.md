---
name: omniailab-motion-doc-park-left-pill-deal
description: The document does not fade out but slides out to the left, revealing only about 35% wide and reduced to 0.92, On the right side, three pills are dealt slowly according to the narration's rhythm on a white background.(outBack pop in), After each picture is finalized, the subtitles below are deepened word by word., The entire sentence fades out before the next one comes, The document on the left automatically scrolls extremely slowly throughout the entire process."being read"
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Document Side Stop Issuance

Use cases: Narration driven"Analytical conclusions are given one by one"paragraph; Document understanding, Reasons for recommendation, Core explanatory shots of review products
Duration: approx. 5.8s(174f@30fps)
Energy: Low(Slow dealing tempo, No peaks in the entire film; Stay active with automatic scrolling)

## Intent
The conclusions should be given one by one, Only the audience will remember.But if you fade out the source document, The conclusion becomes a castle in the air: audience
I don't know where these words come from.The solution to this card is**Keep the source in the picture**: The document resides on the left and only a section is exposed., Still there
scroll slowly(Indicates that it is being read), Each conclusion on the right comes from this document..The pace of dealing cards is deliberately slow,
This is to give the narrator time to finish his sentence..

## Core motion design
- stay(park)Not fade out: `seg(t, 0.06, 0.24, E.inOutCubic)` drive
  `translateX(0→-55%) scale(1→0.92)`, `transform-origin: 0% 50%` Make the zoom anchor to the left edge,
  The document will not leave the left side of the frame when zoomed out: In the end, we just showed up 35% wide
- Permanent automatic scrolling: `doc.inner.style.transform = translateY(-(t*3 % 1) * 40)`, content height
  more than containers 60px, Go through the whole movie 3 integer periods each 40px.Guaranteed mold taking t=1 time back 0, The final frame is stable
- slow deal: The starting point of the three pills is written in `T0 = [0.26, 0.48, 0.70]`: interval 0.22(approx. 38f / 1.27s),
  This is the length of a short narration, No UI regular stagger
- Two curves for each pill are parallel: `o = seg(t, f, f+0.035, E.outQuad)` tube transparency(Fast, approx. 6f),
  `b = seg(t, f, f+0.062, E.outBack)` tube `translateY(14→0) scale(0.94→1)`(slow, approx. 11f
  with overshoot): see first, Settle down again, More than a single curve"catch"feel
- Four paragraphs of subtitles: starting point `cs = f+0.05`(Make an appointment after the pill settles 3 frame), `show` use 0.02 The window appears quickly,
  `inn` Word by word deepen the spread `(ce-cs)*0.7` on, `ce` It is the starting point of the next picture minus 0.03(Last card ce=0.98),
  `out` in `ce-0.05→ce` fade out: Each subtitle is cleared before the next pill is admitted., There is always only one sentence in the picture
- The final state of the pill is a static list(`top = 54 + k*48`), After all three pictures are placed, they remain on the screen., read as
  "The list of conclusions has taken shape"

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Starting point of licensing | `T0 = [0.26, 0.48, 0.70]`, interval 0.22(≈38f) | The interval is the length of the narration sentence; pressed to 0.12 subtitles below"Deepening word by word"Too late to finish, The subtitles read as if they flashed and then disappeared. |
| dwell window | 0.06→0.24(inOutCubic) | Must be taken on first pill(0.26)Received before; Overlap will occur"The document is still slipping, Pills are being distributed"of turbidity |
| dwell amplitude | `translateX -55%` + `scale 0.92`, Ruyue 35% | Show too little(<25%)Document becomes decorative and lost"Source"Semantics; Showing too much, the right side can't fit 172px wide pill |
| pill transparency window | 0.035(≈6f, outQuad) | being shorter than the displacement window is intentional: Realize first and then stabilize; Two windows of equal length will read as normal fade-in |
| pill displacement window | 0.062(≈11f, outBack), y 14→0, scale 0.94→1 | outBack The overshoot is"The cards are dealt and dropped on the table"feel; Change outCubic will become dull and float up |
| subtitle delay | `cs = f + 0.05`(≈9f) | The pill has settled(0.062)Subtitles will be added later; Subtitles will appear before the conclusion. |
| Subtitles deepen the journey | `(ce-cs)*0.7` | accounting for the visible time of the sentence 70%, end 30% It is a fully real static reading time; tune to 1.0 The subtitles will fade out as soon as they are read. |
| autoscroll | `t*3 % 1` × 40px(3 integer periods) | 3 The cycle is in 5.8s Make an appointment 0.7px/f, Yes"Reading"suggestive speed; >3px/f It will grab attention and become a scrolling display. |

## Known pitfalls
- The number of periods for automatic scrolling must be an integer, Otherwise, the last frame document stops at half cycle, The position is not right when taking the next shot;
  This is what happens when you change the duration 3 To re-select(Content overflow is fixed 60px, Displacement is programmed 40px, The two cannot exceed)
- The last subtitle `ce = 0.98` means it is in 0.93→0.98 fade out, There are only three pills left in the last frame and there are no subtitles.To
  Leave the last sentence to the end, take the last card `ce` Change to >1 and remove out
- The location of the pill is written as `left:214px, top:54+k*48`, wide 172px, Yes 480 Wide canvas underlay and resident post document
  (exposed about 87px)matching set of numbers.Changing the document retention range must be changed simultaneously PX, Otherwise the two overlap
- Three pills copywriting(Quick Start / Bundle Plan / Starter Kit)and the three subtitles are all placeholders, and subtitles
  Length directly affects"Deepening word by word"Reading speed: After replacing the actual copy, readjust it to the new sentence length. `inn` itinerary
- Write down the number of pills as 3(`T0` length).Add to 4 Not enough time: The starting point of the last card will exceed 0.9, subtitles at all
  Endless walking; 4 Above the paragraph, consideration should be given to shortening the single sentences instead of cramming them into
- subtitled `ce` Depend on `T0[k+1]`, Changing the starting point of any subtitle will also change the visible duration of the previous subtitle.: this
  It's an intentional linkage(Subtitles always fill up until the next one), But when adjusting parameters, you should realize that they are not independent parameters.

## Reference implementation
reference-implementations/ui-entrance/document-side-dock-deal/
(DocParkLeftPillDeal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
