---
name: omniailab-motion-wall-reveal-moves
description: Three styles for full-wall batch entrance — bento grid lighting, grid wave flip, and blueprint wireframe drawing. All feature in-place revelation without displacement, complementing the flying displacement style of card dealing.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Full-Wall Batch Entrance

Applicable to: Overall debuts of feature walls, card walls, or full-page interfaces; paragraphs where content is already in place and needs to "reveal" rather than "flood in".
Duration: Approx. 4.3–5s per style (A 150f / B 130f / C 150f @30fps, including setup hold and static ending).
Energy: Medium

## Intent
The library previously had only one answer for "how a wall of content enters" — Card Dealing Fly-In: high energy, displacement-based, "things flooding in". But not every wall should flood: brand sections need to be solemn, feature walls need to be snappy, and "from design to physical" needs to explain the process. The common trait of these three styles is **non-displacement batch entrance** — elements reveal in place, the layout is established from the first frame, and the audience watches a "wavefront of state change sweep across a wall" rather than "objects flying".
When choosing a style, ask first: Should this wall "flood in" or "light up"? If the former, go to Card Dealing Fly-In; if the latter, use this card.

## Style Selection
| Style | Method | Applicability |
|-------|--------|---------------|
| A bento-light-up (Grid Lighting) | A dark 3x2 bento wall is dimmed on standby; an accent-color light flow outlines each grid sequentially, followed instantly by content brightening and floating up. After full illumination, the camera slowly pushes in and settles. | Solemn content / dark brand sections; steady rhythm for feature overviews. |
| B grid-wave-flip (Wave Flip) | A 3x3 gray-backed card wall rotates 180° in-place along the diagonal wavefront via `rotateX`, flipping to reveal the front content, with the final card overshooting and springing back. | Snappy feature walls; fast-paced sections scanning the entire screen in one second. |
| C wireframe-draw-on (Blueprint Wireframe Formation) | The interface is first drawn in groups using fine SVG blueprint lines, then an accent-colored glowing vertical line sweeps from left to right, turning wireframes into solid, real interfaces as it passes. | "Design to physical / idea to product" narratives; first overall product debut. |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| A Timing | hold 20f → activate sequentially every 12f interval (all six grids fully lit in ~96f) → scale 1→1.04 slow push-in for 25f (bezier 0.33,0,0.2,1) → static ending | A 12f cascade balances "individual grid distinguishability" and "wall sluggishness". For more grids, it can be compressed to 8–10f, but the uniform interval itself is the source of solemnity for this style; do not accelerate like card dealing. |
| A Single Grid | Dark state opacity 0.18 + translateY 20px; SVG rect pathLength=100 + dashoffset stroke 8f (accent color #e8b45e 4px + drop-shadow glow); past the midpoint of the stroke (+6f), content pops up via `back-out(0.3,1.4,0.5,1)` for 8f, brightening and returning to position; +12f after drawing, the light flow anneals to 0.4 for a persistent fine border. | The stroke and content pop-up must be **relayed asynchronously** — starting on the same frame reads as a whole-grid flash. The glow pulse in the middle of lighting uses a `lit·(1−lit)·4` parabola, with peak amplitude slightly varied by grid seed (sine hash, true randomness forbidden). |
| B Wavefront | hold 20f → delay=(row+col)*6f diagonal step, each card rotatesX 0→180° over 14f bezier(0.35,0,0.25,1); last card overshoots to 190° then springs back to 180° over 8f. | `(row+col)` is the soul of the diagonal wave; changing to row or col unilateral scanning immediately turns mediocre. Apply overshoot only to the last card — overshooting every single card reads as a gelatinous wall. |
| B Flip Structure | Shared `perspective 1200px` container (one vanishing point for the entire wall), each double-sided card has `preserve-3d`: gray back facing outward + front pre-rotated `rotateX(180°)`, both sides with `backfaceVisibility hidden`. | Perspective is added to the wall container rather than individual cards, otherwise nine vanishing points would flip independently. At the 90° thinnest point, overlay a 4px white highlight line (does not rotate with the card, sticks to grid position sweeping from top edge to bottom edge as angle changes 45°→135°, `opacity=1−|angle−90|/45`), with shadow lifting and retracting via `sin(angle)`. |
| C Wireframe | hold 20f → grouped staggered drawing taking 30f each: sidebar starts at 20f / top bar starts at 30f / 6 cards start at `40+i*3f` / line chart starts at 52f; SVG `pathLength=1` + `dashoffset 1→0`, stroke `#8f8f8d` 2.5px round. | Grouped staggering is the source of the "hand-drawn" feel; starting all at the same frame reads like a printer. Placeholder lines inside cards are further staggered by +3f, with lengths slightly varied using seed hashing. |
| C Solidification | 88–118f solid layer `clip-path inset(0 right% 0 0)` expands from left to right over 30f, bezier(0.55,0,0.25,1); leading edge followed by a 4px accent vertical line (`#ffc46b` + double-layer glow `boxShadow`), fades in at 86–92f, fades out at 112–120f. | The vertical line position and clip leading edge must be driven by the exact same `scan` value, as async reads as a giveaway. Leave ~6f of breathing room between the wireframe section and scanning section (82→88f); scanning immediately after wireframes finish draws looks rushed. |
| Static Ending | True stillness for ≥15f after all three style actions have settled (starts after slow push-in for A, after tail spring-back for B, and after scan line fade-out for C). | R1 Breathing Rule: All properties are locked during the static period, including residual glow/shadow/highlight. |

## Known Pitfalls
- **Demos are tuned and passed on grayscale/placeholder assets — parameters are tuning starting points, not production finals. Initial production runs must be verified with real assets.**
- Accent-color strokes/scan lines in A/C fall under the category of "high-quality single-point lighting effects" (compliant within Q4's three constraints), but a single film wall light-up should occur ≤1 time (P4 technique deduplication). If A and C are both used in the same film, it counts as two full-wall lighting effects; choose one.
- The front side of style B after flipping must connect to real screenshots: reserve high-definition textures on the backface side (Q2). During the flip, the front side is viewed at an oblique angle; process low-magnification screenshots using the high-resolution rasterization technique of aesthetic guideline Q2 before applying.
- Style C wireframe geometry must align pixel-by-pixel with the solid layer layout (manually arranged in demo as FakeDashboard A); changing assets requires re-aligning wireframes — misalignment causes elements to jump the instant the scan line passes, instantly exposing the trick.
- All three styles are "in-place revelations"; do not mix in displacement entrances (such as adding `translateY` fly-in during style B's flip) — for displacement needs, go to Card Dealing Fly-In, as hybridizing makes it look awkward on both ends.
- Style A dark state opacity 0.18 relies on a dark background (`#2a2a28`) to work; pressing it down on a bright background reads as a fading malfunction.

## Reference Implementation
reference-implementations/ui-entrance/full-wall-batch-entrance/
(BentoLightUp.tsx / GridWaveFlip.tsx / WireframeDrawOn.tsx)

Implementation Status: All three styles have reference implementations and Gallery dynamic sample reels.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
