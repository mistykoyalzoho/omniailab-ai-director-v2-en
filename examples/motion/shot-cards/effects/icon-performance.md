---
name: omniailab-motion-icon-performance-moves
description: Icon Performance two-style set - pop-burst-confirm (check anticipation spring-pop + particle burst + expansion ring) and attention-bounce (consecutive escalating icon hops + landing squash + camera attracted)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Icon Performance

Applicable: Half-screen level icon close-up segments; A a punctuation mark for "completion/success", B introduction of a new feature
Duration: A 3–4s / B 4–5s
Energy: A Climax embellishment / B Anticipatory setup

## Intent
The first batch of icon animation categories in the library: icons are performers shot head-on with the camera, not micro-interactions in the corner of the UI. A is a three-stage burst at the moment of confirmation—the large checkmark first scales down to 0.6x for 3 frames of anticipation, pops to 1.35x overshooting and settling back, while on the exact same frame, 10 short line particles shoot out from the center + a stroke ring expands from the edge to 2.5x diameter and fades out. "Deployment successful" is not drawn, it is exploded; B is macOS Dock vocabulary—the app icon hops in place 4 times, each time higher than the last (0.5 to 1.2 times the icon height), with each landing resulting in a squash (width 1.2x, height 0.8x) + dust particle splashes. On the highest hop, the camera pushes in slightly by 8% towards it (being attracted), and upon settling, it pops open the feature panel—cutting "user attention" into the narrative.

## Style Selection
| Style | Method | Applicability |
|-------|--------|---------------|
| A pop-burst-confirm | scale anticipation-overshoot-settle spring + N radial line translates + ring scale/opacity, ~20f total, followed by panel pop-up | Task complete/deployment successful/checkmark moment, beat-synced sound effects |
| B attention-bounce | translateY bounce easing escalation + landing frame scaleX/Y squeeze + dust particles, peak frame camera scale 1.08 push-in, settling triggers panel card pop-up | New feature introduction: "Look at me" -> camera looks at it -> it opens the panel |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Icon size | 400–500px height (half-screen close-up) | Small icons in the corner performing go unnoticed—performers must occupy center stage |
| A anticipation | Scale 0.6x hold 3f | Anticipation: a pop without anticipation lacks a sense of "explosion" |
| A particles/ring | 10 short lines fly 40–60px + ring expands 2.5x | The three-piece set firing on the same frame is the condition for a "burst flower" to work |
| B escalating bounce | 4 hops 0.5–1.2x icon height | Equal-height consecutive hops read as loading; escalation is "shouting louder and louder" |
| B landing squash | Width 1.2x, height 0.8x (1–2f) | Absence of squash = no weight |
| B camera push-in | Peak frame 8% | Camera movement acts out the perspective of the "attracted" audience |

## Known Pitfalls
- The demo was tuned and passed on grayscale/placeholder assets—parameters are tuning starting points, not finalized production specs. Initial production runs must verify against real assets.
- The simultaneous batch item bell-swing-alert was eliminated without comment—hanging point swinging icon performances are of questionable compatibility; prioritizing bounce/explosion types for new icon performances.
- A and celebration particles both belong to explosive embellishments; choose one or the other for the same segment.
- B's first version went out of frame (the highest point of the final hop poked out); calculate bounce height and screen margins in pixels first.
- Audio: A anticipation is silent -> explosion frame "pop" + fine particle rustle; B each landing has a "duk" sound with rising pitch, panel pop-up has a light "ding".

## Reference Implementation
reference-implementations/effects/icon-performance/
(AttentionBounce.tsx / PopBurstConfirm.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
