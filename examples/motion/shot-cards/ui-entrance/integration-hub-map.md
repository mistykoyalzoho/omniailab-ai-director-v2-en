---
name: omniailab-motion-integration-hub-map
description: Quickly flip through old pages at once 180°(Side edges instantly shine)New hub page completed, five integrations app Icons pop up in the same frame, Then five rainbow light tubes connected in the same frame, Continuous flow of pulses delivered within the light tube: "Turn over a new page, Ecosystem access together"
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Integrated hub map

Use cases: Integrate/ecological capability segment(One product for everything); Revised version of the narrative(Turn old page into new page); The functional climax of dark field neon tonality
Duration: rock forward ~0.5s + Turn quickly ~1.2s + All icons appear → Take two shots of the light tube together ~0.7s + Deliver breath ≥1.5s; whole section 4.5–5s
Energy: Medium-high(Turning it over is the highlight, The conveying section is the aftertaste)

## Intent
The flip side is"Change of times": Flip the entire old document page 180° Get new hub page: must be
Turning over completely does not mean turning the angle(Jurisprudence), turning action**Turn quickly+tail section deceleration**, in one breath
Complete without segmented pauses("Uniform speed"Jurisprudence: Uniform speed as stated by users=No pause, not literally
linear; 90° Side edge pause version was cut).Side edge moment only"flash"(1–3f pulse,
The long halo platform was cut).Access is**Two-shot system**: Five icons pop up in the same frame(first shot)→
The five pipes are drawn together in the same frame(second beat): Qi, only read as"Ecology in place at once"; stagger
Read one by one as negotiation one by one(Dismissed in two rounds).The bright pulse edge icon in the light pipe after connection→center
The direction continues to cycle, "conveying feeling"It is the final state of life.

## Core motion design
- Turn over: rotateY 0→180°, 35f, Easing.out(cubic)(before 41% time completed
  80% angle, Long tail section slows down and lands slowly), Double sided card(Old front page/New page on back)
- Side flash: ~90° moment 2f pulse bloom(0→1→0.25→0, 4f Internally reset to zero)
- Two-shot access: five icons tIcon Same frame(Turn over and settle down +3f)pop up; +10f Five pipes
  tPipe Start painting in the same frame, 9f Full length and full brightness
- delivery pulse: light pipe dash Bright spots along icon→central direction circulation(speed ~4.6px/f,
  The phases of each tube are staggered), Fully connected back center page breathes lightly
- background: dark purple background noise + Neon Rectangle Emerged Lining Field

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Turning time | 35f(once 70f dismissed"No matter how fast 1 times") | <24f Can't read both sides; Rear section deceleration ratio ~60% Time goes 20% angle |
| flip curve | ease-out Monotonous without pause | Side pause/Cut off in sections; strict linear He was cut because he started and stopped abruptly.: Fast and slow |
| side flash | 2f pulse, 4f Return to zero | The long halo platform was cut"Just flash it" |
| access rhythm | Two-shot system: Icons in the same frame → +10f Light pipe same frame | Was dismissed in two consecutive rounds at the wrong peak"appear simultaneously, Then connect at the same time"; interval between two beats <6f pronounced as one shot |
| light tube growth | 9f Qi Chang | 18f Version is too slow; Each tube has different lengths but arrives at the same frame(According to each len Unify) |
| delivery pulse | ~4.6px/f loop, phase shift | static connection=No"conveying feeling"(Jurisprudence); Same phase read as flashing |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- The chain of chronological precedents is fully documented: Linking in via staggered peaks ×2 dismissed → The icon of "Pipeline" was cut off due to the wrong peak. →
  Pass in two shots."At the same time"It's the rhythm identity of this card
- with Spot flying line Division of labor: That picture is the light effect play of the fly line itself; This card is
  Turn over+two-shot access+conveyed narrative structure, Light pipes are just elements
- with materialize on canvas Division of labor: That one is the canvas element materialized; This card
  The core is"Turn old page into new page"substitution semantics
- Double-sided card implementation: level/vertical line bbox=0 will make SVG filter/Gradient failure(Three tubes
  Disappearance of jurisprudence), For pipeline gradient userSpaceOnUse Each tube is independently defined

## Reference implementation
reference-implementations/ui-entrance/integration-hub-map/
(IntegrationHubMap.tsx)
Original film source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
