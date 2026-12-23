---
name: omniailab-motion-dataviz-landscape-open
description: Dark-field tributary streamline landscape opening—multiple streams converging into a main trunk, fictitious ID labels floating on lines, camera with heavy depth of field flying through at low speed
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Data Streamline Landscape

Applicable to: Brand-level abstract openings ("data universe" metaphor), transitioning into bright-field product segments or wordmarks; division of labor with Luminous Flying Lines: that card handles line-based narrative between cards within a paragraph, while this card is a full-frame landscape dedicated to the opening
Duration: 5–8s (Opening atmosphere segment, ≤1 time per film)
Energy: Low start with a slow rise (starting position, leaving room for subsequent climbs)

## Intent
A brand-level opening category proven in the Linear Releases launch film: capturing the data world behind the product as a **dark-field landscape**—tributary streamlines converging from the deep field into a single main trunk (a metaphor of "countless workflows converging into one product"), with realism derived from three elements: ① Fictitious issue/task ID labels floating on the lines (audiences recognize "this is the kind of thing I see every day"); ② Heavy depth of field—large out-of-focus foreground flowing past, mid-ground labels clearly readable, background gradually fading, with three layers of depth turning a flat SVG into a spatial reading; ③ Low-speed, steady camera fly-through—this is an atmosphere segment, not a flex segment, leaving the sense of speed to subsequent shots.
Manual UI Compliance Basis: Non-replicated scene (this visual does not exist on the page), following Core Principle 1 revision for quality + expressive clarity thresholds.

## Action Stages
| Stage | Frame Range (@30fps Reference) | Content |
|------|------|------|
| 1 Growth | f0–45 | Streamlines draw-on grow from the distant end to the convergence point (out-cubic), main trunk leads, tributaries follow with staggered timing |
| 2 Fly-through | f30–150 | Camera pushes forward at low speed along the main trunk direction (overlapping with the growth period), labels emerge non-uniformly and staggered |
| 3 Hand-off | Last 30–45f | Leave bright areas in the convergence point direction to guide the eye, transition into Shot Hand-off hidden cut / Type B dark-field pierce, or decelerate to a complete stop for the wordmark |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Streamline Scale | 8–14 tributaries converging into 1 main trunk; layered Near 2–3 / Mid 5–8 / Far 4–6 | Exceeding ~16 items reads as a screensaver / tech template; the main trunk must be unique (landscape version of the single protagonist principle) |
| Convergence Topology | Tributaries converge into the main trunk tangentially via Bezier curves (tangent continuity), convergence point offset to 1/3 of the screen side | Perpendicular intersection reads as a circuit diagram rather than a river system; centered convergence point makes composition rigid |
| Three-Layer Depth of Field | Foreground blur 10–16px + line width 6–10px + brightness 0.15–0.25; mid-ground sharp 2–3px brightness 0.5–0.8; background 1–1.5px brightness 0.2–0.35 | Without out-of-focus foreground, the three layers collapse into a flat image; over-bright background steals focus from the mid-ground |
| Camera Fly-through | World canvas ≥2× viewport, pan speed 2–5px/f steady + parallax (near 1.4× / mid 1× / far 0.6×), can stack extremely slow zoom 1.0→1.06 | Too fast becomes a chase shot (that's crash-zoom's job); zero parallax immediately exposes the trick as flat scrolling |
| Parallax Visibility | Foreground/background layer lines must form an angle with the motion direction (apparent slope) or feature in-frame visible marker points (endpoints/intersections/node markers passing across the screen) | **Lines parallel to the motion direction slide along themselves when panned, making the parallax mechanism invisible no matter how correct** (L2 evaluation precedent: 0.6×/1×/1.4× all written correctly, but normal playback shows only the mid-ground moving) |
| Sense of Flow | After draw-on completes, lines remain "alive": along-line brightness pulses / dashed-line phase low-speed drift toward the convergence point (speed 1–2px/f, opacity ≤0.3 overlay) | Without flowing elements after the growth period ends, the second half degrades into a "roadmap fly-through" rather than a "data stream" |
| Labels | Mid-ground layer 5–9 items: square pins + monospaced font IDs (e.g., APP-1843), staggered 6–10f interval fade-in + slight drift along lines | IDs must be entirely fictitious (compliance baseline); labels placed on foreground/background layers become unreadable due to defocus/darkness; pin squares must land on lines (pin-line separation reads as floating dust rather than anchor points) |
| Growth Rhythm | Main trunk 30–40f out-cubic leads, tributaries staggered by 3–6f each | Growing all on the same frame reads as a loading animation |
| Wrap-up | Stop adding labels ≥15f before the hand-off frame, camera slope continuous (no emergency braking) | Emergency braking in an atmosphere segment is a noticeable stutter (same source as the glow-orb convergence precedent) |

## Known Pitfalls
- Reference Source: Linear Releases opening (Evolution Wheel #3 breakdown #7), single-instance sample—parameters provide ranges rather than dogma, first actual deployment verified against real assets
- Do not mix with Luminous Flying Lines in adjacent segments: both cards are "dark-field glowing lines," appearing back-to-back reads as the film having only one trick; if both must be used in the same film, separate them with ≥2 bright-field shots
- Dark-field entry/exit cost same as glow card: use Shot Hand-off hidden cut families as cushions when transitioning into bright-field product segments, avoid hard cuts between light and dark
- Pure white, fully bright lines will blur into a spiderweb—brightness separated by layers (see parameter table), mid-ground is the protagonist layer; main trunk/tributaries given 1–2px micro soft glow to press out the "glowing line" vibe, complete lack of glow reads as a wireframe (within Q4 single-point lighting effect permissions)
- Label font size ≥18px equivalent under target frame size, otherwise "readability" degrades into decorative noise (same source as Q6)
- Sound: lay down riser / low-frequency pad noise floor, labels appearing do not trigger spot effects one by one (batch does not sound individually, same source as S2); hand-off frame single whoosh / impact handed over to the next shot

## Reference Implementation
reference-implementations/opening/data-streamline-landscape/
(DatavizLandscapeOpen.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
