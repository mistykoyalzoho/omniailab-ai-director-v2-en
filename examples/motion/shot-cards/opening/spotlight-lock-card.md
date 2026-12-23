---
name: omniailab-motion-spotlight-hero-card
description: Spotlight sweeps across the page to lock onto a card, pushes in at a 45-degree angle, then the card pops up and floats, light beams trace the outline twice, and it settles back into its original position
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Spotlight Lock Card

Applicable: "Single protagonist" style product openings; establishing a single core object (card/item/module) as the lead of the entire piece
Duration: Approx. 4.6s (82–220f)
Energy: Medium (the highest texture fidelity in a single shot, slow and steady rhythm)

## Intent
The opening tells only one story: this single card is the atomic unit of the product. The spotlight guides the audience's gaze, the pop-up and suspension give it volume and weight, the outline light beam serves as a metaphor for "scanning/inspection," and finally, it settles back into place to signify that it belongs to this page.

## Core Motion Design
- The wandering spotlight passes through several intermediate stations before locking onto the center of the card, light pool contracts + pulsation at the moment of locking, external vignette darkens
- Camera pushes in from a full-page head-on view to an oblique close-up (left camera position dominant), focus slightly offset so the card lands on the right side of the frame
- Card rise (with overshoot) -> hover sin bob -> reseat (slight landing compression)
- SVG rounded-rect outline light beam runs two laps: first lap fast and bright, second lap slow and dim
- After the card takes off, a page background color patch + accent color (amber for the template piece) breathing stroke are laid out in place, brightening and disappearing the instant it lands
- Optional addition of 3D floating annotation (hover-3d-annotation technique): during the hover period, large serif two-line annotations emerge on the left side of the card (font size 37, width 230px), translateZ 92 + sin 3px bob (period 44f, close to the card's 40f but out of sync—"empathy" rather than mirroring), a 12f long marker highlighter oklch(88% 0.095 85) grows behind the keywords, casting an elliptical soft shadow onto the page; annotations must live in the same 3D space and the same camera perspective (C3)—redesigned after the first version of flat stacked text was rejected (flat stacked text destroys 3D spatial unity); entry occurs earlier than the card reseat

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Card Selection | cards[3], center x is exactly 960 (page center) | The protagonist card should be selected based on "composition centered after push-in", not picked at random |
| Camera | Static full-page zoom 0.78 (82–114f) -> 16f push-in zoom 2.6; rotY 34° dominant + rotX only 8°, persp 1200; focus taken 30px to the left of the card center; after reseat touches down, cx/cy/zoom/rot are completely locked for >=15f | Lateral horizontal camera position has better readability than top-down ("shooting from the left rather than from below", Q6); tail drift like zoom 2.6->2.58 is disabled at the end, breathing must be truly static (R1) |
| Spotlight | 4 intermediate stations (86–130f), light pool radius 620->420->360 contracting, lock +6% pulse; vignette 0.16->0.42 | Intermediate stations make "random illumination" credible; moving straight to the target reads as programmatic |
| Action Arc | rise 10f (bezier(0.2,1.25,0.3,1) overshoot) -> hover 54f (sin bob amplitude 4px period 40f, z=110px·lift) -> reseat 18f, landing press 0.997 | Lock -> landing ≈98f ≈3.3s—textured shots need to be "slowed down to 3 seconds" (R3), initial versions are almost always too fast |
| Outline Light Beam | lap1 142–156f (strokeWidth 5+2.5 double layer), lap2 162–182f (3.5+1.75, overall opacity 0.62); strokeDasharray "0.14 1" follows dashoffset | Different speeds for two laps read as "continuous scanning", one lap is just a blink; light beams are given to the protagonist only once (Q4) |
| Dual-Layer Shadow | `0 8·lift px ..., 0 46·lift px 90·lift px` grows with height | If the shadow does not grow with height, suspension is unconvincing |

## Sound
Pop-up triggers whoosh-big (pinned at f127 in template piece), beam scan triggers sparkle (f141), reseat triggers transition-snap (f204)—pop-up/lighting effects/landing each have exclusive sounds (S2, S4).

## Known Pitfalls
- Opening with a multi-card group dance fails to sustain the first impression (Q5)—the opening was repeatedly overhauled multiple times before converging on a single card; drafting directly from a single protagonist + complete action arc
- Text on the card blurs under a push-in close-up; the root cause is that texture rasterization resolution is not DoF—see aesthetic guideline Q2 for supporting techniques and elaboration
- Per-card glint flashing was rejected twice ("no need for every card to flash", Q4), lighting effects are strictly reserved for the protagonist

## Reference Implementation
reference-implementations/opening/spotlight-lock-card/SpotlightHeroCard.tsx (originally project/src/demo/live/SceneOpen.tsx segments 82–220)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
