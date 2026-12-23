---
name: omniailab-motion-title-demote-to-label
description: Two styles for demoting a main title into a section label - Style A: The centered main title fades in, holds for one beat, then continuously scales down by 0.3x and translates to the top-left corner to become a subsection label, with the content area growing beneath it; Style B: Same routine, but upon entrance, a text-selection-state highlight block sweeps in and then retracts.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Title Demoted to Label

Applicable: Section openings (title acts as protagonist first, then yields to content); subsection transitions in tutorial/feature demo videos; Style B adds identity hints for "text/editor" products.
Duration: Style A ~3s (92f) / Style B ~3.5s (104f); demo alternating both styles 196f
Energy: Low-medium (layout-transformation type, atmospheric shot)

## Intent
The conventional fate of a section title is "appear -> disappear -> content enters," where the title and content are unrelated to each other.
This card **demotes the title without retiring it**: A centered large text holds its ground for a beat to declare the theme, then executes a single continuous tween, scaling down to 0.3x and flying to the top-left corner to settle as a column label for this section. It remains on screen, transitioning from the protagonist to a nameplate. The audience gains free spatial memory: the big word just now is the small word in the top-left corner now, and this section is all about it. The content skeleton begins to grow while the demotion is in progress, achieving zero-gap handoff.

## Motion Core
- Demotion is a **single continuous tween**, Easing.inOut(cubic) 20f: scale 1→0.3 + position (960,480)→(150,110) on the same curve - splitting it into two segments (scale first, then fly) reads as two separate actions.
- transform-origin left-center; centering correction amount translate(-50%) synchronizes to zero along with the tween (`translate(${-(1-dem)*50}%, -50%)`) - if not zeroed out, the endpoint will drift by one and a half widths.
- Entrance fade-in: 12f blur 12→0 + fade-in, Easing.out(cubic); after fading in, it must hold its ground for ≥18f before demoting - shrinking without holding makes the beat feel swallowed.
- Skeleton content staggered growth: each block width 0.35→1 + upward shift 28px fade-in, inter-block time stagger 0.16; growth origin starts when demotion reaches 12f (GROW = DEMOTE+12), where the title is still flying while the content is already growing - this overlap is the source of the "zero-gap handoff."
- Style B selection highlight: left edge / width two percentages tween separately - width 0→100% upon sweeping in (covering), left edge 0→100% upon retracting (clearing from the left); demotion starts only after the highlight is fully retracted.
- Alternating transition between the two styles uses a 4f white flash.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|------|--------|----------|
| Demotion Tween | 20f inOut(cubic), scale→0.3 | <14f reads as the title being bounced away; endpoint >0.45 makes the label too large and crushes the content |
| Hold Beat | ≥18f static after fade-in | Skipping this beat means the audience hasn't finished reading the title before it runs away, rendering the demotion pointless |
| Skeleton Stagger | 0.16t between blocks, width 0.35→1 | Growing all at once reads as a page refresh rather than "growth" |
| Growth Origin | +12f after demotion starts | Waiting for the title to fully land before growing leaves an 8f dead air gap |
| Selection Highlight | Sweep in 10f / hold ~8f / retract 8f, 35% transparent blue | Highlight hold <5f reads as a flickering bug; demoting without fully retracting leaves the blue block flying along, looking very messy |
| White Flash Transition | 4f opacity 1→0 | Used only for alternating between the two styles; >6f reads as an overexposure accident |

## Known Pitfalls
- The demo has been tuned and verified on grayscale/placeholder assets - parameters are tuning starting points, not finalized combat specs; initial actual deployments must re-verify with real assets.
- Division of labor (spatial type) from scene-locked shooting methods (now retired) where the "title is nailed into 3D space and deforms with camera perspective." This card is the 2D layout-hierarchy continuous demotion (layout type) - use that card if you want the "title to live inside product space," and use this card if you want the "title to become a column name." Choose one per film.
- No other elements are allowed to move on the demotion path - the title flight is the sole full-screen focus, and the skeleton growing below its landing spot doesn't compete (staggered origins), but popups/cursor-type elements entering on the same frame will definitely compete.
- When multiple sections are used consecutively (one demotion per section), the top-left labels must **wrap to new lines without stacking**: the new label lands while the old label shifts upward to make room; otherwise, from the second section onward, the top-left corner becomes a label graveyard.
- Style B's selection highlight is a product hint that "text can be selected." If non-editor/non-document products use it, it becomes semantic idling; don't add it just for looks.
- Title copy ≤3 words - after demoting to 0.3x, it still needs to serve as a readable label; long sentences just become a gray line when shrunk.

## Reference Implementation
reference-implementations/typography/title-demotes-to-tag/
(TitleDemoteToLabel.tsx)
Original Source: perplexity-promo 16–18.5s; Style B variant originates from framer text-selection-title

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
