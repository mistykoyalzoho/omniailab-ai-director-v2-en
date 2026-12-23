---
name: omniailab-motion-type-and-filter
description: Typing search on real UI, grid self-converging into a single card, and click-through into the detail page
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Type and Filter Page-Through

Applicable: The "operational narrative" segment of feature demonstrations; any interaction pipeline involving search/filter/entering details
Duration: ~2.5s (118–190f)
Energy: Medium (a composed beat following the high-energy card-dealing segment)

## Intent
Allow the audience to "follow along step-by-step": clearly see what was entered, how the page responds, and where it was clicked. This is the only shot in the entire film simulating human operation, so the pacing must feel like human hands rather than scripted automation.

## Core Motion Design
- Camera pans up to the search box, typing character by character, cursor solid → blinking
- A brief pause after typing, then non-target cards stagger fade out and sink by reading order, grid converges
- Target card slides to the first-row slot, floating mid-way + shadow widens
- Double-ring accent color (amber for template film) ripple click confirmation, camera pushes in through to the detail page for a hand-off transition

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Typing Speed | 3f/character (TYPE_START=128, "nano-lab" 8 characters ≈149 completion) | Finalized value after rework due to initial version feeling too fast ("unhurried"); interactive demo follows human operational speed (R3) |
| Breathing Gap | From typing completion to filter FILTER_START=160, leave ~11f (0.37s) | Filtering immediately after typing reads as automated by a machine; audience cannot keep up with the causality |
| Cursor | Solid during typing, then 8f period blinking; click at 176f, cursor disappears at 185f | Blinking during typing reads as lagging; the switch from solid → blinking itself signals "typing complete" |
| Filter Exit | 25 non-target cards stagger by reading order at 0.4f intervals, each 5f fade out + sink 8px | Disappearing simultaneously reads as a page crash; even a 0.4f stagger is sufficient |
| Target Card Slide | 10f slide to first-row slot, bezier(0.35,0,0.2,1), mid-way sin float z 18px, scale +0.02, shadow widens with float | The destination must be the true layout slot (Q9); sliding to hover in the center of the screen feels fake |
| Click Confirmation | Two concentric accent color ripples (starts offset by 3f, 10f each, radius 14→54/78) + 3px stroke + 40px glow, followed by camera 16f push-in zoom 2.2 | Single-ring ripple is too faint to see; push-in hands off to flash-cut to mask the hard cut of page turning (component see components/FlashCut.tsx, usage: from = cut point − 5, straddling hard cut 5f on each side) |
| Search Box | Page background color patch covers placeholder in the texture (magnifying glass icon preserved), text layer stacked on top to type | Stacking text directly on the screenshot texture will cause ghosting with the baked-in placeholder |

## Audio
Typing segment nails keyboard.mp3 and cuts 24f via Sequence, strictly equal in length to the action (S4); click nails click-camera (loudest in the film, vol 0.6, S2 loudness layering); grid flying away nails whoosh-fast.

## Known Pitfalls
- Initial typing + filter version was "too fast" and required rework (R3) — the first version of interactive shots is almost always too fast; draft it at 3f/character from the start
- If the target card does not return to its true slot after filtering and instead hovers above the grid, it reads as fake (Q9, led to nearly a full-file rewrite previously)

## Reference Implementation
reference-implementations/interaction/type-filter-page-pass/TypeAndFilter.tsx (original project/src/demo/live/SceneFlyIn.tsx segments 118–190)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
