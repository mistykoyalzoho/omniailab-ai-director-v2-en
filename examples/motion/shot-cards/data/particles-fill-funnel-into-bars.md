---
name: omniailab-motion-particle-sand-fill
description: Particles fall into pillars: The bar chart does not grow taller but"It's raining": Square point particles fall one by one and pile up into columns, piled into solid form+Value popup
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Particles fall into pillars

Use cases: bar chart/Magnitude comparison entry; speak"accumulate/gather"Semantic data paragraph
Duration: 4–5s
Energy: Medium-high(Entering with a sense of structure)

## Intent
Move the histogram entry from"Growth animation"Replace with"Falling body accumulation": A rain of blocks falls above each pillar,
Particles fall one by one(gravity acceleration), Stop when touching the accumulation surface+15% spring-back, Stack one layer at a time to reach the target
After the height, the particle surface fades out and is replaced by a solid column., Top value label pops up.data"quantity"become visible
"Save them one by one": with unit-dot-swarm-regroup(point group plane migration polymorphism)
Division of labor: That's the same batch of points changing formation., This is a pattern made of falling materials.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| particle size | 14px square point | Vocabulary original draft 4px insensible, QA Medium overweight 3.5 times |
| Number of particles per column | ~50 grain | Too little accumulation and sparse feeling, There are too many single particles that cannot be distinguished |
| fall | gravity acceleration, Floor-standing frame closed pre-analysis | Stacking height=Missed×particle size, Forbidden realistic collision simulation |
| spring-back | contact surface 15% single rebound | No rebound read as map; Multiple rebounds dragging the rhythm |
| Staggered peaks between columns | 6f Start bar by bar | Qiluo reads as a machine; There are peak staggered peaks"The rain moves on"sense |
| wrap up | piled high→Particle face fade out→solid column+label back-out pop up | The particle state is directly frozen and dirty, Must be solidified |

## Known pitfalls
- demo in grayscale/The placeholder material was adjusted and passed.: The parameters are the starting point for adjustment and are not finalized for actual combat.,
  The first actual combat must be tested with real materials
- All closed pre-analysis of landing frames(The landing point of each particle/Fall frame compilation time can be calculated),
  Frame certainty is the prerequisite for correct rendering: Disable frame-by-frame status accumulation
- only suitable for 3–5 Magnitude comparison of root pillars; A dense chart of a dozen bars with regular entry
  (Too many rain curtains read as noise)
- with"disintegration"The limits of rejection of precedents: This is the build(Stack graphics from scratch),
  Not destruction(Break the complete figure into pieces): opposite direction semantics, Don't do reverse playback variations
- sound: The sound of fine particles falling to the ground lays the foundation, Every column is filled with a soft sound"knock", The label pops up tick

## Reference implementation
reference-implementations/data/particles-fill-funnel-into-bars/
(ParticleSandFill.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying is prohibited, distribution or redistribution.
