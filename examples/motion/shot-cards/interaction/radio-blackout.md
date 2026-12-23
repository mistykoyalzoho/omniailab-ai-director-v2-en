---
name: omniailab-motion-chip-grid-single-select-blackout
description: Five option chips arranged in a 3+2 centered layout, fading in one by one; the selected frame first inserts a single gray press block, immediately followed over several frames by the background turning pure black, text turning white, and a 1→1.04→1 extremely slight bounce, while the remaining chips fade to 18% with their positions locked; subsequently, the remaining items are zeroed out, the black chip moves upward and narrows, and the formula line emerges below
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Radio Blackout

Applicable: Interaction demos for single-selection / package selection / tier selection; cause-and-effect shots of "what happens after selecting this"; pricing / parameter settlement flows
Duration: Approx. 5.0s (150f @ 30fps)
Energy: Medium-low (the only explosive point is that single frame of gray flash, everything else is contracting)

## Intent
A single-frame gray flash + three frames of inverted black simulates the two-stage state of real UI `:active → :selected` by breaking them apart. What the audience sees is "finger press" followed by "system confirmation", rather than a single gradient. The remaining chips drop to 18% while their **positions must never move**: once rearranged, the audience will think the page has refreshed, and the semantics of "single-selection" will be lost.

## Motion Core
- 5 chips are arranged in two centered rows of 3+2 (top 96/136, gap 10, height 30, border-radius 15), fading in one by one via outQuad with `d = 0.05 + i*0.028` (0.04 each)
- **1-frame press gray flash**: `seg(FS, FS+0.006) * (1 − seg(FS+0.006, FS+0.014))`, `rgba(120,120,120,.5)` overlay (FS=0.44, 0.006×5000ms ≈ 1 frame)
- **Inverted black**: Driven by `seg(FS+0.008 → FS+0.04, linear)` (≈5 frames) changing background `#fff→INK`, stroke `LINE→INK`, text `TXT→#fff`
- **Press bounce**: `sc = 1 + sin(pr·π)*0.04`, `pr` runs from FS+0.008→FS+0.075 — the sine wave ensures start and end return precisely to 1, requiring no extra keyframes
- **Remaining items demoted**: `fade = seg(FS+0.008 → FS+0.075, outQuad)` suppresses opacity to `lerp(fade, 1, 0.18)` = 18%, with `transform` constantly set to `none`
- **Convergence**: `lift = seg(FS+0.30 → FS+0.42, inOutCubic)` (approx. 1.5s after selection) remaining items opacity zeroes out, black chip `translate(cx·lift, −46·lift)` + `scale→0.82`; `cx = 220 − (offsetLeft + width/2)` is measured only once, making it simultaneously return to the centerline as it moves up
- Formula line `FS+0.36→FS+0.42` emerges, then deepens word by word until t≈0.98

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Entrance | Interval 0.028, 0.04 each, outQuad | 5 chips spread out in the first 0.2s, leaving time for the selection segment |
| Selection Moment | FS = 0.44 (approx. midpoint of the clip) | First half reads the prompt, second half views the result; FS earlier than 0.3 means the audience hasn't finished reading the options |
| Gray Flash | 0.006 light + 0.008 drop, rgba(120,120,120,.5) | **Just one frame**: giving it 2+ frames reads as a hover highlight, not a press |
| Inverted Black | FS+0.008→FS+0.04 linear (≈5f) | Linear is intentional: adding ease makes "turning black" feel procedural and too soft |
| Press Bounce | 1 + sin(pr·π)·0.04, across 0.067 | 0.04 is extremely slight; reaching 0.1 turns it into a bouncy button that steals the spotlight |
| Remaining Items Demoted | Demoted to 18%, position transform:none | **Position lock is the lifeline**: staying in the original place while demoted to 18% reads as "not selected" rather than "disappeared" |
| Convergence Moment | Starts at FS+0.30 (approx. 1.5s after selection), 0.12 inOutCubic | 1.5s is the minimum dwell time for the audience to clearly see the selected state; shrinking to 0.5s feels rushed |
| Upward Movement & Narrowing | translateY −46px, scale→0.82, horizontal compensation cx to center | Without cx compensation, it will drift to the left after moving up, reading as "dragged away" |

## Known Pitfalls
- `cx` uses a `measured` flag to be measured only once (the first frame `offsetWidth` might be 0, so null checking is required) — remeasuring every frame causes increasing deviation as the chip itself scales
- The `transform` of the remaining chips must be explicitly written as `'none'`, relying on flex auto-rearrangement will cause them to slide horizontally when remaining items zero out
- The selected item must translate within the same flex row, do not change `position`, otherwise it triggers inline rearrangement and causes other chip positions to shift
- Placeholder content: 5 "Option ... plan" option names + formula line "18% off · 42.00 → 34.44", all replaced upon delivery; overly long option names will break a single line (the third one is already a long-name stress test)
- Division of labor with `Label upgraded to user capsule`: That card **grows horizontally into a new object** after selection, whereas this card **moves up and narrows to make way for the result**; do not use them together in the same clip

## Reference Implementation
reference-implementations/interaction/radio-blackout/
(ChipGridSingleSelectBlackout.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
