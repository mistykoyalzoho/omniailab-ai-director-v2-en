---
name: omniailab-motion-orbit-ring-title-open
description: Eight 16:9 content cards are evenly distributed at 45° intervals on a 700×375 ellipse, revolving at a constant speed (card bodies never tilt, depth provides only ±9% scaling and z-index via sin θ). During the ring expansion, card contents freeze on their first frame, and all eight start playing simultaneously after f24; the centered title blurs out letter by letter and settles downwards, and the moment the keyword is reached, a yellow marker block sweeps horizontally from left to right to fill the space, followed by the mono subtitle fading in. The final section blurs and fades out as a whole line, while the ring continues revolving to hand off to the next shot.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Orbiting Ring Title

One-liner: Eight 16:9 content cards are evenly distributed at 45° intervals on a 700×375 ellipse, revolving at a constant speed (card bodies never tilt, depth provides only ±9% scaling and z-index via sin θ). During the ring expansion, card contents freeze on their first frame, and all eight start playing simultaneously after f24. The centered title blurs out letter by letter and settles downwards. The moment the keyword is reached, a yellow marker block sweeps horizontally from left to right to fill the space, followed by the mono subtitle fading out. The final section blurs and fades out as a whole line, while the ring continues revolving to hand off to the next shot.
Application: Opening first shot = "This product comes with a complete suite." Facade shots for asset libraries/template libraries/feature matrices/case study collections. Perfect when you need a real, moving product screen to anchor a core value proposition instead of arranging screenshots into a static 3x3 grid.
Duration: Approx. 4.3s (130f @ 30fps; the steady state tour between title settlement at f50 and exit at f108 lasts 1.9s).
Energy: Medium (the only continuous motion is the constant-speed revolution; the entire clip features only a single marker block sweep impact).

## Intent
When opening with "We have a complete suite," the most common approach is to arrange screenshots in a grid—but a grid is static, so viewers interpret it as "a bunch of pictures" rather than "a working product suite." This card replaces static display with a **revolving orbital tour**: eight cards revolve evenly along an ellipse where cards are always entering and exiting the frame, naturally implying "there is more," while the title remains firmly pinned in the center unaffected.

The key trade-off is that **the card contents must actually be playing**. If you put static screenshots on the ring, viewers will just recognize a "carousel." Running real motion graphics inside the cards instantly transforms the same ring into "products at work." However, if all eight cards start playing simultaneously, eight separate animations will compete for attention, making nothing readable. Therefore, during the entrance phase, card contents are **frozen on their first frame**, and only start playing uniformly after the ring expands and the title initiates. The viewer's cognitive sequence is thus: first recognize this is a circle of product screens → read the title → then notice that the contents inside the cards are moving.

