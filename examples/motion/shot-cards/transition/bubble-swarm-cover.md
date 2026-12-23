---
name: omniailab-motion-bubble-swarm-takeover
description: A pearlescent bubble swarm enters from off-screen, grows to obscure the frame, and washes the page toward white. Hide the scene cut at peak coverage, then disperse the bubbles; an i18n text-pill variant can be mixed in.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Bubble-swarm takeover

Applicable: Chapter-level scene change and there are "physical decorations" in the brand world that can be used as curtains (bubbles/petals/icons can all be reskinned); transitions are the paragraphs where the brand is exposed
Duration: ~ 4.3s (130f: drift in ~ 67f + peak hidden cut + spread ~ 43f)
Energy: Medium to high (continuous group surge, no instant impact)

## Intent
The foreground occlusion method of the hidden tangent transition is "1 – 3 frames when one thing sweeps over",
The geometric erasure transition is a geometric boundary sweep - it's all "border" thinking. This card is the "curtain"
Thinking: give one**group**The brand entity took 2 seconds to float into the foreground and covered the screen, hiding the peak and cutting it hard.
Then spread out to reveal a new scene. What's more advanced than geometric erasure is that the curtain itself is a brand asset.
The longer the transition time, the more fully the brand will be exposed, but it will not be too slow. There are two gates of life:**The peak value must be fully covered**
(6 giant bubbles are placed at the bottom according to the grid pins, and the random group maintains the air);**White washed laminated on page
between bubbles**——The page is washed out of details first, and then the bubbles can catch all the eyes, and then switch to white gauze
Completed later, the audience has no way to compare the before and after frames.

## Core animation
- Bubble = CSS radial gradient circle (highlight bias 34%/28%, four groups of pink/purple/blue/cyan phase differences)
  + inset white halo + outer glow; three layers of depth of field: far blur7 / middle layer solid / close shot blur9 out of focus
- 34 regular bubbles seed random (mulberry32): entry time 8 – 50f, four sides off-screen
  The starting point and landing point are spread all over the screen; sine wobble (amplitude 10 – 32px) makes the group "alive"
- 6 giant bubble (r 430–570)according to 2×3 grid drop point,22–36f Admission - Peak Full
  Coverage depends on them, not luck
- Peak frame 75 hard cut scene ( frame < PEAK ? A : B ); whitewash layer opacity
  0 → 0.92 ( 42 – 68f ) → 0 ( 82 – 104f ), white overlay sandwiched between the page and the bubble
- Spread out = extrapolate 1700px in the radial direction with the center of the screen as the polar center, ease-in accelerates away from the field +
  Zoom out 35% + fade out at the end; enter ease-out, leave ease-in, the breathing direction is opposite
- i18n capsule variant: The text capsule hangs on the designated bubble and floats with the host (+ micro-rotation), performing "multi-language"
  Enable when waiting for abstract ability; capsules ≤ 3 pieces, more variable word clouds (that is another method)

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| peak frame| 75/130 | Hidden tangent point; drifting in before the peak value ≥ 60f will have a sense of "rising tide", < 40f is pronounced as "pumping in the face"|
| Number of bubbles| 34 Random + 6 Grid Jumbo| The giant one is to cover the screen to ensure the bottom, if you delete it, it will miss the seam; random < 20 cluster sense scattered|
| whitewash| 0 → 0.92 → 0, the peak range lasts 0.92| < 0.8 The contrast between the old and new scenes is overwhelming; 1.0 turns pure white and flashes, and the bubbles are swallowed|
| depth of field| blur 7 / 0.5 / 9 three layers| The full solid is read as sticker rain; if the close-up is true, there will be no depth of "going through the bubbles"|
| spread| Radial 1700px ease-in + scale × 0.65 + tail fade out| Returning to the original path is read as reverse play; only fading out without extrapolation is read as bubble "popped"|
| wobble | sin(f×0.09) × 10–32px | Remove the group image map translation; > 50px is read as turbulence|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Division of work with Hidden Cut Point Transition: That card is the "invisible scissors" (occlusion object) of the 1 – 3 frame
  It is an existing element in the composition, fast in and out), this card is 2 second-level "curtain ceremony" (the obstruction is external
  (Group, slowly growing and slowly dispersing) - use that card for seam budget, and use this card for chapter changes.
- Same layer selection as geometric-wipe-transition/shot-handoff: geometric erasure/bleeding is neutral
  Transition, this card has its own brand temperament - when the brand does not have the assets of "physical decorations", don't force it to be a neutral paragraph.
  back to geometry
- The highlight offset (34%/28%) of the pearlescent gradient, which is the source of the "3D ball" illusion, is changed to a centered radial gradient
  Instantly turn into a flat dot
- There must not be any air bubbles opacity < 1 within ± 2f before and after the peak frame - check
  Method: Single frame export peak frame to see if there are old scene pixels
- When actually changing the skin (petal/logo/ expression), maintain the two iron rules of three layers of depth of field + grid guarantee.
  The shape is replaceable, but the structure is not.

## Reference implementation
reference-implementations/transition/bubble-swarm-cover/
 (BubbleSwarmTakeover.tsx)
Original film source: loom-ai 9 – 12s (i18n capsule variant merged into 30 – 34.5s)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
