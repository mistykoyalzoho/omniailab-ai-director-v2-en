---
name: omniailab-motion-scanline-annotate-focus
description: A bright scan line sweeps across the page from top to bottom, The camera viewfinder will pop up in the order you scanned.(1.75 fold alignment + slight overshoot), Then type the same-width small characters on the side to mark, Top status line sync count 00/06→06/06
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Scan line annotation focus

Use cases: "AI Reading your page/brand"analytical lens; design system/A breakdown of brand specifications; Self-description paragraph of product capabilities
Duration: approx. 4.6s(138f@30fps)
Energy: Medium(Mechanical coolness, The rhythm is driven by the scanning line at a constant speed, The annotation is the beat point)

## Intent
put"analysis"This abstract thing is made into a visible causal chain: Where does the scan line go?, That piece is framed, Be
Name.What the audience reads is"machine sight", So the scan line must be at a constant speed, Annotation must strictly lag the
scan line crossing: **Scan first and then pop up the box**, Once the order is messed up, it becomes a pre-arranged animation..

## Core motion design
- scan line `t 0.06→0.66` Uniform speed(No easing)from y=−30 Go to 300,
  0.04→0.09 fade in, 0.66→0.71 fade out
- The trigger time is determined by the target bbox Back calculation: `ft = 0.06 + ((y+h+30)/330)*0.60`, i.e. scan line
  cross bbox **lower edge**the moment; Press again y sort clamp minimum interval 0.05
  (`ft = max(rawT, prev+0.05)`)Avoid two frames popping up at the same time
- The viewfinder is made of 4 a 9px L Angular composition, `outBack` drive `scale 1.75→1`(0.13 within
  Finished walking, Stabilize after overshooting), opacity go `min(1, a*1.6)` Be the first to shine
- white inside frame `fill` Flash once: 0.07 peak, `ft+0.04→+0.09` from,
  `+0.09→+0.22` fall: Confirmation flash like camera focusing successfully
- mark `ft+0.05→+0.16 outCubic` fade in + `translateY 4→0`,
  6.5px MONO, `letter-spacing:1.5px`, `#b8bdc7`
- Status line real-time number of triggered boxes(`fired`)show `SCAN · 0n/06`,
  `0.74→0.80` back cut `ANALYSIS · COMPLETE` and transfer accent colors

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| scan line | t 0.06→0.66 Uniform speed, y −30→300 | **Zero easing**: add ease Read the writing"Someone is dragging the progress bar" |
| Trigger conversion | ft = 0.06 + ((y+h+30)/330)·0.60 | Denominator 330 = Scanning stroke; Changing the scanning window must be done at the same time, Otherwise the frame will bounce before the scan line is reached |
| Minimum interval | prev + 0.05(≈1.5f) | two y Approaching targets will bounce at the same time; You can read clearly one by one after clamping |
| Close the viewfinder | scale 1.75→1, outBack, 0.13 | 1.75 Times"Bring in from outside"The lower limit of; 1.2 Alignment action cannot be seen |
| corner mark | Arm length 9px, stroke 1.5px | The arm length exceeds the short side of the target 1/3 becomes a complete border, throw away"framing"Semantics |
| Focus flash | fill opacity peak 0.07 | exceed 0.15 Just cover the content, read as"Select highlight"Instead of focus confirmation |
| mark | ft+0.05 from, 0.11 Finished walking, translateY 4→0 | lag 0.05 Yes"Name it after the frame is stable"cause and effect; If they appear at the same time, it will be chaotic |
| count rows | press fired Real-time statistics, 7px MONO, 2px tracking | The count of the hard-coded timeline has been changed bbox Just can't do it; Must be real-time |

## Known pitfalls
- **Scan line trigger time and target bbox strong binding**: After changing the page content targets of
  `x/y/w/h` with callout anchor points `lx/ly` All have to be retested, Otherwise the box and content will be misaligned
- bbox It is manually fine-tuned to leave edges.(Not an automatic element), Changing the page template will not automatically follow
- For labeling `white-space:nowrap` + handwriting `lx/ly`, When the words become longer, they will pop out of the picture.;
  The labeling of the target on the right side should be actively changed to the left position.
- with `Scan line assembly fly-in` Division of labor: That one is"Scan and assemble"(The page goes from empty to existing),
  This card is"Scan and mark"(Page already exists, Just do analysis)
- ACCENT(`#9fb6e8`)with `A_RGB` They are two ways of writing the same color., Skin resurfacing requires two changes at the same time

## Reference implementation
reference-implementations/effects/scanline-callout-focus/
(ScanlineAnnotateFocus.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
