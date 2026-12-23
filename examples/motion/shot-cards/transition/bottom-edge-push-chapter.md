---
name: omniailab-motion-bottom-push-stack-wipe
description: A bottom-up chapter push: a new full-frame color field enters from below and physically pushes the outgoing scene away. Each chapter has its own saturated color and attached content.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Bottom-up chapter push

Applicable to: Chapter changing skeleton of multi-chapter product films (each chapter has one selling point and one background color); paragraph switching that requires "page turning rhythm" throughout the film
Duration: single push 30f + hold ~ 1s within the chapter; demo triple push 140f (~ 4.7s)
Energy: Medium

## Intent
The geometric erasure transition is a border sweep, and the old and new pages are not moved; page-turn is a cube
Flip. This card is the third physical property:**The new chapter pushes out the old chapter**——Two screens are in rigid contact and at the same speed
Displacement in the same direction, like a vending machine stack. The gate of life is "to go through the whole screen with the background color": background color + window card + decoration
The strips are welded into a single piece and pushed in from the bottom. The audience reads "changed the world" instead of "changed the card".
Heavy ease-out (fast forward and slow stop) gives the push a "clang" feeling of placement; upper edge 40px seam shadow
It is evidence of physical contact between the two screens. After pushing three chapters in a row and the background color saturation is full, changing the chapter itself becomes the whole movie.
The metronome——slack The entire original film relies on this technique to form the skeleton.

## Core animation
- One full screen layer per chapter:`translateY` Pushed from + 1080 to 0, the old chapter is pushed simultaneously
  − 1080 ——The displacement of the two layers is strictly synchronized and slowed, and any speed difference is read as "sliding through the mold"
- Push Easing = Heavy ease-out`cubic-bezier(0.12, 0.9, 0.2, 1)`(fast forward
  slow stop), 30f is completed; y of chapter i = (1 − Push progress by yourself) × H − Push in the next chapter
  Progress × H, one formula can control both in and out
- The upper edge of the new chapter is marked with 40px gradient seam shadow (black 0.30 → transparent, pressed on the old chapter), and settled
  Back to zero - the physical contact feeling of "pushing out" depends entirely on it
- The background color of the three chapters is green # 2bac76 / blue # 36c5f0 / pink # e01e5a (demo takes slack series
  Saturated color); nail a grayscale window card + white translucent decorative strip in the center of each chapter
- Push interval hold ~ 1s (start from demo 18/55/92f); unload the painted layer in time

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Push duration| 30f, heavy ease-out| < 20f is read as flash cut; linear and constant speed is read as rolling shutter door, and there is no sense of "clang"|
| Chapter hold| ~ 37f (around 1.2s)| The chapter is the content performance area, < 25f The audience was pushed away without seeing clearly|
| seam shadow| Upper edge 40px, black 0.30 gradient| After removing it, the two screens slide like overlapping images; > 80px is read as a new chapter with black borders|
| background color| Each chapter has a saturated color, and adjacent chapters have different hues.| If adjacent chapters are of the same color, "change chapter" is read as "fine adjustment"; grayscale chapters can only be used as chapter 0|
| content crucified| Absolute coordinates within the chapter for window cards/decorative strips| If the content is positioned relative to the viewport, it will "float" on the push animation, causing confusion.|
| Number of consecutive pushes| Chapter 2 – 4| 1 times out of rhythm;> 4 times the audience starts to count the background colors, tired|

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- Division of work with geometry erasure transition: the old and new pages of the card do not move, a geometric boundary sweeps the transition
  (Neutral, can be used anywhere); both pages of this card are moving, rigid ejection (has physical properties, comes with its own chapters)
  Rhythm) - use Naka for a single seam, and use Benka for the entire frame.
- The same level selection as the six-type lens: the power of this card is mid-range, the direction is fixed upward,
  Seams that require large energy differences (such as outro) give way to white/black fields.
- The unity of direction is the source of the sense of skeleton: all chapters of the film are pushed from the bottom, and they are switched to left push/top push in the middle.
  The metronome falls apart - don't use it as a skeleton if you want to change directions.
- When the push is in progress, the two chapters are on the same screen, and both are full-screen layers - in-chapter animation (card entry, etc.) avoids the push
  30f window, otherwise both chapters will be moving and the line of sight will not have an anchor point.
- For actual background color, use the saturation level of the brand color palette; when the background color saturation is insufficient, the window card is "nailed to the color background"
  The affiliation cannot be read out, and it will degenerate into "the cards change their backgrounds"

## Reference implementation
reference-implementations/transition/bottom-edge-push-chapter/
 (BottomPushStackWipe.tsx)
Original film source: slack-promo 22 – 27s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
