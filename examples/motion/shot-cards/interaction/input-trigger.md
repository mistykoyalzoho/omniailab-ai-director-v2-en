---
name: omniailab-motion-input-trigger-moves
description: Input Trigger Patterns - cursor-performance (cursor performance click punch-in) and keycap-smash-cut (keycap fuse ignition smash cut)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Input Trigger

Applicable: First-person segments of launch films: demonstrating core interactions, immediate climax upon opening; audience is "using" rather than "watching" the product
Duration: A ~5s / C ~5s
Energy: A Medium / C High

## Intent
First-person grammar of a launch film—the audience is not "watching" the product, they are "using" the product: the cursor is the hand, the keycap is the fingertip, triggering is narration. Commonality of both patterns: **The interactive action acts as the trigger, the product visual acts as the gunshot**. Pattern A is a slow trigger—magnifying the cursor sliding in with personality and clicking, the camera punches in at the click point and then slowly pulls back, with a departure and return (distinguished from a crash-zoom: slow, anchors to the cursor, and returns); Pattern C is a fuse—fake 3D keycaps (⌘K) breathing and floating, 3f squish + bottom bright-ring overflow acting as the fuse, pressing ignites a 30f full-screen roar, with the highest-climax frame sharply cutting into a clean, static wide shot. Press → Explosion → Conclusion. Selection: Use A for demonstrating interactions, use C for opening with an immediate climax.

## Pattern Selection
| Pattern | Implementation | Applicable Scenario |
|----|------|------|
| A cursor-performance | Cursor slides in via a triple Bézier arc + terminal wrist-flick overshot, hover brighten, click frame button depressed + ripple + punch in 1.4x, holds for two beats and slowly pulls back | Feature close-ups of core buttons/interactions |
| C keycap-smash-cut | Keycap breathes and floats → 3f squish + bright ring fuse + 30f card rushing toward the lens from four sides with continuous accelerated roaring → hard cut on the peak-momentum frame to a static wide shot, keycap embedded in the top bar | Opening conclusion of the entire film; highest energy |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|----|-------|----------|
| A Wrist-flick | Bézier t reaches f24 with 1.05 overshot, then 6f curves back | Linear slide-in without overshot lacks "personality" |
| A Hover Brighten | Dark background #2f2f2f→#555553 (4f) + scale 1.05 | Brightening on a white background is invisible (brightening case law); only works on dark backgrounds |
| A Ripple | Diameter 60→380 out-cubic 22f diffusion / opacity 0.9→0 linear 26f dissipation, decoupled; unloads conditionally at f66 | Diffusion and dissipation sharing the same curve reads as a mushy fade-out |
| A Punch-in | f40–52 scale 1→1.4 (starts on the same frame as the click) → holds for 20f → 18f inOut pull back; origin pinned to the click point | Cursor and button must share the same scaling layer, otherwise the punch-in drifts |
| C Fuse Squish | box-shadow thickness 12→3px, completed in 3f + sinks 14px + key surface darkens; bright ring out-cubic 90→560px diffusion, linear dissipation decoupled | The 3f thickness squish is the soul—the core checkpoint; without thickness difference, it is just a color change |
| C Roaring | 28–58f six-object two-round pass (second round is shorter) Easing.in(quad) acceleration + scale 1.5→3 + blur 1→5px velocity gating | Must keep accelerating throughout; uniform-speed roaring kills the momentum |
| C Smash Cut | f58 single frame returns static JSX, keycap 44px embedded in top bar, dead silence ≥82f | Post-cut visuals must not contain any frame-dependent properties |

## Known Pitfalls
- The demo is tuned and verified on grayscale/placeholder assets—parameters are tuning starting points rather than finalized combat specifications; initial deployment requires verification against real assets.
- Input triggers per film ≤ 2 times—each should act as a paragraph-level switch; pressing the keycap three times in a row tells the audience this is just transition flashy filler, and the trigger fails.
- Strong dependency on A/C audio: click sampling/keystroke sampling must sync with the trigger frame (sound-design §4.5); a silent press reads as the UI moving on its own.
- After C's smash cut, the keycap must be recycled in the new scene (embedded in the top bar to echo the fuse)—otherwise it is just two techniques lined up rather than a combination—the core checkpoint of combination.
- C's roaring segment shares the same origin as the smash-cut card (trailer grammar C-style); choose one between the two per film.

## Reference Implementation
reference-implementations/interaction/input-trigger/
(CursorPerformancePunchIn.tsx / KeycapSmashCut.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
