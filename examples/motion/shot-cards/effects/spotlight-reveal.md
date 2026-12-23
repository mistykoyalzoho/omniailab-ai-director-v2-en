---
name: omniailab-motion-spotlight-sweep-moves
description: Three Styles of Dark-Field Spotlight Development—A Wake-and-Sleep Sweep (illuminate on light arrival, fade on light departure), B Edge-Glow Pan (purple light infiltrating UI edges + spotlight moving right at constant speed), C Corner Constant-Speed Reveal (radial spotlight expanding at constant speed from corner to light up full screen); UI presentation where "light is narrative" in a black field
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Spotlight Development

Applicable to: Introducing UI panels/functional areas one by one in dark-tone brand films; "lighting up" the interface debut at the opening of a black field; light transitions between segments
Duration: 3.5–4.5s per style; A/B can be cascaded into a showcase sequence
Energy: Medium-Low (restrained, mysterious, with the climax concentrated at the moment of "lighting up")

## Intent
In a black field, the audience can only see what the light reveals—spotlight serves simultaneously as illumination, camera movement, and editing:
Wherever the light arrives, that element debuts; when the light leaves, it exits. All three styles share the identity element of "edge-hugging purple glow rays" (light travels along the UI border/logo/top edge; the glow must be bright and soft-edged, representing light "caressing" the interface rather than a stroke animation). The critical core is **constant speed (linear)**: the movement/expansion of the spotlight is strictly linear—easing gives the light an "intention," whereas constant speed reads as the mechanical sweep of a searchlight (Style C precedent: linear with an excessively large final radius = saturation reached in the first quarter, making the visual result appear non-constant).

## Motion Core
**A Wake-and-Sleep Sweep** (glow-wake-sleep-panel): The radial development mask follows the light head moving uniformly from left to right, with everything outside the range completely dark; the three-layer top-edge purple light rays (blur26 wide soft glow + blur9 middle layer + bright core + pink offset layer) move synchronously with the sweep, tracing light via boxShadow when passing the logo, and illuminating a vertical residual light at the right edge; in the tail segment, as the light departs, the panel sinks back into darkness—featuring waking and sleeping.
**B Edge-Glow Pan** (slide-spotlight-pan): The light ray is anchored to the panel edge (first wrapping around the top-left vertical edge, then running horizontally along the top edge after the corner), with purple light blooming and bleeding into the inner top side of the UI (light seeping into the interface from the edge); the spotlight head moves right at a constant speed to reveal while the panel simultaneously slides left at a constant speed = camera pan-right feel.
**C Corner Constant-Speed Reveal** (corner-spotlight-reveal): The radial spotlight radius in the top-left corner expands strictly linearly; areas reached are revealed while unreached areas remain in deep black, eventually lighting up completely (light acts as the transition).

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Spotlight Movement/Expansion | Strictly linear throughout, zero easing | **Constant speed is the core rule**—zero easing throughout; adding ease makes the light read as having subjective intent |
| Style C Final Radius | Exactly covers the full screen at the end of the clip (1300@1080p/100f) | Excessively large final value = premature saturation destroying constant speed: brightness sampling must climb smoothly throughout (measured values 8/46/101/.../238) |
| Edge Light Glow | 3–4 layers (blur26 + blur9 + bright core + pink offset) | Too few layers read as a thin stroke; the glow must be bright and soft enough to truly register as "light" |
| Light Anchoring | Strictly hugs UI edges/top edge/logo | Light floating away from the edge loses the semantic of "caressing the interface" (Style A rework precedent: lost positioning causes the purple light to drift to the bottom edge) |
| Development Mask | Radial gradient with hard edges slightly softened (feather ~15%) | Edges too hard look like a circular mask; edges too soft lose the boundary between "illuminated and unilluminated" |

## Known Pitfalls
- The demo was tuned and validated on grayscale/placeholder assets—parameters are tuning starting points rather than finalized production specs; initial production runs must verify against real assets.
- Division of labor with the Three Styles of Light Effects: That card handles gloss play on elements/text (sheen/glow breathing); this card's light handles **camera movement and editing** (development/exit/transition), with light determining what the audience sees.
- Style redesign precedent: Spotlight sweeps must be accompanied by edge-hugging light rays (v1 featured only a cropped development mask, which received feedback of "tweak it and let's see"—a naked spotlight lacks identity, and the edge-hugging purple light is the signature of this technique).
- The original film (clickup-30) features a momentary rainbow chromatic aberration at the light corner, which the demo lacks; in actual production, a 1–2f chromatic aberration layer can be added at the corner frame to elevate texture quality.

## Reference Implementation
reference-implementations/effects/spotlight-reveal/
(CornerSpotlightReveal.tsx / GlowWakeSleepPanel.tsx / SlideSpotlightPan.tsx)
Original film source: clickup-30.mp4

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, reproduction, or secondary distribution is strictly prohibited.
