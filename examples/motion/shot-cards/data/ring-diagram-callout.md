---
name: omniailab-motion-ring-diagram-annotation-reveal
description: The full-screen subject is constrained by a circular window into a concentric ring diagram, with a segmented outer ring and 12 centripetal arrows establishing the mechanism, after which the entire group shifts left and scales down to make room on the right for four titles and two levels of annotations.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Ring Diagram Annotation

Applicable: Explaining abstract nouns into structural diagrams; "subject -> mechanism -> annotation" shots for systems/devices/processes; widescreen B-roll that requires building an immersive closeup first, then pulling back into a readable explanatory diagram.
Duration: Approx. 6.3s (190f @ 30fps; final composition retains 30f of readable time)
Energy: Medium-high (first half continuously builds geometry, second half shifts to information reading)

## Intent
If a ring diagram simply appears out of nowhere, the audience will only perceive it as a static infographic. This card first makes the subject fill the entire screen, then uses a contracting circular window to compress the "content" into an analyzable object; thin rings, segmented rings, and centripetal arrows successively complete the mechanism, and finally the entire group retreats to the left side, where the right column reveals the name and explanation. The visual order is therefore **first experience the object, then understand the structure, and finally read the definition**, making it suitable for technology, engineering, data, and conceptual science popularization.

## Animation Core
- f0-10: Mid-gray content field full-screen, with a dark subject core retained in the center; this is the continuous source for the subsequent circular window convergence and cannot start with an empty field
- f11-50: The background contracts from a radius much larger than the frame down to 61px via `clip-path: circle()`, with `cubic-bezier(.16,1,.3,1)` handling the rapid convergence and soft settling
- f18-60: 148px thin ring scales down from 3.8x to 1x; f30-50: 204px segmented outer ring fades in and takes shape; f29-187 outer ring continues to rotate at a constant speed of 44.2°, while the inner circle and arrows do not rotate along with it
- f35-50: 12 arrows grow frame by frame from radius 97 to 72, with arrowheads moving along with the ends of the lines, all pointing toward the subject core
- f90-134: Group center x 240 -> 154, while scale 1 -> .84; this is a unified camera/layout action, and the rings, arrows, and subject must share the same transform
- f112 onwards: Four titles are staggered by 3f, each revealing itself from the bottom for 8f; f114-160 wide annotation bars expand from the left; f137-143 secondary descriptions quickly drop in; f160-189 keeps only the slow rotation of the outer ring

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Circular Window Convergence | f11-50, radius 540 -> 61px (480x270 design coordinates) | The ending radius must just enclose the content circle; too large loses "focus", too small cuts off the subject |
| Thin Ring Contraction | f18-60, scale 3.8 -> 1 | Starts and settles later than the circular window, creating two layers of depth; the same frame and speed as the circular window will cause them to stick into a single layer |
| Segmented Ring | f30-50, 204px, 7px dashed border | The number of dashes should be sparse and countable; too dense will be read as a regular dashed stroke |
| Outer Ring Rotation | f29-187, total 44.2° | **Crucial point**: Only the outer ring rotates; if the arrows rotate with it, the "centripetal relationship" turns into a decorative turntable |
| Centripetal Arrows | 12 arrows, f35-50, 97 -> 72px | Line ends and arrowheads must advance together; if the head arrives first and the line grows later, it will break the illusion |
| Layout Yield | f90-134, x -86px, scale 1 -> .84 | Movement and scaling must share a single progress, otherwise the concentric structure will drift |
| Title Staggering | f112 onwards, interval 3f per block, single block 8f | Intervals > 6f will feel like roll-call reading; 0f simultaneous appearance loses the rhythm of "names being pieced together" |
| Final Hold | f160-189 | Slow continuous motion of the outer ring can be retained, but text, subject, and arrows must be completely static |

## Known Pitfalls
- When the circular window radius is larger than the frame, CSS `circle()` still calculates based on the same center; do not use width percentages as an approximation when changing resolutions, otherwise the corners at the beginning will reveal white prematurely
- The segmented outer ring, thin ring, and arrows are three independent geometries; merging them into a single rotating PNG will cause the arrows to rotate as well, destroying the mechanistic semantics
- After the layout shifts left, the right column must be positioned separately and cannot be placed into the same transform container, otherwise the labels will shrink and drift along with it
- The four titles are four independent motion units, which does not mean four Chinese characters must be used; upon landing, they can be replaced with four short phrases, four icons, or four status blocks
- The final segment only allows low-speed continuous motion of the outer ring; title glow, arrow breathing, or multi-point flashing will turn the explanatory shot into a cheap HUD
- The demo is an original grayscale DOM/SVG reconstruction and does not include brand names, device images, or text assets from the research reference

## Reference Implementation
reference-implementations/data/ring-diagram-callout/
(RingDiagramAnnotationReveal.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
