---
name: omniailab-motion-floating-glossy-label-pills
description: Four pieces of light gray dashboard wireframe Each panel has a high-gloss capsule label lined up horizontally., Orbital three beats transposed to the right(Get up slowly→mid dash→Slow down, The first shot is slower with a long tail), The one in the center will be enlarged and made clear, Both sides shrink to 0.62 And it sinks and becomes faint and slightly blurred, forming a corridor feeling., The cursor slides diagonally from the upper right to the last glue
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# floating highlight label

a word: Four pieces of light gray dashboard wireframe Each panel has a high-gloss capsule label lined up horizontally., Orbital three beats transposed to the right(Get up slowly→mid dash→Slow down, The first shot is slower with a long tail), The one in the center will be enlarged and made clear, Both sides shrink to 0.62 And it sinks and becomes faint and slightly blurred, forming a corridor feeling., The cursor with black outline and white border in the last section slides diagonally from the upper right to the right end of the last capsule and stops.
Use cases: Versatile horizontal enumeration(Feature A–D One screen each); Product overview, Function tour paragraph, Can also be used as a landing page hero The bottom of the cycle
Duration: approx. 4.0s(120f@30fps)
Energy: Medium(Three-beat transpositions form the beat, No explosive points; The cursor is the closing attention handover)

## Intent
Displaying the four functions one by one in full screen will cause four cuts, The audience has to be repositioned every time.Corridor style carousel only one vision
Center: The center piece is the protagonist, The neighbor's edges are exposed on both sides to tell the audience"and more, This is the same queue".
The cursor at the end is intentional: It takes the narrative from"The system is playing automatically"hand back"This is operated by one person", For the next shot
Interactive lens for handover.

## Core motion design
- This is**Technique template**: All panel contents are general wireframe Placeholder(top bar + Left navigation + three column cards /
  Line chart dashboard / List form / Four page types of form switch list), Use only gray strips and color blocks to spell out, In one piece when landing
  Just replace it with a screenshot of the real page
- The track is a three-shot fit from frame-by-frame measurements., written in `BEATS` inside: starting point 0.200 / 0.483 / 0.688, itinerary
  0.185 / 0.150 / 0.150.normalized progress pair `inOutCubic` Excellent fit(Get up slowly→mid dash→Slow down),
  **No**common"Fast in and slow out"
- First shot with long tail, Weighted blending of two curves: `0.85*seg(t, b, b+0.185, E.inOutCubic) +
  0.15*seg(t, b, b+0.28, E.outCubic)`: The subject is 0.185 completed within, left 15% drag to 0.48 Just take it in,
  So the first beat reads obviously softer than the last two beats.
- The opening has the finishing margin of the previous beat: `trackX = -11 * (1 - seg(t, 0, 0.19, E.outQuart))`, t=0 time
  Orbit left 11px, in 0.19 Slowly return inside: As soon as I enter the painting"Finishing up"rather than starting from a standstill
- circular orbit: `wx = ((trackX - i*SP) % RING + RING*1.5) % RING - RING/2`(SP=232,
  RING=4*232), Fold each piece in ±RING/2 in the window.In any shot, there is guaranteed to be a neighbor on the left and right in the frame.
  edge, Corridor goes on and on
- All attributes are determined by centrifugal distance `d = min(1, |wx|/SP)` drive: `scale = lerp(1-d, 0.62, 1)`,
  `opacity = lerp(min(1, (1-d)*2.4), 0.78, 1)`, `blur = d*1.3px`,
  `zIndex = (1-d) > 0.5 ? 2 : 1`
- Panel and capsule sinking curve**different**: panel `translateY(d*80)`, capsule `translateY(d*92)`:
  Capsules sink more, During centrifugation, it will be close to the top edge of the panel(Measurement center y from 45 sink to 102)
- capsule"Highlights"It's made of three layers.: 180° Gradient(bright→Lord→deep)+ The inner shadow is white above and dark below
  (`inset 0 2px 3px rgba(255,255,255,.65)` / `inset 0 -4px 8px rgba(34,39,47,.5)`)+
  one 76% wide white gradient shine Cover it 38%
- cursor: `seg(t, 0.717, 0.90, E.outQuart)`, opacity in 0.717→0.725 within**hard cash**(approx. 2f),
  Location from (403,36) Slow down to (281,56), After that, it almost stopped(per frame <1px)
