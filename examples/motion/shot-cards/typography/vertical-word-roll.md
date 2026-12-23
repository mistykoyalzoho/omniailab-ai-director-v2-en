---
name: omniailab-motion-vertical-word-roll-blur-cycle
description: End-of-sentence words replaced by a vertical roller, 3 word changes at 0.55s each (70% outQuint + 30% outBack, fast start with extremely slow finish and micro-overshoot), adjacent lines apply vertical blur and grayscale based on distance, and the center word transitions instantly from gray to accent color upon settling
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Vertical Word Roll Word Change

Applicable: A single-line selling point consisting of a sentence stem like "Built for ___" + an audience/target enumeration; clean shot for light-themed brand videos
Duration: Approx. 5.0s (150f@30fps: static state -> 3 word changes -> tail group fade-out)
Energy: Medium (steady three beats, no peaks)

## Intent
The optimal solution for word changes at the end of a sentence is a roller rather than a crossfade: the roller inherently carries **direction** (flipping upwards), letting the audience know "there is a next one." The two identity markers of this card are the **vertical blur** of adjacent lines (roller depth of field, simulating the out-of-focus effect of a mechanical drum) and the **coloring** upon settling (gray -> accent color, "this is the answer"). The sentence stem `Built for` remains completely motionless throughout—the eyes are pinned to the roller, and any wobble in the stem ruins the enumeration feel.

## Core Motion Design
- Positional value `p` is accumulated from 3 windows: `STEPS = [0.16, 0.36, 0.56]`, each window is 0.11 (≈16f, approx. 0.55s), with a 0.09 static gap between windows for the audience to read the words
- Each window's easing is a **mixed curve**: `0.7·E.outQuint(u) + 0.3·E.outBack(u)`—outQuint provides the mechanical deceleration of "fast front, extremely slow back", and the 30% outBack provides a micro-overshoot and fallback upon settling
- Reel positioning `translateY(ROW - p·ROW)`, ROW=44px, mask height `ROW·3`=132px (revealing three lines)—the center line is constantly the second line of the mask
- Distance-driven three channels, `d = |i - p|`:
  - blur: `3d` when `d<1`, `3 + 2·min(d-1,1)` when `d≥1` (max 5px)
  - opacity: `1 - 0.65d` when `d<1`, otherwise `max(0.1, 0.35 - 0.23(d-1))`
  - color: `mixHex(ACCENT_DIM, ACCENT, clamp01(1 - 2.4d))` — **it is completely dark when `d>0.42`**, so only the exact moment of settling turns into the accent color, staying gray throughout the scroll
- Wrap-up `seg(t, 0.9, 0.985)` fades out the entire group (sentence stem + roller), leaving no ghosting for the next shot

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Word List | 4 words (Apps→Teams→Data→Everyone), 3 word changes | The final word is the conclusion (the widest word), the first three are examples; >5 words makes the audience start counting, <3 words fails to convey "enumeration" |
| Beat Points | `[0.16, 0.36, 0.56]`, window 0.11 (≈16f) | The 0.09 (≈13f) static gap between segments is for reading the words; a beat where words cannot be finished reading equals no change; window >0.18 keeps old and new on screen together for too long |
| Easing Formula | `0.7·outQuint + 0.3·outBack` | outQuint is the source of mechanical deceleration; the 30% outBack gives the "click" feeling upon settling, while pure outQuint reads like an electronic screen slide |
| Row Height / Viewport | ROW 44px, mask `44×3`px, word width 190px | Revealing three lines gives a drum feel (revealing one line reads as a crossfade); width hardcoded to 190 to avoid crowding the sentence stem, longer words require proportional increases |
| Adjacent Line Blur | Neighboring lines 3px, max 5px, **vertical perception only** | Blur is the ID card of "drum depth of field", removing it degrades into text strip translation; >8px makes neighboring lines blur into a gray bar where characters are indistinguishable |
| Settling Coloring | `1 - 2.4d` mapping ACCENT_DIM→ACCENT | Coefficient 2.4 ensures coloring happens only at the exact moment of settling; <1.5 colors mid-scroll, ruining the sense of the answer |
| Font Size & Weight | Sentence stem and roller both 30px/800, `letter-spacing:-.5px` | Must be completely identical—if the roller words are larger than the stem, it reads as two separate elements rather than a single sentence |
| Wrap-up Fade-out | `seg(t, 0.9, 0.985)` as a group | Approx. 40f static hold after the final word settles before fading out; no hold equals wasted enumeration |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not finalized combat specs; first-time production deployment must verify with real assets
- **Mask width hardcoded to 190px**: When changing the word list, the longest word (demo `Everyone`) must fit inside, otherwise text will be clipped; conversely, if all words are short, a large blank space remains on the right, shifting the sentence's center of gravity to the left—changing the word list requires weight and width calibration together
- Word length differences should not be too extreme: mask width is fixed (this card does not do width auto-adaptation, that's the job of Capsule Slot Roller), and when the length difference is >2x, short words look isolated in the box
- Sentence stem must be pinned: the demo uses `flex + gap:14px` because the mask width is constant and will not push the stem—once changed to an auto-width roller, it must switch to absolute positioning anchored to the left end, otherwise the stem will sway left and right with word widths
- `p` is **accumulated** from three windows, so the three windows cannot overlap: overlapping causes `p` to cross an entire row within a single frame, causing the roller to "skip grids"
- Division of labor with Capsule Slot Roller: that card uses a dark capsule + width auto-adaptation to push things apart (words are badges), while this card uses bare word rollers (words are sentence components)—keep only one per video
- Sound: Each settling moment is a rhythm point, paired with light mechanical/switch sounds; triple bursts should alternate dual samples to prevent a machine-gun feel, see `sound-design.md` for sound design discipline

## Reference Implementation
reference-implementations/typography/vertical-word-roll/
(VerticalWordRollBlurCycle.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
