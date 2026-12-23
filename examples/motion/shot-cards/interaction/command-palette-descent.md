---
name: omniailab-motion-command-palette-summon
description: Command Palette Summon - Full-screen dimming with blur, ⌘K panel drops down with overshoot, candidate rows stagger in, and the list narrows in real-time as you type
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Command Palette Summon

Applicable: "All-in-one input box" narrative for productivity products; signature entrance for command palette / search / shortcut features
Duration: 4–5s
Energy: Medium (Ritualistic; drop-in frame and narrowing are two minor impact beats)

## Intent
The signature ritual of Raycast/Linear release videos: with a subtle chime, the entire UI world dims.
Make way—the ⌘K panel drops from above center, and candidate lists stagger in. Type two letters,
and the list narrows in real-time—"Everything you need is in this input box." Simulating interaction at real human
operating speed (R3), the "squeezing" sensation of narrowing comes from row-height collapse rather than opacity fade.

## Action Phases
| Phase | Frame Reference | Content |
|------|------|------|
| 1 Static | f0–12 | Dashboard initial state |
| 2 Make Way | f12–22 | Background dims to 45% + blur 10px |
| 3 Summon | f18–33 | Panel drops in from -20px, overshoots +8px and settles (overlaps with dimming) |
| 4 Candidate Surface | f32–56 | 5 rows stagger upwards every 4f |
| 5 Input Narrowing | ~f62–90 | Two keystroke characters appear, row height collapses and narrows 5→2 (unmounts after collapse) |
| 6 Selection Freeze | Final ≥40f | First item highlighted (background color + left stroke), cursor turns solid, true stillness |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Dimming | Brightness 45% + blur 10px, 10f | Insufficient dimming fails to highlight the panel; total blackness loses context |
| Drop-in | 20px above origin, overshoot 1 beat to settle | No overshoot reads as a simple fade-in, killing the ritualistic feel |
| Candidate Stagger | 4f/row | Appearing on the same frame reads like a static texture |
| Narrowing | height→0 + overflow hidden collapse | Fade-out narrowing lacks a "squeezing" feel; must unmount once collapsed |
| Cursor | Blink cycle 16f; forced solid after freeze | Blinking until the end prevents true stillness (demo precedent) |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not final production specs;
  initial production runs must be verified with real assets
- Typing rhythm follows human typing speed (R3 precedent), with an interval of ≥12f between the two keys
- For the combined variant, see Theme Switch Style B (panel shrinks into a point to trigger theme ripples)
- Production candidate rows should feature real feature names—this is a natural showcase placement for feature lists (P4 mapping)
- Audio: A subtle chime upon summoning (non-game sound), 2 keycap simulation sounds for keystrokes,
  and a light pop for highlighting (S1/S4 homologous)

## Reference Implementation
reference-implementations/interaction/command-palette-descent/
(CommandPaletteSummon.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
