---
name: omniailab-motion-line-carry-transition
description: A continuous line-carry transition: scene A's progress bar extends off-screen; the camera tracks it horizontally as it turns into scene B's card border. No cuts.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Line-carry transition

Applicable: Between two graphically related scenes (progress bar → card frame, underline → chart axis); the signature transition position of a movie, Catch Me If You Can The graphic relay of the title
Duration: ~ 5.3s (progress bar is full + horizontal movement 60f + frame + content fade in + stillness 36f)
Energy: Medium

## Intent
The three major families of the transition library (travel/hidden cut/body block) are all answering "how to change the scene"; this card's answer is
**Don't change at all – a thread will lead you through it**. When the progress bar is full, the end extends into a long line and rushes out.
Card edge, the camera moves horizontally along the line 1920px to enter the new world, and the line turns right angles to encircle the B scene while moving.
The frame is closed and the content fades in. The audience's eyes never leave this line from beginning to end. graphics
Continuity itself is transition. The difference from match-cut: that is the shape alignment on both sides of the tangent point——
It's still cutting after all; this is continuous drawing—**Not cut**. The identity of the line must have narrative logic (progress bar
"It's over" so it extends out), the gratuitous lines are just decoration.

## Core animation
- 3840 wide world container translateX as lens, 34 – 94f as shift 1920px,
  Easing.inOut(cubic)
- A handwritten polyline path (progress bar 560 + punch out segment + right angle + 560 × 330 rectangular frame,
  Total length 3980) Full length dasharray/dashoffset evolve, segmented drive drawn length
- **Mingmen: Traverse segment drawn = 1100 + cam, the line grows at the same speed as the lens displacement**--written
  Nailed on the screen x ≈ 1500 to the right, never out of the frame and never behind; once stalled, the audience loses track
  It's like missing the transition
- The pen head r=11 ink dots follow the line. After the frame is closed, 112 – 118f linearly dissipates and is conditionally unloaded.
  (Mask removal case); B content 124f faded in before, 124 – 160f really still 36f

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Line body| 6px ink solid line| If the horizontal movement is too thin, the reading will be lost; the dotted line will be read as unfinished.|
| Traverse shift ratio| 1920px / 60f(32px/f) | The further traverse is longer than the stretching time, don't increase the speed——> 40px/f The pen tip starts to smear and lose.|
| pen tip position| Screen x ≈ 1500 (about 78% to the right)| The center is read as "line chasing the lens"; the painting is drawn when the edge is trembling.|
| corner| Hard turning at right angles, no rounding| The rounded corners and soft corners lose the sense of drafting, and the taste of Saul Bass is gone.|
| box closed| The content of B fades in from the closing frame| The content comes out first before the box is closed, and the suspense of the line is in vain.|
| ending| Fade in complete ≥ 36f really still| The ink dots on the pen tip must be unloaded conditionally, and they will be destroyed if they remain.|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Relationship with Stroke Growth Circle Note: That is the element-level stroke call (the line belongs to the element), which is
  Scene-level line relay (lines belong to the lens) - the same film can coexist, but the semantics of the lines must be consistent:
  Both are ink 6px with a hand-drawn feel, or both are geometric hard lines, mixed and read as two sets of art
- The whole movie ≤ 1 times - this is a signature transition, not a regular transition. The second time magic appears, it will break the story.
- The starting point must be a natural extension of the existing graphic component (the progress bar is full and the underline is drawn),
  Read out of thin air as a screen saver
- Sound: The line grows with a continuous brushing sound, the frame closes with a tap (sound-design § 4.5)

## Reference implementation
reference-implementations/transition/line-relay-transition/
 (LineCarryTransition.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
