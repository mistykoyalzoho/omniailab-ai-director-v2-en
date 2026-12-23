---
name: omniailab-motion-chart-live-moves
description: The Three Forms of Live Charts - oscilloscope-stream (real-time writing at the right end of the curve + burst spikes), unit-dot-swarm-regroup (three-act dot migration coalescing into digits), axis-rescale-shock (new values busting out of the frame forcing y-axis rescaling)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Live Charts

Logline: The Three Forms of Live Charts - oscilloscope-stream (real-time curve writing at the right edge + burst spikes), unit-dot-swarm-regroup (three-act dot cluster migration forming numbers), axis-rescale-shock (new values busting out of the frame forcing y-axis rescaling).
Application: Data narrative segments; respectively covering "real-time activity", "every number is a person", and "growth too big to contain".
Duration: 4–6s each.
Energy: Medium-High (data is the plot).

## Intent
Charts are not illustrations; they are plot points. Common prerequisite for all three forms (empirically tested benchmark): **Must be in a genuine chart context**—authentic axis labels / authentic data / authentic copy; grayscale placeholder bars fail to convey the expressive power of data storytelling.
A. Oscilloscope Stream: The curve writing point is pinned to the right edge oscillating up and down, old data flows out of the frame to the left, with a single sudden burst spike midway (2.2× amplitude, readout jumping up to become the accent color) - "real-time" needs no words, plus an actual event;
B. Unit Dot Swarm Regroup: 320 dots (each dot ≈ 40 customers) disperse → cluster into three groups (floating Free / Pro / Enterprise genuine labels) → line up into columns (genuine axis labels) → aggregate into a large dotted number "12,847" - the same batch of dots allows the audience to follow a single dot as it returns to formation;
C. Axis Rescale Shock: The line graph climbs normally, the new value breaks through the top of the chart and shoots 220px out of the card (thick accent-color line piercing the title area), pauses for half a beat, and the y-axis "whooshes" to rescale (old ticks fly out / new ticks slide in / gridlines densify / old line compresses into a horizon), the new value falls back + snaps to the true value label - enacting growth by showing "the coordinate axes cannot contain it".

## Form Selection
| Form | Core Action | Application |
|------|-------------|-------------|
| A oscilloscope-stream | Sampling window pan 8px/f + cosine envelope spike + hard stop true standstill | Monitoring / real-time products: a "living" system |
| B unit-dot-swarm-regroup | Three-act staggered spring migration (stiffness 150, 8f stagger), final act dot matrix forms numbers | User volume / compositional narrative: "every dot is a person" |
| C axis-rescale-shock | Out-of-frame surge 220px + triple-linkage rescaling (tick replacement / grid densification / old line compression) + 8px shake | Growth curve highlight: literalizing "off the charts" |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Genuine Context | Genuine title / genuine axis labels / genuine units / genuine readout | **Prerequisite for ingestion**: Grayscale versions of all three are rejected; passing requires genuine context |
| Lead Character | Accent color (amber in template) marks events / lead characters (spike readout, Pro cluster, breakout segment) | All-grayscale makes it impossible to read "where the emphasis is" |
| A Flow Speed | 8px/f | 5.5 is already perceptible, 8 is more distinct; pure waveform functions prohibit randomness |
| B Dot Count / Diameter | 320 / 9px | Too few dots fail to form numbers, too small and individuals are invisible |
| C Surge Amplitude | 220px outside card top | 80px version isn't "explosive" enough; actually piercing the title area creates a sense of incident |
| Resolution | All three forms require ≥36f true standstill | Data chart tails drifting are read as incomplete playback |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets - parameters are tuning starting points, not battle-tested final specifications; initial deployment requires verification against real assets.
- The three forms are three independent techniques, not a combo meal - when using more than one form in the same film, use each ≤ 1 time and stagger across segments.
- Form A's spike event and Form C's rescaling can only happen once; repetition equals cheapness.
- Form B's final-act digital bitmap glyphs must be manually calculated in advance (dot count = point count must be fully utilized to look neat).
- Division of labor with Data Stream Landscape (abstract data landscape opening): that is opening atmosphere, while these three forms are concrete data arguments within segments.
- Audio: Form A spike triggers a warning tick; Form B each act migration triggers a whoosh; Form C out-of-frame surge triggers a riser, rescaling triggers a "whoosh".

## Reference Implementation
reference-implementations/data/living-chart/
(AxisRescaleShockV2.tsx / OscilloscopeStreamV2.tsx / UnitDotSwarmRegroupV2.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
