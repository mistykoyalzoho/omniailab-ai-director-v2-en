---
name: omniailab-motion-transition-travel
description: Two fly-through transitions: a shared element returns in the next scene, or the camera passes through a typographic accent. Enter a real element in the frame to bridge the scenes.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Fly-through transitions

Applicable: The joints between the outgoing and incoming shots that have an "element/container" level spatial relationship (technique card, complementary to the six styles of shot transitions)
Duration: n/a (technique card; various action segments 25 – 60f, before and after hold are included separately, the number of frames is calculated from the budget of adjacent shots)
Energy: n/a (skill card, does not occupy energy slot)

## Intent
The sixth style of shot transitions is the "handover" type - the front lens ends, the rear lens enters, and the seams rely on white flash/dark background/
Focus/black point/blurred frame/window covers the moment of page change. The two types of this card are "travel" types - the background is in the foreground.
It exists with real elements (grid slots/glyph holes), and the lens moves in a continuous space,
The audience follows the same object from beginning to end, and there is no moment of handover. Selection caliber: the background can be "pre-set" in the foreground
"Present" → time travel; the two scenes only have a sequential relationship and no spatial nesting → handover. The two styles are divided according to their semantics——
A is "Put this card back" (Details → Overview, the reverse of the F-style window); C is "The title is the door"
(Chapter flashcards and transitions in one).

## Comparison of two variants

| Variant | Method | Applicable transitions |
|----|------|----------|
| A Shared element return shared-element-morph| The full-screen close-up card shrinks + moves + grows rounded corners, and flies into the slot of the dashboard grid. 3% overshoots and sits down.| Details → Overview's "return" semantics; used in pairs with F-style window openings (window entry/return)|
| C word cavity crossing letterform-zoom| The giant title character (SVG mask Dig Hole) reveals a new page, and the hole is pushed forward exponentially. When the hole is full, it takes over instantly and the remaining strokes are thrown out of the frame.| Chapter title→Text; a high-energy alternative to the D-style black field character card|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A morph main curve| 25f bezier(0.4,0,0.2,1) rushes to 1.03 overshoot + 10f Easing.out(cubic) bounces back 1; position/size/rounded corners share the same progress p| Curves with three properties that go their own way are immediately read as "deformed" instead of "same object"; overshoot > 5% is read as jelly|
| A The same object feeling| The content is rendered according to the slot size and scaled proportionally with the container (scale 3.66 → 1, origin upper left); the projection converges with p from 0/36/110/0.32 to 0/2/8/0.06| Content rearrangement = changing the card, the sense of time travel will be broken; if the projection is not converged, the card will always be suspended in the air and cannot be seated.|
| A Seating Ceremony| Background dashboard 0.9 Transparency on standby, the moment you sit down 5f mentioned 1| If the background is fully bright throughout, there will be no "home" shot; brighten the window and straddle the seated frame before and after|
| C is the main recommendation for cavity penetration| Cover SVG mask (white background + black character 900 character weight) to dig holes, transform-origin aligns with the center of the cavity (demo: "DASH" A cavity ≈ 773, 508); scale=28 ^ t, t 60f bezier(0.6,0,0.85,0.5) Slow start and steep end| ZOOM_MAX is matched according to "The hole fills the screen", the smaller the character tone, the larger the multiple; the slow start section allows the audience to clearly see "there is something in the hole"|
| C withdrawal and response| scale ∈[ 15 , 24 ] cover opacity 1 → 0 (the remaining strokes are removed while flashing); the expected blur amount 0 → 16px is divided by scale and written into blur compensation; the B layer micro inside the hole dolly 1 → 1.1, after takeover 25f falls back to 1| If blur is not followed by scale, it will be enlarged into a wall by transform; if B is not followed by dolly, the hole will be a dead picture, and the perception of "penetrating into the live page" will be broken.|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  The first production must be back-tested with real materials; texture-level defects cannot be detected in grayscale (round A case), real materials
  First out still frame self-test
- C type cavity center coordinates are font measurement estimates (word width em value hand-pushed), change font/word/renderer kerning
  All differences will be distorted - look at the advancement direction of the first frame after rendering. If the hole is not centered, fine-tune origin. Don't believe the calculated number.
- A The slot coordinates must be accurate to pixels (demo Li Cong fixtures Layout calculation item by item 808,590,
  524x454, r14) - after a few pixels difference, sit down and then align, the audience reads as "fly to the vicinity and then adsorb",
  There is no sense of "returning" to perfection.
- The same joints of the Crossing Two-Style and the Six-Bang Crossing-Style are not superimposed, one seam is one pose; the Crossing-Style already has high energy,
  Then include the white flash/shock screen to read as a gang (the rules are the same as the camera handover)

## Reference implementation
reference-implementations/transition/fly-through-transition/
 (LetterformZoom.tsx / SharedElementMorph.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
