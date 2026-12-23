---
name: omniailab-motion-radial-wave
description: 17×9 The dot array lights up at staggered peaks according to the Euclidean distance to the wave source., per point scale overshoot to 1.5 Fall back to constant light again, After the first wave is swept, the second bright blue pulse reverses from the outer circle back to the center.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# dot array wave

Use cases: Products/brand opening"System power on"One shot; Also used as a data grid, node map, Establishing shots for coverage-type narratives
Duration: approx. 3.8s(114f@30fps)
Energy: Medium-high(Explode once, After the wave front turns to a constantly bright low energy base)

## Intent
put"Many points exist at the same time"this static fact, rewritten as"Energy spreads from one source to all"dynamic facts.audience
What you see is not a bitmap, But a power-on: The center lights up first, The brightness is like water waves pushing past, After walking, the entire array
stay on: Lay the groundwork for what to put in the next shot.The second reverse wave is the receipt, Tell the audience that the system will respond.

## Core motion design
- Array 17×9 total 153 point, dot Target with percentage(`left:(c+0.5)/COLS`), Therefore, changing the number of rows and columns does not require
  Recalculate coordinates; Pre-stored normalized distance for each point `dist = hypot(c-cx, r-cy) / maxD`(maxD = hypot(8,4))
- first wave: `seg(t, dist*0.35, dist*0.35+0.18, E.outCubic)`: The starting point is linearly delayed by the distance(outermost
  circle delay 0.35), A single point's own itinerary is constant 0.18; The wave front is"starting point staggered peak"instead of shifting
- per point scale Not simple 0→1, Rather `w1*(1+0.5*sin(w1*π))`: Got an appointment halfway through 1.5 Take it back again 1,
  The sinusoidal envelope allows overshoot to occur in the middle of travel rather than in position
- second wave: `seg(t, 0.62+(1-dist)*0.25, +0.15)` Invert the offset(The outer ring moves first), take
  `sin(w2*π)` Make pure pulse, Overlay 0.8 of scale Increment vs. 0.25 transparency increment, Leave no status after leaving
- pulse peak(`pulse2 > 0.3`)hard cut `#b9f2ff` hang in parallel `0 0 12px #7fd8ff` halo: only second
  Dao wave belt glows, The whole process of the first wave is `#6c8cff` normal color, The two waves do not visually blend into one thing

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| array size | COLS=17 / ROWS=9(153 point) | The number of points determines the wave front"resolution"; <8 The distance between columns is too thick, Wave is pronounced as three or four concentric rings beating |
| Wave speed coefficient | `dist*0.35` | this 0.35 It's the reciprocal of wave speed: Adjust the wave size to go slower, Long tail; >0.5 The outermost circle will not light up until halfway through the film. |
| Single point itinerary | 0.18(≈21f) | Determines the thickness of the wavefront; <0.1 Wavefront sharp image scan line, >0.3 The whole place lights up almost simultaneously, Diffusion disappears |
| Overshoot amplitude | `1+0.5*sin(w1*π)` → peak 1.5 | coefficient 0.5 Yes"Play it"amount; Remove the sine term and it becomes trivial 0→1 fade in, >0.8 The points will undercut each other |
| second wave | starting point `0.62+(1-dist)*0.25`, window 0.15, Amplitude 0.8 | 0.62 It's the breath between waves; Arrive early 0.5 The following will be stacked with the tail of the first wave and read as a bunch of flashes. |
| Always bright bottom | `opacity = 0.25 + w1*0.5 + pulse2*0.25` | 0.25 It's a sense of existence that's not highlighted; tune to 0 Then there is darkness outside the wave front, array"scale"Can't explain |
| Highlight threshold | `pulse2 > 0.3` cut color + halo | The lower the threshold, the longer the luminous segment.; This is a hard cut, not a gradient, threshold close 0 You will see an obvious switch transition when |

## Known pitfalls
- The wave source is written in the geometric center(`cx=(COLS-1)/2, cy=(ROWS-1)/2`).To change it from a corner or a certain"node"Make waves,
  must be changed at the same time cx/cy with maxD, Otherwise normalized distance >1, The starting point of the outermost circle will be pushed to t=1 Never light outside
- The last frame is not completely still: center point(dist=0)The second wave window is 0.87→1.02, t=1 Only then did we arrive 87%,
  `pulse2≈0.41` Still highlighting.To do a loop or a clean finish, We have to press the starting point of the second wave to 0.85 within
- dot of `width:10px` with `margin:-5px` It's a bonded pair(Depend on negative margin center), Changing the point diameter must be done simultaneously
  margin, Otherwise, the entire array will be shifted half a point diameter toward the lower right.
- There are only two colors(normal color `#6c8cff` / peak `#b9f2ff`), To change the brand color, you need to change these two places plus the halo color, a total of three places;
  background `#0a0b10` It is the premise of shining, This set of brightness pulses is basically invisible on a white background.

## Reference implementation
reference-implementations/ui-entrance/dot-array-wave/
(RadialWave.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
