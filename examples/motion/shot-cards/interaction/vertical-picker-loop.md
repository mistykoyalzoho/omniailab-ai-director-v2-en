---
name: omniailab-motion-picker-carousel-feature-cycle
description: Mobile-style vertical picker: a stationary focus pill with content passing through it; each item snaps into a complete stop using pronounced outQuint deceleration, with distance-based opacity/font-size/grayscale falloff and a subtle scaleY pill breath after settling
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Vertical Picker Loop

Use cases: list shots introducing feature/scenario names individually; selection demonstrations; mobile picker controls
Duration: about 3.6s (108f@30fps)
Energy: Medium (each snap marks a beat, with 5 evenly paced beats)

## Intent
Give selection a physical feel: the focus frame stays fixed while content scrolls through it and snaps into place.
Each item must **remain genuinely still for several frames** after stopping; continuous scrolling reads as loading, while the pause communicates
"this item is selected". Distance falloff (opacity + font size + grayscale together) is
the essential device for keeping the audience's attention on the center row.

## Core Motion Design
- Viewport 300×170px (5 rows × rowH 34); fix the focus pill on row 3
  (`top: rowH*2`), white fill + 1px `#E3E3E6` stroke + `0 2px 8px rgba(0,0,0,.06)`
- Divide `t 0.05→0.95` evenly into STEPS=5 steps; movement within each step uses
  `outQuint(min(1, local/(1−HOLD)))`; the HOLD=5/14 tail remains completely still
  (each step ≈0.65s = movement ≈0.42s + stillness ≈0.23s)
- Translate the entire list with `translateY(rowH*2 − pos*rowH)`; content moves while the pill remains stationary
- Distance falloff (`d = |i − pos|`) has three bands: opacity 1→0.55 for `d≤1`,
  0.55→0.18 for `1<d≤2`; fontSize 17→14px (based on `d/2`);
  color uses INK for `d<0.5`, MID for `d<1.5`, and `#B9B9BE` farther away
- Inline icon opacity `max(0, 1 − d*1.6)`; only the focused row shows its icon
- After snapping, the pill breathes once with `scaleY 1 + sin(min(1, land/0.6)·π)*0.06`
  (`land` is >0 only within HOLD, so breathing begins only after snapping finishes)
- Add PAPER→transparent gradient masks over the top and bottom 26% of the viewport so items fade naturally in and out

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Row height/visible rows | rowH 34px × 5 rows, focus on row 3 | Visible row count must be odd so the focus row sits at visual center |
| Step count | STEPS=5, evenly paced over t 0.05→0.95 | 5 beats is the comfortable maximum for 3.6s; 7 compresses each beat to 0.46s and becomes unreadable |
| HOLD | 5/14 ≈ 0.357 (still tail ≈0.23s per step) | **Critical**: zero HOLD creates constant scrolling and removes the snap entirely |
| Snap easing | outQuint (applied to local/(1−HOLD)) | Sharp outQuint deceleration feels magnetically captured; outCubic is too soft |
| opacity falloff | 1 → 0.55 (d≤1)→ 0.18 (d≤2) | Keep adjacent rows at 0.55 so viewers sense content above and below; 0.3 isolates the selected row |
| fontSize falloff | 17→14px, based on min(1, d/2) | Font-size variation adds a second depth cue; opacity alone looks flat |
| Icon visibility | max(0, 1 − d·1.6) | Only the focus row has an icon, reinforcing the current selection |
| Pill breathing | scaleY 1→1.06→1, completed within 0.6·HOLD after settling | 0.06 is the upper limit; larger motion makes the pill compete with the content |

## Known Pitfalls
- The pill must be a **fixed layer with zero `translateY` displacement**; `scaleY` breathing must not introduce
  translation; otherwise the focus frame drifts and "content passing through focus" loses its meaning
- Applying distance falloff to `fontSize` triggers per-frame reflow (fixed row height prevents layout jumps),
  auto row height causes jitter; rowH must stay fixed
- Match gradient-mask color exactly to background PAPER; even a slight mismatch reveals a boundary band
- Position the outer-left 26×22 square AI badge relative to screen center using `margin:-11px 0 0 -186px`
  positioning; update 186px whenever the viewport width changes
- ITEMS contains 7 placeholder feature names (such as "Data Cleanup"); when replacing them with real feature names,
  varying label lengths affect perceived centering; reduce font size when a single line exceeds 300px instead of wrapping

## Reference Implementation
reference-implementations/interaction/vertical-picker-loop/
 (PickerCarouselFeatureCycle.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
