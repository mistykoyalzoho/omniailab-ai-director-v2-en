---
name: omniailab-motion-dashboard-glow-highlight-pill
description: Gold text suspended in a black void, a data dashboard rises from the bottom with perspective and maintains a continuous 3D drift; a golden flare patrols from the right to the bottom and stretches into a capsule, from which its start point traces the glowing outline of a popup window
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Dashboard Flare Capsule

Applicable: Heavy-feature reveals for financial/data products; high-end guidance for "pay attention here"; core beat for black-and-gold brand films
Duration: Approx. 2.0s (60f @ 30fps)
Energy: High (four segments packed into 2s: rise + patrol + stroke + popup, handoffs must be seamless)

## Intent
Use a beam of light to guide the audience's attention from the "entire dashboard" to "this single popup window." The flare first patrols between panels (announcing that something is coming), stretches into a capsule (building momentum), and then starts tracing the popup outline from the capsule's landing point (handoff)—the three segments are continuous transformations of the same light beam; a break anywhere turns them into three unrelated animations. The entire piece is only 2s long, with each segment using the landing point of the previous one as its starting point.

## Motion Core
- Gold text "Ready." uses `background-clip:text` + `drop-shadow` three-layer glow, remaining at full brightness until t≈0.30, then fading out with `inQuad`; glow follows `0.85±0.15·sin(t·π·9)` breathing effect
- Dashboard runs through 10 POSE keyframes (`[t, rotateX, rotateY, tx%, ty%, scale]`, with `inOutQuad` between segments): at t=0.300, `rotateX 34° / scale 1.62` reveals only the top-bar slice; by t=0.365, it is basically leveled and full-width; afterward, yaw slowly sweeps from −13° to +2.6°; between 0.62→0.72, there is a pull-back of `scale 0.943→0.707` to yield space for the popup
- Background blur "rises first, then recedes": `blur 0→4.5px` (0.58→0.66 inOutQuad), then recedes by 52% at 0.80→0.93, with the dimming layer peak `dim` at 0.22 retained
- Flare 6 keyframes monotonically move from `(80.5%, 42%) 22×22` to `(44.1%, 67.4%) 96×16`—moving toward the bottom-left + continuously stretching horizontally, without swinging back midway; fades out to hand off at 0.655→0.678
- Glow stroke `stroke-dashoffset` draw-on (0.655→0.775 outQuad), starting point `SX` back-calculated from the final frame x=44.1% of the flare; convergence at 0.79→0.93: stroke width 2.9→1.0px, `#fff0c4→#e6c887`, glow almost entirely removed, turning into a persistent thin golden frame
- Popup baseplate arrives first at 0.665→0.75 (opacity × 0.72), text becomes clear at 0.715→0.84; the popup and stroke share the exact same transform chain, performing a half-amplitude drift at 0.45/0.5 times the camera pose

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Gold Text Fade-Out | Full brightness to t≈0.30, 0.30→0.355 inQuad | Must overlap with the dashboard rise; clearing the scene first and then rising breaks the continuity |
| Dashboard Rise | `rotateX 34°→5.5%`, `scale 1.62→1.055`, t 0.300→0.365 | Leveling within 0.065 (≈4f) is intentional: slowing down reads as "a panel floating up" instead of "the camera pressing down" |
| Persistent 3D Drift | yaw −13°→+2.6°, scale 0.943→0.707 | Drift must not stop: any stillness exposes that this is a flat image |
| Flare Patrol | 6 keyframes, 22×22 → 96×16 | Monotonically toward bottom-left + stretches only without swinging back; a single swing-back reads as "light is searching for something" |
| Background Blur | blur peak 4.5px, recedes by 52% at 0.80→0.93, dim 0.22 | Rising only without receding = the entire frame is blurred at the end; receding to 0 loses the depth of the popup |
| Stroke Draw-On | dashoffset 0.655→0.775 outQuad, starting from the bottom edge counterclockwise | outQuad fast start is required to catch the momentum of the capsule "flinging out" |
| Stroke Convergence | 0.79→0.93: 2.9→1.0px, `#fff0c4→#e6c887` | Convergence is the semantics of "light turning into UI"; without convergence, it remains a special effect throughout |
| Popup Fade-In | Baseplate 0.665→0.75 (cap at 0.72 opacity), text 0.715→0.84 | Baseplate precedes text, creating the sequence of "frame exists first, content fills in later" |

## Known Pitfalls
- **The SVG stroke and the popup must share the same container and a 1:1 px viewBox**. Previously used `300×220` + `preserveAspectRatio="none"`, which resulted in non-uniform scaling to x0.39/y0.49: stroke widths were inconsistent horizontally and vertically, rounded corners were stretched into ellipses, and the entire stroke floated outside the outline—this is the root cause of "light drawing position inconsistent with the popup"
- Flare cannot use `mix-blend-mode:screen`: `perspective` on the root isolates the blending, causing the flare to appear gray; switch to a solid bright core + `box-shadow` for outward glow
- Stroke starting point `SX` must be back-calculated from the final frame x of the flare. Hardcoding coordinates means that any modification to the patrol path breaks the handoff of "light stretching into a capsule and then tracing the stroke"
- Gold text uses `background-clip:text`, so glow can only use `filter: drop-shadow`—`text-shadow` is ineffective on transparent text
- The dashboard order book/K-line/trading panels and popup copy are all placeholder data (generated via deterministic random walks), which must be replaced with the project's actual interface upon integration

## Reference Implementation
reference-implementations/effects/dashboard-flare-capsule/
(DashboardGlowHighlightPill.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
