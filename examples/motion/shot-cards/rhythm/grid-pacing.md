---
name: omniailab-motion-panel-grid-moves
description: Three panel-grid rhythms: grid-flash-mosaic fills a nine-panel wall with hard cuts before a full-frame takeover; flip-grid-reflow rearranges the grid; comic-panel-split juxtaposes three angles in diagonal panels.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Panel-grid pacing

Applicable to: Rhythmic grid reveals (A), beat-synced layout reflow (B), or simultaneous views of one subject (C); all three rely on audible accents.
Duration: A ~ 4.7s / B ~ 4.8s / C ~ 5s
Energy: A high / B medium / C medium high

## Intent
The distinction from a full-wall staggered entrance defines this card: that technique concerns how a wall arrives,
while this one uses the grid itself as a rhythmic instrument. Filling, rearranging, and juxtaposing panels
provide the beats. A fills a 3 × 3 grid in shuffled order on sixteenth notes,
holds for a beat, then expands the center panel to full frame—a rapid reveal of a feature matrix. B moves 6 cards
together on the beat, from a row into a 3 × 2 grid. They settle in half a second, punctuated by a darkening pulse:
the layout change becomes percussion. C divides the screen into 3 diagonal panels showing the same product
from three angles. After a half-beat hold, one panel's slanted boundary expands to fill the frame, using Scott Pilgrim-style
split-screen grammar. Choose A for multiple features, B for a narrative layout change, C for multiple views of one product.

## Choose among three variants
| Variant | Method | Use cases |
|----|------|------|
| A grid-flash-mosaic | Hard-mount 3 × 3 cells every 2f in h(i) shuffled order (3f scale 1.18 → 1 + 2f darkening pulse). Hold the completed wall, then expand the center cell over 14f with Easing.in(cubic) to 3.28x | Reveal a feature matrix within a second; build toward a climax |
| B flip-grid-reflow | Predefine row and 3 × 2 coordinates. Each card uses delay=i × 1.5f, a 16f inOut cubic straight path, scale 1 → 1.28, and 1.02 overshoot. After settling, pulse full-frame brightness 0.78 for 6f | Shift meaning from parallel items to grouped content |
| C comic-panel-split | Three full-page views use clip-path at 12 ° and translate/scale (1x/1.9x/2.6x). Enter 2f apart, hold 18f with subtle push-ins, then expand the last diagonal panel over 12f out-cubic | Multiple views of one subject; comic-book sequences |

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A hard entrance | Do not render before the beat; mount conditionally with zero fade | Each cell must land sharply; a fade removes the percussive impact |
| A border | 3px dark border on each cell (border-box) | Reverse the white-background highlight rule: separate white cards with borders |
| A full-frame takeover | Center cell at 0.3125x full page; enlarge 3.28 (>3.2) so its border leaves the frame | A visible border gives away the enlarged panel |
| B coordinates | Predefined tables: row y=330 / grid columns 571.6/960/1348.4, rows 416.2/663.8; transforms only | No live FLIP measurement; deterministic on every frame |
| B staggering | Even indices in the upper row, odd indices in the lower; keep paths apart | Crossing trajectories create distracting collisions |
| B pulse | f58–64 brightness 0.78; mount filter only within that window | Remove the effect afterward; a lingering filter breaks complete stillness |
| C diagonal seam | Double SVG line: 16px ink # 2f2f2f under 10px white, at 12 ° | The white diagonal gutter establishes comic grammar; straight gutters feel like a split-screen utility |
| C living hold | After 18f, subtle panel scale pushes of +3%/+5.5%/+8% | Three frozen panels look like a screenshot collage |
| Final hold | A 68f / B 81f / C 93f; completely still ≥40f | R1; match the unmask frame to the final expansion value to prevent a jump |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- C must show **different angles of the same subject**. Three unrelated subjects read as a bento
  layout, losing the comic-panel relationship.
- Sound is essential: A clicks on each cell, B accents takeoff and the settling pulse,
  and C clicks on all three panel entrances (sound-design §4.5). Without beat alignment, these are ordinary layout animations.
- Use a grid system for ≤1 sequence per film; its strong visual identity makes repeated grid sequences compete.
- Do not combine A with the full-wall staggered entrance in the same film: both build walls, obscuring whether the wall
  is an entrance device or a rhythmic device.

## Reference implementation
reference-implementations/rhythm/grid-pacing/
 (ComicPanelSplit.tsx / FlipGridReflow.tsx / GridFlashMosaic.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
