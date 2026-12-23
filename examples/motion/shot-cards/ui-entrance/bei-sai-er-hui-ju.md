---
name: omniailab-motion-bezier-source-converge-merge
description: Each of the four source nodes on the left has a thin Bezier curve connecting to the same convergence point on the right., The curve first shifts peaks from left to right draw-on, The node slides along its own curve to the convergence point and accelerates in three stages until it disappears., Accent color packets glide along the entire path, After the annexation is completed, the curve is erased from the left end in reverse direction, leaving only the circular logo.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# bessel convergence

Use cases: "Multi-source integration/unified access/data gather"core mechanism lens; Integrate, aggregation, Description paragraph of single entry product
Duration: approx. 5.6s(168f@30fps)
Energy: Medium(Long mirror slowly advances, Staying alive by packet glide; The moment of annexation was the only small high point)

## Intent
"We unified the four sources"It's an abstract sentence.This animation turns it into a visible physical process: First establish four independent
path(draw-on Yes"Connected"), Let the four sources really follow the passage into the same point and be sucked in.(zoom out
Arrive 0 Yes"annexed"), Finally, erase the passage and leave only the logo.("There is only one now").Each of the three narratives has a clear
start and end, The audience can read the cause and effect without the need for narration.

## Core motion design
- path geometry: each `d = "M -22,y L 74,y C 186,y 214,120 332,120"`: The starting point is outside the frame -22,
  74 is the resident bit of the source node, The next section has three Bezier bends towards the convergence point. (332,120).The only difference between the four is the starting point y
  (36/92/148/204), So their curvatures are naturally different, The import angle is also different
- draw-on use `stroke-dasharray = len` + `dashoffset = len*(1-draw)`, `seg(t, 0.04+i*0.045,
  +0.17, E.outQuad)`: 0.045 The staggered peak makes the four lines seem to be connected in sequence instead of lighting up together.
- For node positioning `getPointAtLength`: first prime The stage starts with 40 Step scan to find x≈74 Corresponding path ratio
  `f0`, runtime `frac = f0 + (1-f0)*conv`, `conv = seg(t, 0.34, 0.74, E.inOutCubic)`:
  The node is**along true curve**Go, Not interpolation between two points
- three-step reduction: `conv < 0.75` time 44→15px(Lose weight slowly), `conv ≥ 0.75` time 15→0px(finally
  1/4 Trip lost): The dimensional change rate of the rear section is that of the front section 4 twice as much, this is"sucked in"sense of acceleration;
  Font size follows `size*0.26` Synchronous contraction, Labels will not be detached from nodes
- packet: `pkCycle = (seg(t, 0.1, 0.74, E.linear)*2) % 1` Go two integer periods, Luke
  `i*0.13` phase shift; For transparency `1 - |cycle-0.5|*0.6` Make the package brightest in the middle of the path, light at both ends:
  Avoid seeing packages appear out of thin air at the starting point
- Erase: `erase = seg(t, 0.78, 0.9, E.outQuad)` put dashoffset push to negative value(`-erase*len`),
  So the dotted line starts from**starting point**direction to retreat, direction and draw-on On the contrary, read as"Access reclaimed"
- logo: `seg(t, 0.16, 0.26)` fade in and out 0.7 put in 1, annexation moment(0.7→0.78 outBack add 12%,
  0.78→0.86 outQuad reduce back)do a receive pulse; end `endCap` subtitles in 0.84 fade in

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Number of sources | 4 Article(y=36/92/148/204, spacing 56) | 4 Bars are desserts with obvious differences in curvature and no knotting.; >6 The Beziers in the middle strips almost overlap., Can't tell the difference at the merge angle |
| draw-on | starting point `0.04+i*0.045`, window 0.17, outQuad | 0.045 The staggered peak of approx. 7f; Return to zero will be read as four lines brushed together., lose"Route by route"semantics |
| convergence window | 0.34→0.74(inOutCubic) | Take up the whole film 40%, is the main paragraph; inOut The slow rise is"start", Slow harvest is"in place", Change linear Immediately become a uniform conveyor belt |
| three-stage zoom | 44→15px(before 75%)→ 0(after 25%) | turning point 0.75 The farther back you are, the more sudden the inhalation will be.; move it to 0.5 will become"Shrink all the way", It was gone as soon as it was annexed. |
| packet period | 2 integer periods(0.1→0.74 Linear) | Must be an integer period, Otherwise, the last frame packet stops halfway; Cycle encryption to 4 It will be read as the data flow is very urgent., It is also easier to overlap with nodes |
| Packet phase offset | `i*0.13` | Staggered four-way packages, Prevent them from lining up and importing at the same time; 0 You will see that the four packages are neatly arranged side by side., like a train start |
| Erase | 0.78→0.9, dashoffset Take the negative | 12f Complete; Erase must make the node disappear completely(conv=0.74 end, node 0.92 Before finishing)after, Otherwise, the line will lose its nodes and hang in the air. |
| logo pulse | outBack +12%(0.7→0.78)→ fall back(0.78→0.86) | 12% Yes"Received"magnitude; >25% Will steal the attention of the gathering itself |

## Known pitfalls
- `getTotalLength` / `getPointAtLength` must be in SVG It will only be effective after it has been attached to the document and the layout is completed.,
  For code `ready` Logo in first frame `prime()` Do it inside: ported to Remotion The first frame rendering may not be available
  length(fallback Wrote `|| 380`).The safe approach is to `useEffect`/layout Calculate later, or calculated in advance
  constant table, Otherwise, there will be a misaligned jump in the first frame.
- `f0` is used 40 found by linear scan"x first time ≥74"proportion of, The accuracy is only 1/40.When the curve shape changes greatly
  The node resident bit will deviate from 74, It seems"Didn't stop where it should have stopped": After changing the path, increase the number of scanning steps or calibrate directly.
- node opacity in `conv > 0.92` Then it started to fade out, And conv in t=0.74 Arrive soon 1, So the node is at
  Reduced size to 0 disappear instead of fading out.this is intentional(Being sucked in should not fade out), But if the three-stage formula
  Turning point later, You will see that the node suddenly disappears when it has dimensions
- The node is `S1`–`S4` neutral grayscale placeholder circle(Grayscale layering is only used to distinguish four channels), The implementation should be replaced by real sources
  logo; Accent colors are reserved only for packets and logos, Do not color nodes, Otherwise, the visual subject of the convergence point will be taken away
- convergence point (332,120) with SVG viewport 440×240, `overflow:visible` is a set of bound coordinates.Change canvas
  The proportions need to be re-scaled as a whole, path start -22 Depend on `overflow:visible` Only then can a part of the picture outside the frame be exposed.
- subtitles "Four sources unified" It's a placeholder copy, Appear in 0.84 after: If you want to add a narration, This sentence
  The appearance point should be aligned with the narration and not the animation node.

## Reference implementation
reference-implementations/ui-entrance/bei-sai-er-hui-ju/
(BezierSourceConvergeMerge.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
