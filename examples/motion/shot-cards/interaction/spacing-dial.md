---
name: omniailab-motion-autolayout-gap-dial
description: Gap dial-driven layout—a row of link blocks with selection bounding box + stroke + gap annotations, badge numbers ticking per frame, blocks pushed apart by real-time parameters and then springing back into place; a visualization of "parameter-driven layout".
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Gap Dial

Applicable to: Design tools / low-code products featuring "change a number and the UI follows" sell shots; category language using "design tool semantics for packaging"
Duration: ~4s (120f: selection bounding box entrance + expansion 38f + hold + spring snapback)
Energy: Medium (tool-rational type, the satisfying hook is the locked synchronization between numbers and displacement)

## Intent
"Change parameters, UI updates" is the core promise of design tools, but it is typically shot as a "click panel -> cut to result" before-and-after contrast, cutting out the cause and effect. This card shoots cause and effect as a continuous shot: the gap badge numbers tick per frame, link blocks are pushed apart **on the same frame**, and measurement lines lengthen in real time—the numbers are the reins, the layout is the horse. The selection bounding box + 8 handles + gap annotations are all the native tongue of design tools, allowing the audience to instantly recognize "this is tweaking parameters inside a tool." The return trip intentionally uses an underdamped spring overshoot (shrinking tighter than the starting point before stabilizing), turning the "return to home" into an elastic wrap-up. Division of labor with Typing Filter Page-Turning: that is the search cause-and-effect of "input content -> list convergence," while this card is the parameter cause-and-effect of "dial value -> geometric rearrangement."

## Motion Core
- **One `gap` parameter governs everything**: Block positions are recalculated from `gap` (the entire row stays centered), measurement line width = `gap`, badge anchored to the gap center—all elements derive from the same numerical value, and locked synchronization is this card's entire persuasion power
- Parameter curve: Outward trip 12 -> 110 over 38f `Easing.inOut(cubic)`; hold 14f; return trip `spring(damping 9, stiffness 80, mass 1.1)` intentionally overshooting below the starting point before stabilizing
- Badge number stepping by 2 (`Math.round(gap/2)*2`), scale pulsing on digit jump `1 + 0.10 * |sin|`; top large GAP readout block synchronized
- Selection bounding box stroke spring entrance, 8 handles (four corners + four edge midpoints); gap annotation = vertical extension lines × 2 + horizontal measurement line + following badge, fades in over 8–16f

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|------|--------|----------|
| Gap amplitude | 12 -> 110px (original footage 20 -> 24, demo exaggerated per ruling) | Original footage amplitude is virtually imperceptible to the naked eye—perceptibility precedent: if you can't tell, crank it up for an extreme version; actual production needs at least 4–5x travel |
| Outward duration | 38f inOut cubic | Faster reads as twitching; slower than 60f breaks the binding feel between number ticking and displacement |
| Return spring | `damping 9` -> overshoots below starting point before stabilizing | Overshoot is the source of the "releasing and springing back" tactile feel; `damping ≥ 13` dropping straight down is a missed opportunity |
| Number stepping | Step by 2 + jump scale pulse 0.10 | Ticking by 1 is too fragmented, reading like a stopwatch; stepping creates the granular feel of a "dial click" |
| Annotation geometry | Extension lines 62px, measurement line anchored to block bottom +56px, badge anchored to gap center | Annotations must recalculate in real time with `gap`—any lag breaks the illusion |
| Block width | Unequal widths (230/190/265/210/245) | Equal widths read as a schematic diagram; unequal widths look like true navigation |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not final production specs; initial live runs must verify against real assets
- Numbers and displacement must share the same origin and frame: the badge display value and block coordinates both derive from the same `gap`; if animated separately even by 1f, the trust in "parameter-driven" shatters
- The demo's top large GAP readout block is a grayscale conceptual explanatory subtitle; in actual production, if the screen already has a real tool panel, delete it to avoid double-reporting numbers
- Same-family expansion: `gap` is only one-dimensional, `radius`/`padding`/`rotation` can swap parameters using the same syntax—but dial only one parameter per shot; tweaking two or more reads as random fiddling
- Selection bounding box + handles are borrowed "design tool semantics" (Figma/Framer native tongue); use with caution for audiences unfamiliar with design tools, as failure to read the bounding box leaves only blocks moving around
- Audio: A very light tick per badge step (dial click), a pop when the spring settles; tick density follows the stepping

## Reference Implementation
reference-implementations/interaction/spacing-dial/
(`AutolayoutGapDial.tsx`)
Original footage source: Framer AI 4.5–5.5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
