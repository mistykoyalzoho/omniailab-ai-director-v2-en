---
name: omniailab-motion-draw-svg-trace
description: Stroke-growth circle callout — An ink line with a nib runs along an element's contour to "draw" it; the moment of closure flashes black to hand off, and content fades in; the same pattern can underline titles
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Stroke-Growth Circle Callout

Applicability: Spotlight entrance for a single card/chart/title; element-level technique (distinguished from the wall-wide batch entrance Style C which is page-level blueprint wireframe tracing)
Duration: Stroke 40f + Black flash handoff 16f + Hold ≥35f, approx. 3–4s
Energy: Medium

## Intent
"Drawing it" is the most intuitive entrance metaphor in the paper-and-ink aesthetic: elements neither fly in nor fade in, but are drawn on the spot by an invisible pen. While the wall-wide batch entrance Style C in our library already features a full-page blueprint version (fullscreen wireframes drawn segment by segment + regional lighting), this card is its **element-level closeup version**—a single line, a single subject, a single closure, with a visible pen nib and readable direction, suited for the spotlight moment of "talking about this next." The secondary usage is title underline growth: the same pattern in an 18-framer short version adds a hand-drawn stroke of emphasis to key terms, sharing the exact same aesthetic token family as markers.

## Core Motion Principles
- **Perimeter-free measurement**: SVG `rect`/`path` set to `pathLength={1}`, `strokeDasharray="1"`, `dashoffset` 1→0 (40f `Easing.inOut(cubic)`) — no need for `getTotalLength`
- **Pen nib**: Layer another short dash (dasharray "0.045 0.955") that is thicker (4→7px) along the same path, with `dashoffset` = pen nib phase − $p$, naturally running at the front; without a nib, it's just "the border growing longer," but with a nib, it feels like "someone is drawing it"
- Closure flash: Frames 48–50, stroke punches to pure black + 4→8px thickening; frames 50–56, `out quad` falloff — darkening and thickening on a white background without requiring a glow (precedent)
- Handoff: Frames 54–64, stroke layer fades out, element's own border fades in, concurrent content fades in over 8f — closure means "drawing is complete," and content follows by "getting colored in"

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Stroke speed | Full circle in 40f (`inOut cubic` with breathing at start and end) | <28f fails to read as "drawing", >60f reads as loading |
| Pen nib | 7px, dash length 0.045 | If pen nib ≤ main line thickness, it disappears into the main line |
| Closure flash | 2f punch black + thicken, 6f falloff | Without this beat, the "drawing completion" lacks a period |
| Underline version | 18f `out cubic` one-way growth, persistent after drawing | Used for single key terms; ≥2 per screen reads as decorative lines |
| Resolution | Handoff complete, true static ≥35f | R1 |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets — parameters are tuning starting points, not final production baselines; first-time production deployment must re-verify with real assets
- Mutually exclusive with the wall-wide batch entrance Style C (full-page blueprint wireframe tracing): choose one or the other per piece; using both reads as repetitive curtain calls
- The stroke path must match the element's actual contour (consistent corner radius `rx`) — if the drawn line has a 14px radius and the element has an 8px radius, a shape mismatch will break the illusion at the handoff moment
- Do not let content fade in before closure on real assets: if the content appears before the line finishes drawing, the causality of "drawing" is broken
- Draw one subject per spotlight; having multiple elements on screen race to draw a circle around themselves reads as a loading animation

## Reference Implementation
reference-implementations/ui-entrance/stroke-grow-circle-callout/
(DrawSvgTrace.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
