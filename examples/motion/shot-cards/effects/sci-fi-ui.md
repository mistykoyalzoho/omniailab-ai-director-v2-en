---
name: omniailab-motion-fui-hud-moves
description: FUI/HUD Two Styles - line-unfold-panel (line to plane CRT grammar) and reticle-lock-on (framing box fly-in to lock target)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Sci-Fi Interface

Applicable: A for panel entry/exit in dark-field/sci-tech segments; B for "look here" target callouts (replaces arrows and red circles without freezing the frame).
Duration: A 3–4s (including exit) / B 2–3s
Energy: A Medium / B Medium-High (the lock-on frame is the hit point)

## Intent
Two neutralizable motifs for fictional sci-fi user interfaces (Jarvis/Territory). A is a ritualistic power-on/power-off for panels: an extremely fast 1px thin line pulls out -> expands vertically into a panel -> content fades in; exit reverses this by compressing to a line, shrinking to a dot, and extinguishing (old CRT shutdown). Grayscale thin lines are sufficient; techno-blue is not required.
B is moving target acquisition: four L-shaped corner markers rush in from off-screen, overshoot and rebound, and "click" to lock onto the four corners of the target element while popping up a label. This differs from freeze-annotate (which freezes the frame for annotation), as this card calls out targets amidst motion.

## Style Selection
| Style | Approach | Applicability |
|-------|----------|---------------|
| A line-unfold-panel | scaleX 0->1 (out poly4 sharp pull 5f) followed by scaleY 3px->full height (out cubic 9f), content fades in one beat early; exit mirrors in reverse | Dark-field panel entry/exit; power-on/off ritualistic feel |
| B reticle-lock-on | Four L corners = four identical mirrored parts of a rectangle, decoupling fly-in (10f out cubic) from scaling (2.2x -> 0.94x -> 1 overshoot rebound); target slightly brightens on lock-on frame + label pops out via back easing | Target callout; hitting strong beats in sound effects |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| A Dual-stage Rhythm | Line pull 5f sharp vs. plane expansion 9f smooth | The rhythmic difference is the essence of the technique; equal lengths make it flat |
| A Line Body | White glowing bar ~3px grade; conditional switching between line/dot stage and panel stage | Must conditionally unmount after extinguishing to achieve true stillness |
| B Fly-in Distance | Rush in from off-screen >= 1000px | Short distances read as "corner markers appearing" rather than "rushing in" |
| B Overshoot | Shrink past to 0.94x then rebound to 1 | Without overshoot, there is no "click" lock-on sensation |
| B Lock-on Frame | Target white overlay flash 0.55 -> hold 0.28 + label pops out on the same frame | If the slight brightening and the label are off-frame, it falls apart |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not finalized production specs. Initial production runs must be verified against real assets.
- Remotion lacks `Easing.quart`—use `Easing.poly(4)` (demo testing threw an "easing is not a function" error case).
- Style B <= 2 times per film: consecutive uses read as a military template; the two locked targets must be different.
- Style A and glow-flyline both belong to dark-field vocabulary; do not stack lighting effects back-to-back in adjacent segments (Q4 homology).
- Audio: A features a short whoosh for line pulling and a light pop for expansion; B features a "click" on the lock-on frame (mechanical click rather than game UI sound, within S1 boundaries).

## Reference Implementation
reference-implementations/effects/sci-fi-ui/
(LineUnfoldPanel.tsx / ReticleLockOn.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
