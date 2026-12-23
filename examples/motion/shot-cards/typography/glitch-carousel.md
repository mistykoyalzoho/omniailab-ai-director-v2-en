---
name: omniailab-motion-glitch-cycle
description: Loop-carousel of 4 status phrases in a same-line monospace slot, with head and tail fully glitched via probability keyframes [1,0,0,0.1,0,0,1], occasional single-character jitters in the middle, and simultaneous RGB splitting and full-row displacement upon switching; the last phrase's probability settles at 0 to ensure a clean finish
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Glitch Carousel

Applicable to: Status broadcasting during loading/building/deployment processes; "system self-description" in technical title sequences; a baseline bed requiring a machine tone to drive time forward
Duration: Approx. 5.6s (168f @ 30fps, 4 phrases at 42f each)
Energy: Medium-High (continuous high-frequency noise pulses, with switching points as peaks)

## Intent
The clumsiest way to broadcast status is to fade in four lines of text one by one. The carousel compresses them into **a single slot**:
The head and tail of each phrase are "fused" and then "solidified" with garbled text, while the middle is almost clean with only occasional spasms—what the audience reads is "the system is advancing step by step" rather than four independent pieces of copy. The glitch density is the grammar of this card:
Dense = switching, Faint = staying within this state. The bottom progress bar strings the four beats into a single timeline, and the final phrase brings the probability down to 0, locking in for a clean end.

## Motion Core
- Slots are pre-built with `MAXCH` spans based on the longest phrase (`min-width: 0.66em` fixed slot width), with shorter phrases padded with spaces on the right—**characters are neither added nor removed, only contents are swapped**, and the entire line never reflows
- Time segments divided equally: `slot = floor(t·4)`, intra-phrase progress `p = t·4 - slot` (42f each)
- Glitch probability keyframe `KF=[1,0,0,0.1,0,0,1]` linearly interpolated by p: **beginning 1.0 fully garbled, middle 0, bounces back to 0.1 around p=0.5 (occasional character spasms), ends back at 1.0 to melt into the next**
- Last-phrase dedicated `KF_LAST=[1,0,0,0.1,0,0,0]`, ending probability drops to zero → t=1 clean frame
- Per-character evaluation: replaced with character pool characters only when `rand(i·31 + bucket·17 + slot·97) < g`, hits randomly tinted with #6c8cff blue or #4a5270 dark gray; `bucket = floor(frame/2)`, meaning re-rolled every 2 frames
- Full-row jitter and RGB split intensity are all multiplied by g: `jx = ±g·10`px, `jy = ±g·4`px, `text-shadow` left red and right cyan offset by `g·3`px each (enabled only when g>0.04)—**the noise density is a single variable simultaneously driving character swapping, displacement, and chromatic aberration**, so the three never conflict; the bottom 120×2px progress bar `width = t·100%` runs linearly to full, pacing independently of the four beats

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Phrase Table | 4 items, longest 17 characters (`COMPILING SHADERS`) | 42f per item is the lower limit for "finishing reading a state"; over 5 items results in less than 34f each, making viewers see only flashes |
| Probability Keyframes | `[1,0,0,0.1,0,0,1]` (6 segments) | The 0.1 in the middle is proof of "life", removing it makes the middle of the phrase lifeless; cranking the 0 segments to 0.3+ turns the whole shot into a glitch mess |
| Re-roll Frequency | Every 2 frames (`floor(frame/2)`) | 1 frame per swap turns it into a gray band; 4 frames or more makes the glitch legible as "another word" rather than noise |
| Jitter Amplitude | `x ±g·10` / `y ±g·4`px | x greater than y is the key to horizontal tearing (proportional jitter reads as an earthquake); >20px causes the entire line to jump out of the slot |
| RGB Split | Left red and right cyan `g·3`px each, threshold g>0.04 | This is the ID card of "electronic glitch"; without a threshold, the 0.1 probability in the middle would leave the characters with perpetual fuzzy edges |
| Slot Width Font | SF Mono 26px, `letter-spacing: 3px`, slot `0.66em` | Monospace + fixed slot width is a rigid demand; 3px letter spacing gives breathing room between glitches, while crowding them together reads as a glitch block |
| Progress Bar | 120×2px, `#6c8cff` fill, linear | The only linear element, providing a stable reference for the four-beat noise; removing it makes the carousel unreadable as "progressing" |

## Known Pitfalls
- The demo has been tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not finalized battle-ready specs; initial live deployment requires verification against real assets
- **Character counts of the four phrases must be close when changing project copy (demo 12–17 characters)**: Slot counts are built once based on the longest phrase, with shorter phrases right-padded with spaces—if one has only 4 characters and another 30, the short one sits lonely and left-aligned in 30 slots, while the line width is held open by the longest one throughout, making the rhythm read as drifting
- Probability keyframes are 6 equal segments mapped to intra-phrase progress: if the number of phrase items changes, the duration of a single item changes accordingly, but the keyframe shape remains the same—so the more items there are, the shorter the absolute duration of the "fully garbled" segments becomes, weakening the switching sensation; exceeding 5 items requires widening the 1.0 segments at the head and tail
- The last item must use `KF_LAST` (ending drops to 0): using standard KF will cause t=1 to freeze on full glitch, reading as an unrendered frame when cutting to the next shot
- Dedicated to dark backgrounds: #0a0b10 background + cold blue noise is the foundation of the entire color scheme, RGB split is almost invisible on light backgrounds; strongly dependent on audio as well—the four switching points are naturally four rhythmic beats, and live deployment must be paired with electronic glitch/switch sound effects;
  Discipline for pairing found in `sound-design.md` (same elements share same sounds, rapid-fire alternates dual samples to prevent machine-gun effect)
- Division of labor with Glitch Lock: that card is a **one-time decryption** (glitch → fixed, no more glitches), while this card is a **loop broadcast** (glitch → fixed → glitch → fixed); keep only one per film, placing both side-by-side reads as reusing the same technique twice

## Reference Implementation
reference-implementations/typography/glitch-carousel/
(GlitchCycle.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
