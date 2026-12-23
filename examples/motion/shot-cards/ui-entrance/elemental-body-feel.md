---
name: omniailab-motion-element-body-moves
description: Two styles of elemental body-feel: axial-stretch (taffy stringing) and contact-shadow-lift (contact shadow ungrounding/lifting)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Elemental Body-Feel

Applicable to: Complementing "position is changing" with "body is changing"—high-speed fly-in gives speed a physical body (A), card roll-call gives hovering evidence (B). A pairs with horizontal rush-in, B pairs with 2.5D camera motion and sequential card roll-call.
Duration: A ~4.7s / B ~5.3s
Energy: A medium-high / B low-medium

## Intent
All motion cards in the library traditionally handle "position is changing"—flying in, sliding, bouncing—while the element itself remains a rigid body throughout.
These two styles handle **body is changing**: A gives speed a visible physical body—the faster it flies, the more it stretches along the motion axis, like a piece of taffy, flattening and bouncing back to shape upon landing, which is the UI translation of squash & stretch; B gives levitation credible evidence—when the card lifts, the shadow directly beneath it simultaneously enlarges and fades, making the paper lift off the desk, serving as the physical lines that the staging rule pads for 2.5D camera motion. Difference from Afterimage-Clones: those are countable afterimages (discrete ghosts), whereas A is continuous stretching (taffy threads that don't break); difference from CameraMotionBlur: shutter blur belongs to the camera, while stretching belongs to the body; do not stack both on the same element.

## Style Selection
| Style | Approach | Applicable To |
|-------|----------|---------------|
| A axial-stretch | Velocity differential drives axial scale: v = \|p(f) − p(f-1)\|, v < 2px/f no stretch, ≥ 140px/f full stretch (scaleX 2.2 / scaleY 0.72); landing 8f squash and bounce | High-speed fly-in / horizontal rush-in; staggered multi-card filling gaps |
| B contact-shadow-lift | Lift 10f out-cubic: card translateY(−28px) + scale(1.08), independent ellipse shadow scale 1 → 1.72 / opacity 0.55 → 0.18 inverse sync on progress; land 8f in-cubic + 2f micro-press card shell | Sequential roll-call emphasis; ungrounding buildup for 2.5D segments |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| A Stretch Mapping | v ∈ [2, 140] px/f → stretch 0 → full (scaleX 2.2 / scaleY 0.72) | Peak < 1.6 imperceptible; > 2.6 reads as glitchy stringing |
| A Origin / Order | transformOrigin set to trailing edge of motion (flying right 100% 50%); translate then scale | Origin centered reads as scaling, not stretching; wrong order magnifies displacement along with scale |
| A Landing Bounce | 8f out-cubic: scaleX overshoot 0.85, scaleY 1.1 then back to 1 | Stretching without bounce feels like brakes failing |
| A Staggering | Three-card takeoff interval 12f, flight 36f | Simultaneous takeoff in the same frame obscures individual stringing |
| B Lift Amplitude | −28px + scale 1.08 | Precedent locked: < 12px disabled (see known pitfalls) |
| B Shadow | Independent radial-gradient ellipse div; card body boxShadow: none | box-shadow follows the card, failing to convey "the shadow stays on the desk" |
| B Landing | scale 0.99 shell lock 2f then 5f bounce back to 1 | Lack of micro-press reads as floating, lacking weight |
| Wrap-up | A last card bounce + 62f / B all landed + 35f true rest | Final frame must match the rest state pixel by pixel |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not finalized combat specs; first-time combat implementation must re-verify with real assets.
- B minor enhancement precedent: original draft 8px lift was imperceptible, bumped to 28px to pass—combat forbids reverting below 12px; better unused than weak.
- A velocity must be calculated via actual position differentials, do not approximate with easing progress—differentials ensure "below threshold, no stretch", automatically correcting at launch and impending landing.
- A vertical motion axis must switch: vertical flight stretches scaleY and compresses scaleX, origin set to top/bottom edge; blindly copying horizontal parameters will stretch the wrong axis (the original draft got the axis reversed).
- B lift only one card at a time—two cards leaving the desk simultaneously leaves the audience unable to tell who is being called (P4).
- Sound: A landing thud, B lift gentle suction / land soft placement (sound-design §4.5).

## Reference Implementation
reference-implementations/ui-entrance/elemental-body-feel/
(AxialStretch.tsx / ContactShadowLift.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
