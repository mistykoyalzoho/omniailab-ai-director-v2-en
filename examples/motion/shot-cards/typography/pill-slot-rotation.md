---
name: omniailab-motion-pill-chip-slot-cycle-handled
description: In the white-background sentence "Your `chip` Handled", the words inside a dark pill rotate vertically in a scroll wheel. The pill width interpolates smoothly based on pre-measured text widths, causing text on both sides to be naturally pushed apart or gathered. Grey ghost items with 13% opacity appear above and below the pill.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Pill Slot Cycle

Applicable to: Selling points using sentence structures like "We handle your ___"; one-line wrap-ups for SaaS feature lists; primary visual shots for light-background brand films.
Duration: Approx. 5.0s (150f @ 30fps: static hold -> 3 transitions (0.25/0.47/0.69) -> tail static hold)
Energy: Medium (stable three-beat rhythm; width scaling is the only continuous motion)

## Intent
There are two schools of thought for word slot rotation: making the sentence avoid changes (fixed-width scroll wheels), or making the sentence **accept** changes (pill stretches wider, surrounding text gets pushed apart). This card is the latter. The cost is that the width must be calculated precisely; the reward is that the sentence reads as if it were alive—"Your" and "Handled" are pushed along, making the audience feel that the words inside the pill carry weight. The grey ghost items appearing above and below serve as the second cue: they explicitly signal "this is a scrollable list", giving the audience anticipation for the next word.

## Motion Core
- Width pre-measurement: During the setup phase, use a hidden `<span>` to measure `offsetWidth` word by word, add 74px of padding to each, and store them in `widths[]` (with an `o.w.length * 13` fallback to prevent unmounted sizing misses during setup).
- Position metric `pos` accumulated from 3 window segments: transition points `[0.25, 0.47, 0.69]`, each window is 0.12 (≈18f), easing `E.inOutCubic`—**eased at both ends**, corresponding to "wheel start-up and settling".
- Inner list `colIn` vertical shift `-pos * 48`px (line height 48 = pill height); pill width takes `lerp(frac, widths[ci], widths[ci+1])`. Because of **intra-frame interpolation**, the scaling is continuous, and the `flex:none` text on both sides is naturally pushed apart by the flex layout.
- Ghost items sit outside the pill (inside `chipWrap`), -38px top / 58px bottom, taking the preceding and succeeding neighbor text of `round(pos)`, micro-shifting with the scroll `(pos - near) * 48 * 0.5` (**half-speed parallax**, moving half as slow as the words inside the pill to feel like an "outer ring").
- Ghost item opacity `0.13 * (0.4 + settle * 0.6)`, `settle = 1 - min(1, |pos - near| * 3)`—faintest mid-scroll, clearest upon settling.
- Each line has a two-part structure of emoji + word (emoji 18px, word 700 22px white text), pill `#1a1c24` background + `0 8px 24px rgba(20,22,40,.22)` drop shadow + `overflow:hidden`.

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Word List | 4 words + emojis (Sales/Workflow/Admin/Reports), 3 transitions | Length difference of words dictates the visual impact of the push-apart effect: demo shortest is 5 letters, longest is 8 letters; a >2x difference causes the pill to jump too violently, throwing the sentence center of gravity left and right. |
| Transition Points | `[0.25, 0.47, 0.69]`, window 0.12 (≈18f) | Approx. 0.10 (≈15f) static hold between segments for reading words; initial static hold before 0.25 lets the audience recognize the sentence structure first. |
| Easing | `E.inOutCubic` | Easing at both ends feels like a scroll wheel starting and stopping; `outCubic` (easing only at the end) reads as being flung up, causing the pill width to mutate abruptly as well. |
| Pill | Height 48px, border-radius 99, `#1a1c24`, width = text width + 74 | +74 accounts for horizontal padding + emoji space; <50 makes words hug edges, >100 makes the pill fat like a button. |
| Ghost Items | Top -38 / Bottom 58px, base opacity 0.13 | 0.13 is the sweet spot for "visible but not competing"; >0.25 reads as three parallel lines of text rather than ghosts; deleting them removes the list cue. |
| Ghost Parallax | `(pos - near) * 48 * 0.5` (half-speed) | Half-speed provides the 3D depth of "the outer ring is further away"; same speed makes all three lines slide as a single block, making ghosts meaningless. |
| Sentence Font Size | Sides 30px/800, inside pill 22px/700 | Smaller inside the pill than the sentence is the correct hierarchy (badge attached to the sentence); equal or larger size reads as two titles fighting. |
| Color Scheme | Background `#fbfbfd`, sentence `#15171d`, white text in pill | Light background + single dark color block is this card's ID card; dark background versions will make the pill disappear and require a complete palette redesign. |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not finalized production specs. Initial productions must verify against real assets.
- **Widths are empirically measured via `offsetWidth` during the setup phase**: If webfonts haven't finished loading, you will measure the fallback font width, making the pill too narrow or too wide. When porting, ensure webfonts are ready before measuring, or switch to off-screen canvas `measureText`. The `length * 13` fallback only prevents crashes, not accuracy.
- Word length differences must be kept within 2x: width adaptability is both this card's selling point and its risk. The jump from `Sales` to `Workflow` is already the acceptable upper limit; anything larger causes the sentence sides to sway distractingly.
- Surrounding text must be `flex:none`: otherwise flex will compress them rather than move them, turning "pushed apart" into "squashed text".
- Ghost item text takes the neighbor of `round(pos)`, so right in the middle of a transition (`pos = x.5`), **the text will switch**—this happens when suppressed to its faintest by `settle`, making it largely imperceptible to the naked eye. However, if opacity is tuned up to 0.25+, this switch will become exposed.
- Emojis have varying glyph widths across platforms (especially `⚙️` with variation selectors), which can cause measured widths to drift by a few pixels. For production, it is recommended to switch to the project's own monochrome icons rather than relying on system emojis.
- Division of labor with Vertical Rolling Word Swapping: That card features fixed width, bare words, and a rolling blur (words are sentence components), whereas this card features adaptive width, a dark pill, and ghost items (words are badges). Use only one per film. Sonically, the three landing moments are three rhythmic beats—pair with lightweight switch/pill-snap audio, firing alternating dual samples. See `sound-design.md` for sound design discipline.

## Reference Implementation
reference-implementations/typography/pill-slot-rotation/
(PillChipSlotCycleHandled.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