- The three drifting fog blocks move in different periods sin/cos(`t*2π*0.5` with `t*2π*0.4`), is the only one that has nothing to do with orbits
  background active layer

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Take some shots | 0.200 / 0.483 / 0.688, itinerary 0.185 / 0.150 / 0.150 | The first beat is slower than the last two beats 23%(Slower with long tail): This unevenness is a result of actual measurement., Change it to equal length and read it as a mechanical video |
| first shot long tail | 0.85×main curve + 0.15×`outCubic(0.28)` | 15% The weight of 1.5 twice as long; The weight is adjusted to 0.3 The above tail will drag so much that it can be seen"Still moving" |
| transposition curve | `E.inOutCubic` | Slow starting and slowing down is the key; Change outQuad(Fast in and slow out)Read immediately as being thrown away, The calmness of the corridor disappears |
| opening margin | Left deviation 11px, 0.19 within outQuart return to position | 11px Yes"The last shoot just ended"amount of suggestion; If reset to zero, the opening will be dead., >30px will be read as another transposition |
| center distance | SP=232px(panel W≈252) | SP < W When neighbors press the center panel edge; SP Than W slightly smaller(232 vs 252)Exactly"Expose a part"source |
| ortho scaling | `lerp(close, 0.62, 1)` | 0.62 is the actual measured value; >0.75 Regardless of time and priority, <0.5 Neighbors are so small that they read as thumbnails rather than homogeneous panels |
| adjacent sinking | panel `d*80px` / capsule `d*92px` | The difference between the two curves(12px)Let the capsule stick to the top edge of the panel during centrifugation; If you change it to the same value, you will see the capsule hanging above the panel. |
| orthotransparent/blurry | opacity lower limit 0.78, blur `d*1.3px` | **The adjacent position must still be clearly visible**: The edges of adjacent panels are always exposed on the left and right sides of the original film.; opacity pressed to 0.4 or blur >3px The corridor is broken |
| cursor | 0.717 hard cash(2f), outQuart slide to 0.90 post-still | Hardly"The pointer is already there"; Give it a fade that will read UI element appears.outQuart The strong deceleration is the physical instinct of the mouse. |
| content coordinate system | internal 330×255, Whole `scale(252/330)` | all wireframe The pixel value is written in 330×255 inside, Changing the panel size only changes the CS one place |

## Known pitfalls
- There is only one hue source for the entire card: `ACCENT` and its `ACCENT_LIGHT` / `ACCENT_DEEP` third gear, plus the corresponding
  `A_RGB` / `AL_RGB` / `AD_RGB` weight(For gradients and shadows).If you want to change the brand color, change this 6 variables, miss
  RGB portions will appear"The capsule has changed color but the haze is still the same color"
- exception: Status color block for table rows(light red/light green)Switch with form(open=blue `#2f7de1`)Yes**reserved functional colors**,
  Don't follow ACCENT Peel: They express semantics rather than brand
- The track shooting points are measured and fitted frame by frame from the original film., Not a designed integer.Don't"Align easily"Arrive 0.2/0.5/0.7,
  The long tail of the first shot and the last two shots are simply the identifying features of this dynamic effect.
- Only finished in three beats 4 in block 3 transposition(0→1→2→3), The last panel is at 0.838 Then it has been centered all the way to the bottom, approx. 0.16
  (19f)of rest: This period of rest is for the cursor to slide into place., not blank
- `phase: i*1.9` in groups calculated but**not used**(Orbital position is determined by `wx` Circular Conversion Decision).
  Can be deleted during transplantation, Don't make the mistake of thinking it's involved in phase control
- panel W/H, SP, PANEL_TOP, capsule top Both of the two sinking slopes are 480×270 Actual measured constants under cutting system.
  Changing the canvas proportions requires a complete re-marking, Changing one place alone will destroy it"The capsule sticks to the top edge of the panel"coupling
- capsule copywriting Feature A–D with wireframe The content is all placeholder.`rand(i)` The resulting skeleton bar width is deterministic
  pseudorandom(Rendering is reproducible), Do not change to `Math.random`
- Cursor end point (281,56) It's marked against the right end of the last capsule..Changing the capsule copy will change the capsule width, The cursor will stop wrongly
  location: If the copywriting changes, the cursor end point must be re-marked.

## Reference implementation
reference-implementations/ui-entrance/floating-highlight-tag/
(FloatingGlossyLabelPills.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
