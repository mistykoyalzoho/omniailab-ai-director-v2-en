---
name: omniailab-motion-value-stagger-gradient
description: 16 When entering the gate delay It's a time shift, Simultaneous height/Hue/Displacement/Each of the four fuzzy attributes is paved into a numerical gradient from beginning to end.; On the second beat, change the origin of the peak shift to the center, The pulse amplitude is re-spread with the center as the maximum
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Staggered Value Gradients

Use cases: Shots showing technique demonstration and parametric capabilities; It can also be used directly as data/Spectrum/The introduction of equalizer interface
Duration: approx. 5.0s(150f@30fps)
Energy: Medium-high(The first beat is a continuous spread, The center pulse of the second beat is a clear primary peak)

## Intent
stagger Usually only used to stagger time.What this card has to say is that it can also be staggered**value**: The same index determines
"When to move", also decided"How much to move".The two shots are a set of controlled experiments: The origin of the first shot is at the first position(Gradient from left to
Right monotonous spread), Change the origin to the center for the second shot(The gradient is spread symmetrically about the central axis).What the audience sees is not two animations,
It's the same formula with a different parameter..The code subtitles on the screen are synchronized and replaced with corresponding ones. stagger call, Say it clearly.

## Core motion design
- The core tool is a 8 OK `staggerVal(i, n, a, b, ease)`: normalize the index into `k = i/(n-1)`
  Again `lerp(k, a, b)`: Equivalent anime.js of `stagger([a, b])` value pattern, Optional ease Let the gradient be non-linear
- static gradient(written in setup inside, Calculate it once): Hue `staggerVal(i,N,200,320)`,
  maximum height `staggerVal(i,N,92,32)`: 16 Genzhu is born with a line from blue to purple, Slope from high to low
- dynamic gradient(Used per frame): Displacement `staggerVal(i,N,46,14)`, blur amount `staggerVal(i,N,8,2)`
  : First post to go 46px, Mud 8px, The last one only goes 14px, Mud 2px.**The journey of each bar in the same entry is different.**
- First shot time staggered: `d = i*0.02`, `e = seg(t, 0.06+d, 0.28+d, E.outCubic)`: from the first position,
  16 roots spread in 0.3 on the window; `opacity = e`, `filter = blur((1-e)*b0)`,
  `transform = translateY((1-e)*y0) scaleY(e)`, All three are identified by the same e drive
- Second beat change origin: `distC = |i - 7.5| / 7.5` is the normalized distance to the center,
  `w = seg(t, 0.56 + distC*0.13, +0.18)`: The center column moves first, The wave expands to both ends, this is `from:'center'`
- The amplitude of the second beat is also a gradient: `amp = lerp(1-distC, 0.06, 0.42)`, center column pulse 42%, end only 6%;
  `pulse = sin(w*π)` is a pure pulse, overlap at the same time `scaleY(e*(1+pulse*amp))` with
  `brightness(1+pulse*0.55)`
- subtitles in t=0.52 hard cut copy, from `scale: stagger([1, 0.35])  hue: stagger([200, 320])`
  Replace with `pulse: stagger([.06, .42], { from: 'center' })`: Just stuck between two beats

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Number of bars | N=16(`left: 8+i*5.4%`, wide 3.4%) | 16 The root allows the gradient to have enough binning; <8 The root gradient is read as"Each root is different"rather than a slope, >24 The distance between root and column needs to be recalculated |
| time peak shifting | `d = i*0.02`(≈3f/root, total 0.3) | 3f It's a continuous spread; >0.05 It will become a roll call one by one., gradient"sense of wholeness"lost |
| Single column stroke | window 0.22(≈33f, outCubic) | The itinerary is always off-peak. 0.73 times → Most of the time a dozen roots are moving at the same time; itinerary < The total amount of peak staggering becomes one after another. |
| height gradient | `stagger([92, 32])`px | First and last 2.9 The difference is a clear slope; Ratio <1.5 Can't read gradient, >4 The end column is so short that it cannot be seen |
| hue gradient | `stagger([200, 320])` | 120° span(blue→purple); span <40° The color is given in vain, >200° will wrap back to red making the slope read as a circle |
| Displacement/blurred gradient | `stagger([46,14])`px / `stagger([8,2])`px | These two items belong to this card"value stagger"chief evidence: Change them to constants, The animation immediately degrades to normal stagger entrance |
| Second beat origin | `from:'center'`, `distC*0.13` | 0.13 is the propagation delay from the center to the endpoint(≈4f); Return to zero and the whole row pulses simultaneously, `from` The parameters are meaningless |
| pulse amplitude gradient | `lerp(1-distC, 0.06, 0.42)` | Center 42% / endpoint 6% Yes 7 times difference, The waveform is obvious; The two ends are also given a large amplitude, which will be read as the whole row drums together., The center origin cannot be seen |
| brightness pulse | `brightness(1 + pulse*0.55)` | 55% Brighten to make pulses readable on dark backgrounds; There is no gradient for this item(Same frame as the entire column), It's intentional: Too many gradients are stacked together and the audience can't tell which one is the protagonist. |

## Known pitfalls
- The first beat and the second beat are connected end to end: Last post entry ends at `0.28+15*0.02 = 0.58`, The pulse of the central column is 0.56
  Just get up.Increase the number of bars or increase the time to stagger the peak to allow entry into the pulse zone, Two shots become one thing: It is necessary to add columns 0.56 push back
- The second beat window of the endpoint bar is `0.69→0.87`, Arrive later t=1 Have an appointment 0.13(20f)of complete stillness.This is for
  The audience can see clearly"final state gradient"time, not blank
- `distC` denominator `C=(N-1)/2` in N=1 divided by zero; `staggerVal` Already used `n<=1 ? 0` Hold in your pocket,
  But `distC` No: The number of bars is changed to 1 Will NaN
- column `left: 8+i*5.4%` and wide `3.4%` is for N=16 Handmade(right edge of last column 8+15*5.4+3.4 = 92.4%).
  Changing the number of bars requires recalculating these two percentages., Otherwise the column will overflow or be squeezed on the left half
- The subtitles are anime.js of API call string, The essence is**Technique description**rather than content.Used in real-life films
  Or change it to a semantic title, Either remove it: Otherwise, the audience will read code
- bottom 16 small dot(`bottom:17%`, opacity .35)It is a static decoration, Not participating in any animation; their
  `left` offset `+1.2%` is the same as column width 3.4% Centering amount of hand pair, When changing the column width, you need to change it together
- deep bottom(`#0a0b10`)+ Highly saturated column(85%/66%)+ 12px Halo is a set; Halo and light theme
  brightness All pulses fail, Need to use instead saturate or shadow expression pulse

## Reference implementation
reference-implementations/ui-entrance/staggered-value-gradient/
(ValueStaggerGradient.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
