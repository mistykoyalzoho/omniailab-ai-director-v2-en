---
name: omniailab-motion-segmented-thumb-hero
description: Segmented control thumb displacement as protagonist closeup—extra-large capsule segmented control spring floats in, stroked arrow cursor slides in from off-screen and presses, white thumb glides to the other segment in 8f ease-out, upon arrival the new icon springs out instantly and the old icon collapses
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Segmented Control Closeup

Applicable to: Declaration shots for "mode switching / binary choice" functions (Ask→Computer, Chat→Agent styles); a closeup directing method where a single UI micro-interaction sustains an entire shot
Duration: ~3.5s (demo 110f: float-in 18f + cursor 24f + click + slide 8f + icon pop-out + hold)
Energy: Medium (micro-interaction closeup, exquisite rather than bombastic)

## Intent
When a product switches to a new mode, the usual directing approach is to swap out the entire interface. This card does the exact opposite: magnify the segmented control to 1080px width for a closeup, where **the 8-frame displacement of the thumb itself becomes the narrative**—"we walked from A to B". Without any page context, the control becomes the stage. The causal chain is complete: cursor slides in (someone has arrived) → press + ripple (a decision was made) → thumb slides (the world responds) → new icon pops out (new identity established). All four beats are indispensable; without the cursor, the UI moves by itself, and without the icon popping out, the switch lacks a reward.

## Core Motion
- Control closeup size 1080×220, spring floats in from 200px below
  (spring damping 14 / stiffness 120), large shadow shrinks as it settles (24→12px)
- Cursor is an extra-large stroked arrow (130px, white fill with ink stroke): 24f Easing.out(cubic)
  slides from off-screen bottom-right onto the target segment; press scale 1→0.86→1 (3f down, 4f back)
- **Thumb strictly 8f** Easing.out(cubic) (demo 52→60f)—restoring the original film's tactile feel;
  these 8 frames are the heartbeat of the entire shot, with surrounding shots serving them
- At the exact moment of arrival, dual actions trigger on the same frame: new icon spring(damping 10, stiffness 220)
  overshoots and pops out; old icon 6f Easing.in collapses while width synchronously zeroes out to let text naturally reflow
- Click ripple: 4px stroked ring 12f expands and fades out from the click point (Easing.out(quad))
  —the ripple confirms the "press" occurred; without a ripple, a click reads as a passing cursor

## Parameter Table
| Parameter | Typical Value | Adjusting Feel |
|-----------|---------------|----------------|
| Control Size | 1080×220, thumb inset 16px | Scaled down to <600px width, it ceases to be a closeup, and the thumb displacement weight is unreadable |
| Thumb Duration | 8f Easing.out(cubic) | >14f reads as a slow-motion demo video; <5f reads as a teleport, the "slide" is lost |
| Cursor Slide-in | 24f from off-screen, ease-out | Linear or <14f reads as the cursor being thrown in; starting point must be off-screen |
| Press | Scale 0.86 + ripple 12f | Sliding the thumb directly without pressing breaks the causal chain, reading as autoplay |
| Icon Pop-out | Spring damping 10 / stiffness 220 | Damping <8 bounces three times and steals the thumb's spotlight; not collapsing the old icon causes text to squeeze out of the control |
| Ending Hold | New state static ≥30f | Cutting away immediately after the switch leaves the "new mode" unseen |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not finalized combat specs; first-time deployment requires verification with real assets
- Division of labor with Input Trigger: `cursor-performance` involves the cursor clicking and zooming in within a full page (with context), while this card detaches the control from the page to shoot a backgroundless closeup—they can coexist in the same film, but don't shoot both the page version and the closeup version for the same click
- Icon collapse uses zeroed-out width instead of just scale—scale alone leaves empty space without text reflow, creating a "ghost gap" inside the control (in the demo, width and scale are driven synchronously)
- Use with caution on controls with more than two segments (3+ segments): thumb sliding across multiple segments in 8f is too fast to read the stop, and lengthening it ruins the tactile feel—this card works best with "binary choices"
- The ripple ring's z-index must sit above the thumb, with its center locked to the click point—following the thumb turns it into a thumb trail, corrupting the semantics
- Replacing assets in production: segment labels/icons can be swapped for real feature names, but "new segment icon with expression" (demo smiling laptop) is half of the reward experience; pure wireframe icons will feel significantly weaker

## Reference Implementation
reference-implementations/interaction/segmented-control-closeup/
(SegmentedThumbHero.tsx)
Original Source: perplexity-promo 2.3–5s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com)—Unauthorized copying, distribution, or secondary distribution is prohibited.
