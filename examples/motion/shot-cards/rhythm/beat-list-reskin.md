---
name: omniailab-motion-beat-step-list-theme-cycle
description: A three-channel metronome: an adjective list steps upward one line per beat, a fixed central pill catches and recolors the next word, and the full-frame background changes on the same beat.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Beat-synced list and theme cycling

Applicable to: Sequences presenting one product through multiple moods or themes (modern/playful/expressive); a film's strongest rhythmic passage, locked to the music.
Duration: 30f setup + 18f per beat × beat count + final hold; about 3.5s for 3 beats (demo 110f)
Energy: High (0.6s, three channels jump in one beat, density type high energy)

## Intent
One theme-color change demonstrates a feature. Three changes, each 0.6 seconds apart, turn it into a rhythmic device: selected row, pill color,
and full-frame background all snap on the same frame. Simple variable changes create
the film's densest rhythmic passage. Two conditions matter: **all three channels must share the beat**; if
one drifts by half a beat, the unified snap becomes three unrelated animations. The second is **snapping rather than scrolling**:
complete the move within the first 6f, then hold completely still for the remaining 12f. Each beat must land, not glide.
A uniformly scrolling list remains just a list.

## Core animation
- Keep the central pill **fixed in the viewport** while translateY advances the list by one row per beat. Visually,
  the pill appears to catch each new word, although the list moves around it.
- Each beat lasts 18f (0.6s @30fps ≈ 100BPM); movement occupies only the first 6f:
  `snap(t) = 1-(1-x)^3.2` gives a steep ease-out; all remaining frames hold still.
- Drive all three channels with the same tInBeat: list position, pill/background color
  mixed per rgb channel, and pill squash. Use one clock rather than independent timing curves.
- Advance through a theme table (demo: off-white/dark brown → green → purple → red/dark navy). Pair the pill
  and background as coordinated light/dark shades, not independently randomized colors.
- Pill squash: complete scale 1.12 → 0.97 → 1 within the opening 6f of each beat.
- Selected text is white; unselected text is 34% white. Feather the viewport's upper and lower 300px with background gradients.
  Keep the feather color synchronized with bgColor; otherwise a visible fringe appears during color changes.
- Hold the initial list for 30f so the audience recognizes it before the first rhythmic change.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Beat length | 18f (BEAT_LEN; match the audio BPM) | Below 12f, words become unreadable color flashes; above 26f, the rhythm becomes separate demonstrations |
| Snap window | First 6f; ease-out exponent 3.2 | Above 10f or with softer easing, the snap becomes scrolling and loses its metronomic quality |
| Beat count | 3–4 beats | At 5+, the pattern becomes predictable; 1–2 beats do not establish a metronome |
| squash | 1.12→0.97→1 | Without it, the pill looks like a texture swap; above 1.2, bouncing distracts from color changes |
| Background range | Adjacent themes share luminance but differ in hue (all dark) | Dark-to-light jumps read as flashes rather than theme changes |
| Setup/final hold | 30f still before the sequence; hold ≥ 30f after the last beat | Without setup, the first beat looks like a bug; without a final hold, the last color never registers |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The theme-switch card stages a single transformation (a sweep or ripple) as
  a narrative event. Use that card to demonstrate dark mode; use this one for
  repeated changes that communicate multiple moods, themes, or variety.
- This and the giant-type impact card both create dense rhythmic passages. Choose one or separate them widely:
  repeating a major accent every 0.6s across both will exhaust the audience.
- **Sound is essential**: align each change with a drum hit (adjust BEAT_LEN to the BPM). Without music,
  three synchronized channels can look like a malfunctioning interface.
- Keep the word count ≥ beat count + 2, leaving unselected words below the final selection. Ending on
  the list's very last row makes the layout look incomplete.
- Determine the highlighted row from the integer beat index and color interpolation from fractional tInBeat, as in the demo.
  Using fractional values for both creates a half-white, half-gray intermediate word.

## Reference implementation
reference-implementations/rhythm/beat-list-reskin/
 (BeatStepListThemeCycle.tsx)
Original film source: bear-app 22.3 – 24.6s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
