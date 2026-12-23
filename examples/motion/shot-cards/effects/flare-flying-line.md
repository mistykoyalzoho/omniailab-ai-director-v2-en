---
name: omniailab-motion-glow-flyline-moves
description: Three Styles of Dark-Field Glows and Flylines - glow-orb-ambient glow base noise, flyline-arc flyline connection, orb-flyline-relay same-frame resonance combination
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Glow and Flyline

Applicable to: Atmosphere and data storytelling of the sole dark-field sequence in the entire film: use A for laying the base noise, B for conveying data flow, and C for background-foreground dialogue; Linear website aesthetic.
Duration: A ~5s / B ~4.7s / C ~5.2s
Energy: A Low (base noise level) / B Medium / C Medium-High

## Intent
This is the first card in the library that lives entirely in a **dark field**. Reversing the white-background brightening-invisible precedent:
To play with light, go to the dark field first. A is the breathing of space—three heavy blur glow spots near a black background drift organically, the edges of the deep center card glow as the nearest glow spot approaches, and the background is no longer dead; B is the verb of data—a glowing arc "shoots" from Card A to Card B, with the highlight leading, a fading light tail, and an endpoint stroke pulse lighting up, giving direction to metric correlation for the first time; C is the welding of A+B—the frame adjacent to the flyline endpoint has its glow spot swell in brightness for one frame, achieving **same-frame resonance** between the atmospheric layer and the event layer, talking to each other instead of acting independently (combination critical point: separating the resonance frame degrades it into two juxtaposed cards).

## Style Selection
| Style | Method | Applicability |
|-------|--------|---------------|
| A glow-orb-ambient | Three 500–700px radial glow spots + blur(100px), dual-sine drift; card-edge glow weighted by glow spot distance [180,720]px → [1,0] driven by max | Dark-field sequence base laying; card breathing sensation |
| B flyline-arc | Hand-written bezier 100-segment sampling, 22f out-cubic growth; head condition-mounted leading, segment opacity fades by distance to head; endpoint stroke pulse, relay-compatible | Data flow/metric correlation; dashboard storytelling |
| C orb-flyline-relay | A+B welding: glow spot surge and card pulse share the endpoint frame, brightening 1 + 1.6 × surge, 5f rise, 15f dissipation | Dark-field highlight segments; three-card relay convergence |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| A Glow Spot | Peak opacity 0.32 / 0.22 / 0.18; total drift amplitude ≥ 240px, period 92–134f cross-varying | Same-period drift reads as overall shaking rather than "organic" |
| A Card-Edge Glow | box-shadow 0→28px white 0.25 | Glow-free spots and card do not recognize each other |
| A Convergence | 90–120f out-sine convergence freeze (initial slope ≈ 0.94 approximating continuity), final 30f true static | Hard-stopping a frame reads as card crash; easing convergence achieves true static |
| B Line Body | White line 4.5px + 9px dark backing; dark-field version can remove backing | White line directly vanishes on shallow background without backing (demo precedent) |
| B Head | White dot 9px + halo, conditionally mounted only during growth phase | Opacity dropping to 0 is not shedding the mask, never truly static |
| B Pulse | Stroke diffusion out-cubic 6f / dissipation linear 12f | White background forbids brightening—use darkening mask 0.16 instead |
| C Resonance | Endpoint frame starts surge synchronously; card brightens to 1 in 8f + stroke pulse residual 0.3 | Resonance offset by more than 2f fails to read as "dialogue" |
| C Timeline | Action ends before f98, glow spot freezes at f120, final 35f true static | Atmospheric layer freezes last, event layer recedes first |

## Known Pitfalls
- The demo was calibrated and approved on grayscale/placeholder assets—parameters are calibration starting points, not final combat specifications. Initial real-world use must be verified with actual assets.
- High switching cost between the dark field segment and the paper-ink shallow-background main visual—≤ 1 dark-field segment per film, use shot-handover cut concealment pads for entry and exit, never hard-cut between light and dark.
- The final segment of glow spot drift **must** ease and converge to static before freezing—linear drift with a direct clamp is a visible sudden brake (Style A out-sine convergence precedent).
- Practical brand color palette: Use brand color pairs for glow spots (e.g., blue-purple); grayscale parameters only guarantee lightness relationships, hue contrast requires readjustment.
- When B relay lines ≥ 3, switch to C—pure flyline chains read as big-screen templates; resonance creates an auteur feel.
- Sound: B/C each endpoint plays a light hit sound, A is silent (sound-design §4.5).

## Reference Implementation
reference-implementations/effects/flare-flying-line/
(FlylineArc.tsx / GlowOrbAmbient.tsx / OrbFlylineRelay.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
