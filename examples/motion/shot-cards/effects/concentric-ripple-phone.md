---
name: omniailab-motion-radial-ripple-phone-chips
description: Four-layer concentric circles with out-of-phase breathing like water ripples on a light gray background, central phone mockup with auto-slow-scrolling feed on screen, and white chips on both sides spring popping in sequence and hovering.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Concentric Ripple Phone

Applicable to: "This is it" freeze-frame shots for mobile products; introductory sections with feature points listed on both sides; product panoramas for intros/outros.
Duration: Approx. 5.6s (168f @ 30fps)
Energy: Low (quiet, breathing feel, relies on the continuous fluctuation of concentric circles to avoid feeling static)

## Intent
Place the phone in the exact center of the frame and keep it "alive" with minimal motion: concentric circles handle the atmospheric breathing, auto-scrolling inside the screen proves "there is content running inside," and the chips on both sides highlight feature names.
Each of the three layers of motion is extremely slow, and only when stacked do they avoid looking completely static—this is the standard setup for product freeze-frame shots.

## Motion Core
- 4 layers of concentric circles (560/440/320/210px, `#d7dbe1` to `#eef0f3` from dark to light) each running
  `scale 1 ± 0.06`, with 1.5 sine cycles throughout the entire film, and an adjacent layer phase difference of 1.7 rad
  —out-of-phase motion is the key to creating "water ripples" rather than an "overall scale."
- Phone mockup 132×264, 22px border radius, `0 24px 50px rgba(58,64,74,.35)`
  drop shadow, with 8 skeleton cards inside the screen forming a feed.
- Feed `translateY 0 → −150px`, window `t 0.08 → 0.98` **linear without easing**.
- Chip pop: `seg(t0, t0+0.12, outBack)` drives scale 0.8 → 1, opacity jumps to maximum
  within the first 0.08; left chip starts at 0.22, right chip starts at 0.40.
- After pop, it connects to a `sin` hover of ±3px (2 cycles/whole film), gradually introduced via
  `seg(t0+0.12, t0+0.3)`—it doesn't start floating the exact moment it lands.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|---|---|---|
| Concentric circle layers/sizes | 4 layers, 560/440/320/210px | 3 layers fail to fill the frame; with 5+ layers, the outermost layer gets clipped leaving only color bands. |
| Breathing amplitude | scale 1 ± 0.06, 1.5 cycles/whole film | 0.06 is already the upper limit; reaching 0.1 reads as "pulse animation" rather than water ripples. |
| Phase difference | Adjacent layers 1.7 rad | Identical phase = whole block zooms in/out; a difference of 1.7 creates the illusion of ripples radiating from the center. |
| Phone drop shadow | `0 24px 50px rgba(58,64,74,.35)` | The shadow is the only visual cue that the phone is "floating on the ripples"; removing it makes it flat. |
| Auto-scrolling | `translateY 0 → −150px`, `t 0.08 → 0.98` linear | Adding easing immediately reads as "someone is swiping"; linear motion is what defines auto-play. |
| Chip pop | `outBack`, 0.12 duration, scale 0.8 → 1 | The overshoot of `outBack` provides all the texture of a "pop-up"; switching to `outCubic` makes it flat. |
| Chip timing | Left 0.22 / Right 0.40 (approx. 0.6s gap) | Appearing simultaneously reads as two labels; staggering them creates the rhythm of "introducing them one by one." |
| Chip hovering | ±3px, 2 cycles, fades in within 0.18 after pop | An amplitude exceeding 5px competes with the breathing of the concentric circles for attention. |

## Known Pitfalls
- Chips use `calc(50% + 86px)` to position relative to the phone's edge; altering the phone's width requires synchronously updating
  this 86px, otherwise the chips will overlap the mockup.
- The in-screen feed consists of placeholder content of 8 skeleton cards; when replacing with real screenshots, the total height must
  exceed `150px + screen height`, otherwise scrolling to the bottom will reveal white space.
- Concentric circles are stacked solid colors (not stroked rings), so the layer order must be appended from largest to smallest;
  reversing the order will result in only the largest layer being visible.
- `ACCENT_RGB` (default `122,134,153` neutral gray-blue) only affects the in-screen thumbnail gradient;
  to match project brand colors, modifying this single variable is enough to reskin.

## Reference Implementation
reference-implementations/effects/concentric-ripple-phone/
(RadialRipplePhoneChips.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
