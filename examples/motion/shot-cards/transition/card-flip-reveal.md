---
name: omniailab-motion-card-flip-reveal
description: A 3D feature card rotates 180 ° around Y. An angle-driven highlight flashes as the front UI turns edge-on; the back reveals a key result. Stagger the flips across a row.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Card-flip reveal

Applicable to: "Function→Achievement" paired narrative: a row of function cards turn over their respective indicators/conclusions one by one; element-level transition cards
Duration: Single card flip 26f, three cards staggered 10f, the whole process ~ 4.9s (including hold)
Energy: Medium-High

## Intent
There are "turn" characters in the library, and the whole wall is entered in batches B (the whole wall is turned over in waves, and the entrance is entered) and
split-flap (character flopping, speaking text). This card is**Semantic flip**: The front and back of a card
It is a pair of cause and effect - the front is the functional interface, and the back is the digital conclusion it brings. The flipping action itself
Just the answer to "So?", Apple bento Standard syntax for paragraphs. Scan the peaks one by one 10f
One row, three cards and three numbers rhythmically read "results in a row".

## Core animation
- perspective 1200px + transformStyle preserve-3d; each side
  backfaceVisibility hidden, back pre-rotated rotateY(180°)
- Flip 18f Easing.bezier(0.55,0,0.3,1) overshoot to 192 ° (12 ° overshoot, original 8 °
  Not sensible (increased), then 8f Easing.out(poly(5) ) falls back to 180 °
- **side highlight**: linear-gradient position changes with angle 35 °→ 145 ° Sweep from the left to the right of the card,
  Intensity sin The envelope reaches its peak at 90 ° (the thinnest moment). 0.32 darkens the gray - white background does not need to be darkened.
  Brighten (case); the highlight is linked to the angle and is read as "the light sweeps across the rotating surface"
- Peak-shifting delay 10f/ card; really still after flipping through all ≥ 40f

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| flip duration| 18f + 8f rebound| < 14f The moment when the side edges cannot be seen;> 28f is pronounced as slowly turning|
| overshoot| 192°→180°(12°) | Settling without overshoot is read as a stiff stop.|
| highlight peak| 0.32 Dark gray @90 °| Peak value staggered 90 ° read as map error|
| Staggered peak| 10f/ card, ≤ 4 card| Reading at the same time means flipping the whole wall (that's wall-reveal B's job)|
| Contents on the back| Large numbers (level 90px) + a row of small labels| UI is completely stuffed on the back and can't be read to the end - only one moment of attention after turning it over|
| ending| The final card is settled and really still ≥ 40f| R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- It has the same technology as the full-wall staggered entrance B type (grid wave flip) but has different semantics: that is
  Admission (gray card on the back → UI on the front), this is the reveal (UI on the front → conclusion on the back) - the same film
  When both are used, the flip direction must be distinguished (entry rotateX, reveal rotateY)
- The positive and negative sides must be semantically paired (interface → its results); if the irrelevant content is turned out, the other side will be
  Just a fancy picture change
- When taking screenshots of the front side of real material, pay attention to the rendering overhead of backface, which is divided into Sequence for three cards or more.
- Sound candidates: a soft "pop" (sound-design § 4.5) for each freeze frame, three consecutive snaps
  Double the rhythm

## Reference implementation
reference-implementations/transition/card-flip-reveal/
 (CardFlipReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
