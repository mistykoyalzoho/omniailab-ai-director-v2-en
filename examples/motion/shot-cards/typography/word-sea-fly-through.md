---
name: omniailab-motion-flying-words
description: 22 keywords laid out on a flat elliptical cross-section using the golden angle, flying from z = -1750px to 800px past the camera, following a [0,1,0.5,0.2,0] life curve for opacity, running 2 full cycles seamlessly from start to end
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repo: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Sea of Words Crossing

Applicable to: Dynamic backgrounds for keyword clouds / capability lists; "information density" underlays for intro and outro titles; transitions requiring a sense of depth and traversal.
Duration: Approx. 6.0s (180f @ 30fps, 2 complete loops, seamlessly loopable)
Energy: High (full-screen continuous 3D displacement, no static moments on screen)

## Intent
The clunky way to list keywords is to stack a static word cloud on screen. The word tunnel spreads the exact same batch of words **across the timeline**: generating in the distance, growing from small to large, brushing past the camera and disappearing. The audience only ever reads three to five words at a time, but the subjective impression is that there are "lots of words." It is a background layer rather than the hero layer—the camera remains static while the elements move, so placing a title or UI over the foreground will not conflict at all. Simply replace the word list with your project keywords without changing a single line of motion logic.

## Core Motion Dynamics
- Scene `perspective:1100px` + `preserve-3d`, words move linearly along the z-axis from **-1750 → 800px** (`lerp(u, -1750, 800)`)—positive values cross the camera plane, creating the "brushing past" effect.
- Layout uses the golden angle: `a = i·2.39996 + rand(i·7+1)·0.8`, radius `r = 82 + rand·165`, with the y-radius further multiplied by 0.6 to flatten into an ellipse—avoiding the dead center and preventing nearby words from clumping together.
- Life curve `OP=[0,1,0.5,0.2,0]` @ `OT=[0,0.25,0.6,0.85,1]`: **Brightens sharply to full in the first 1/4, drops to semi-transparent in the middle, and trails off to disappear in the final segment**—this is not a simple fade in/out; dimming the middle ensures it does not obscure the foreground.
- Outward dispersion `drift = 0.5 + u·1.35`: clustered in the center in the distance, flung further outward towards the edges as they get closer, layering with the z-axis advance to create a true sense of perspective.
- Near-end blurring: `blur((u-0.86)·26)` when `u > 0.86`—words rushing toward the eyes grow out of control; this blur layer acts as both motion blur and cosmetic cover-up.
- `CYCLES = 2` is an integer number of loops, where t=0 and t=1 are completely identical to allow seamless looping; individual word phases `ph = i/N` are evenly distributed, with fully deterministic spawns; central 220px blue-purple glow `opacity = 0.75 + sin(t·4π)·0.12` breathes twice, anchoring the visual focal point at the "end of the tunnel".

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Word List | 22 words, font size `20 + rand·16`px (20–36), 800 font weight | Word count is bound to phase `i/N`: <12 words looks sparse, >30 words blurs nearby elements together; random font size provides hierarchy, uniform sizing looks like a flat texture |
| Depth Travel | z −1750 → +800px, perspective 1100 | Starting further back (−2500+) makes words too small to recognize; ending short of 0 eliminates the "passing through" feeling, leaving them to stop right in front of your face |
| Dispersion Coefficient | `drift = 0.5 + u·1.35` | Coefficient <1 makes all words spray straight out of the center like an explosion; >2 flies them off-screen too early, turning the tunnel into a fountain |
| Life Curve | `[0,1,0.5,0.2,0]` @ `[0,0.25,0.6,0.85,1]` | The 0.5 in the middle makes room for the foreground; changing it to full brightness throughout steals the spotlight, while zeroing it out too early makes the tunnel feel empty |
| Loop Cycles | `CYCLES = 2` (must be an integer) | Non-integer → t=1 and t=0 do not match, causing a jump at the loop point; more cycles mean words pass the lens faster |
| Near-end Blur | `(u-0.86)·26`px starting at `u>0.86` | Threshold raised to 0.95 makes huge words look harsh and jarring; coefficient >40 turns the final segment into color patches |
| Color Scheme | `hsl(200+rand·130, ...)` blue to purple, glow `rgba(120,150,255,.22)` | Dark background with light glowing text is the signature look; applying this card directly to a white background breaks it entirely—light backgrounds require a complete palette redesign |
| Central Glow | 220px, blur 6, breathes 2 times/clip | Deleting this removes the focal point at the end of the tunnel, making words look like they are flying randomly; breathing frequency must align with CYCLES to avoid out-of-sync pacing |

## Known Pitfalls
- The demo was tuned and validated using grayscale/placeholder assets—parameters are a starting point for tuning, not a final production sign-off. Initial production runs must verify against real assets.
- Word list replacements must **maintain the magnitude of word count and character length** (demo has 22 words, 4–9 letters per word): phases are evenly distributed via `i/N`, so changing the word count scales density overall; Chinese characters are more than twice as wide as English ones, so switching to Chinese keywords requires proportionally reducing font sizes, otherwise they will instantly fill the screen up close.
- `CYCLES` must be an integer, otherwise the start and end will not match—this is the sole precondition for this card's "seamless loop" capability. To adjust lens-passing speed, increment/decrement by integers, do not use decimals.
- Background layer only: suppressing the middle life curve to 0.5 is specifically designed to yield space to the foreground; treating it as the main character (maxing out brightness) makes it read as clutter instead.
- Dark background dedicated: `text-shadow` glow + radial vignette makes up half of the visual effect. Words on a light background will blur into dirty smudges; all 22 word elements hang in the DOM throughout the entire duration (not destroyed and rebuilt), modifying only transform/opacity. Maintain this structure when porting to Remotion, and do not change it to dynamically adding/deleting nodes per frame.

## Reference Implementation
reference-implementations/typography/word-sea-fly-through/
(FlyingWords.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is strictly prohibited.