## Motion Core
- **Orbital Positioning**: `θ = -π/2 + i·2π/8 + t·0.3`, `x = 960 + cos θ·RX·ringScale`, `y = 540 + sin θ·RY·ringScale`. An ellipse with RY/RX ≈ 0.54 reads as an "overhead-view ring"; a perfect circle reads as a spinning turntable.
- **Card Bodies Never Tilt**: Cards change position based on θ, but their own transforms only include scaling with zero rotation. Depth is entirely delegated to `depth = sin θ` (+1 = bottom of screen, foreground; −1 = top, background): `scale = 1 + 0.09·depth`, `zIndex = 10 + round(depth·5)`. Scaling and z-index must be driven by the exact same depth value, otherwise "distant cards overlapping foreground cards" artifacts will occur.
- **Ring Entrance**: f0–21 `ringScale 0.62→1` (outCubic) expands outward from the center; simultaneously, cards fade in individually with the $i$-th card's window being `[0.06+0.05i, 0.42+0.05i]s`, with the final card fully visible by f23. The expansion and fade-in are layered together to read as "the ring growing out" rather than "cards being pasted on one by one."
- **Freeze First Frame Then Play**: Card contents are wrapped in `<Freeze frame={max(0, frame - 24)}>`. Before f24, all eight cards are parked at their respective 0th frame, and enter the normal timeline simultaneously starting at f24. 24f = ring expansion (21f) + a small buffer.
- **Decoupled Internal Card Coordinates**: Card contents are rendered at 960×540, and the outer layer scales down to the card width using `scale((CW·s)/960)` + `transform-origin: top left`. Content components do not need to know they have been scaled down, meaning zero lines of code need to change when swapping them out for real screenshots or other shot card components from the library.
- **Title Blur-Slide (Letter by Letter)**: Each character runs two parallel tracks with different endpoints—the unblurring takes a full 0.9s (`blur (1-p)·fontSize/6`), while the downward settling takes only the first 0.3s (`translateY (1-p)·fontSize·0.22`). Staggered by 1 frame per character (0.0333s) with `cubic-bezier(.22,1,.36,1)` easing. Displacement stops before blur stops, giving characters the tactile feel of "settling into focus."
- **Marker Block Sweep**: `spring(frame-40, damping 14)` drives `scaleX` with `transform-origin: left center`. The color block (`position: absolute; inset: .06em -.08em; zIndex: 0`) is padded beneath the highlighted phrase, and the phrase itself uses `position: relative; zIndex: 1`. Easing is front-loaded so that at f40 (1.33s) the last character's ease value is already ≈0.95, giving the perceptual impression that "the text arrived completely before the sweep," making mathematical convergence by f50 unnecessary.
- **Exit**: f108–118 whole line `opacity 1→0` + `blur 0→6.5px`, with the subtitle sharing the same window and curve. For the subsequent 12 frames, only the ring continues spinning—this blank gap serves as the handoff point, making transitions like crash-zooms or direct cuts to shallow fields seamless without extra padding.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
| :--- | :--- | :--- |
| Ellipse Radius | RX=700 / RY=375 (Card 380×214) | RY/RX≈0.54 is the sweet spot for an "overhead ring"; a ratio approaching 1 reads as a flat circular turntable, while approaching 0.3 causes cards to crowd into horizontal strips at the top and bottom edges. |
| Card Count | 8 (Azimuth interval 45°) | 8 cards at this radius do not occlude each other at any angle; ≥10 cards require proportionally increasing RX/RY, otherwise foreground cards will crowd the edges. |
| Revolution Speed | 0.3 rad/s (revolves ~74° in 4.3s) | **Do not speed it up just because it "looks slow"**: at >0.5 rad/s, cards sweeping across the screen edges produce a strobe-like flicker and overpower the focus. |
| Ring Entrance | f0–21, scale .62→1, outCubic | <15f feels like a pop-up window; >30f means the ring is still growing when the title starts, causing the two actions to step on each other. |
| Individual Card Fade-In | Window `[0.06+0.05i, 0.42+0.05i]`s | A step size of 0.05s is just enough to register as "sequential"; >0.1s causes the last card to arrive later than the title. |
| Play Start Frame | PLAY_START = 24f | Must be ≥ ring expansion end frame; starting earlier causes all eight animations to compete during the entrance period. |
| Depth Scaling | ±9% | >15% makes top cards shrink into icons, causing the ring to read as a "perspective tunnel"; =0 makes the entire ring flat, losing foreground-background relationships. |
| Title | 64px / Font Weight 600 / Letter Spacing −0.05em | The ring is constantly moving, so the title must be heavy enough to anchor it; <48px or font weight 400 will be swallowed by the ring. |
| Character Rhythm | Lead .35s, unblur .9s, settle .3s, stagger 1f | A 1f stagger gives the tactile feel of "overall unblurring"; ≥3f reads like a literal typewriter. |
| Marker Block | Starts at f40, spring damping 14, #facc15 | Damping <10 causes the block edges to bounce; starting the sweep before the final character's ease hits 0.9 makes it feel like "the color block is chasing the text." |
| Subtitle | Mono 28px, letter spacing 0.35em, 1.0–1.5s fade-in | Wide-spaced mono reads like a "product code/designation"; matching the title font will make it read as a secondary title line. |
| Exit | f108–118, blur 0→6.5px | The entire line loses focus uniformly; **character-by-character exits will read as a second entrance**. |

## Known Pitfalls
- **Cards must not tilt with θ**. Adding `rotate(θ)` to cards instantly turns the ring from a "display showcase" into a "roller coaster," and the text inside the cards tilts, completely destroying readability. Cards change position, not angle.
- The first frame of card contents must include a static skeleton (background color/borders/labels/gray-bottom tracks). The frozen period displays frame 0; if a card's animation is "drawing itself from scratch," those initial 24 entrance frames will show eight blank cards. Every placeholder card in the demo is equipped with a gray sparkline / guideline / persistent prompt specifically to ensure the first frame is never empty.
- `zIndex` must strictly follow depth. Without z-sorting alongside scaling, DOM order will cause distant cards to overlap foreground cards, instantly invalidating the 3D stereoscopic depth.
- The layer hierarchy between the marker color block and text is crucial: color block `zIndex: 0` + text `position: relative; zIndex: 1`. Missing `relative` on the text will cause the color block to cover the text (static elements in stacking contexts render after positioned elements).
- Title `white-space: nowrap` is a prerequisite for the marker block—`inset: .06em -.08em` assumes the highlighted phrase is in a single inline box. If line breaks occur, the color block will fracture into two pieces across lines.
- The ring acts as a background layer but is constantly in motion, so **do not stack a second moving element on top of the ring** (such as particles, light sweeps, or breathing gradients). With one continuous motion already present, a second one destroys visual hierarchy.
- Division of labor with `Orbiting Carousel`: that card is true 3D (`rotateY + translateZ` + backface-hidden) where cards rotate to the back of the ring, making it suitable for seamlessly looping pure displays; this card uses 2D elliptical pseudo-depth where cards always face the audience, making it ideal for openings featuring an "anchoring ring + foreground title." Use the former for card flipping, and the latter when the title needs strong visual weight.
- The demo's eight cards are original generic DOM placeholders (grayscale skeletons + an accent color line) containing zero product screenshots. When integrating into production, simply replace the whole block with your own shot card components or real page screenshots—not a single line of ring syntax needs to be changed.

## Reference Implementation
reference-implementations/opening/orbiting-ring-title/
(OrbitRingTitleOpen.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
