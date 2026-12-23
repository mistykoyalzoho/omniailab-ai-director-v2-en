---
name: omniailab-motion-page-turn-transitions
description: Two volumetric page transitions: cube-rotate turns between adjacent faces of a two-page box through 90 °; barn-door-split divides the outgoing page and slides both halves away to reveal the next.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Full-page volumetric transitions

Applicable to: Chapter-level page change: the "page turning" ceremony between two parallel paragraphs; division of labor with the camera handover system - that is "the aerial camera moves over", this is "the page itself is an entity"
Duration: Single type Preface establishment 30f + Transition 20 – 38f + Ending ≥ 40f, about 4.4 – 4.7s
Energy: Medium-High

## Intent
Lens handover, Liu Shi and fly-through-transition/hidden-cut both regard the page as a "scene"
-The camera moves between scenes. This card treats the page as**entity**: It has thickness, weight, and can be turned over
Will crack. The volume metaphor has a stronger sense of ritual and is suitable for large page changes at the chapter level (function A finished → function B)
Rather than a small handover at the lens level. A The cube is "spatially juxtaposed" - the two pages are the two sides of the box,
Implying a sibling relationship; B double doors are "the old giving way" - the old page is torn from the center and slides away, and the new page
Coming up from below implies a relationship of substitution. Select according to semantics: A is used for parallel translation, and B is used for alternating between old and new.

## Choose between two variants
| Variant | Method | Use cases |
|----|------|------|
| A cube-rotate | Two pages are pasted on the adjacent faces of the cube (rotateY 0/90 ° + translateZ W/2), and the scene layer is transferred to - 90 °; the old side is turned out to darken, and the new side is turned in to lighten. When 45 °, there is a dark edge on both sides.| Parallel chapters are turned; switching between the two functional areas of the product|
| B barn-door-split | The two 960px overflow containers on the old page are aligned and joined together, and Easing.in(cubic) slides outwards out of the frame at the same time; the inner edge of the crack has bright lines + projection, and the bottom layer of the new page scale 1.06 → 1 welcomes| Alternation between old and new: before and after revision, plan A → plan B|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A structure life gate| scene layer`translateZ(−W/2) rotateY(θ)` Pull the front back z=0| Without this layer, the hold segment page size is wrong (pushed away by perspective)|
| A speed| θ 0 →− 90 ° / 38f inOut cubic; middle stack blur 1.5px settling pick| <28f cannot be read as a sense of volume;> 50f is read as moving slowly|
| A brightness switching| Old surface 1 → 0.55, new surface 0.55 → 1 + seam vertical gradient shadow sin(pπ)| Without light and dark, the two sides are read as the same picture.|
| B trailer| The 2px thin line before cracking appears twice (18 – 22/25 – 29f)| It cracked directly and the audience did not see where the cracking point was.|
| B slide out| Each translateX ∓ 980px / 20f Easing.in(cubic) acceleration| ease-out sliding out means "being pushed away", ease-in means "giving way"|
| B tear edge| Inner edge 3px G.ink bright line + 8px projection| Borderless halves read as normal left and right wipe|
| ending| The new page is settled and really still ≥ 40f| R1 |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- The one-seam-one-form rule is the same as the camera transition; the volume transition is heavier than the lens transition.
  **Full movie ≤ 2 times**, two consecutive seams are read as PPT using body blocks. Turn the page.
- A official`@remotion/transitions` cube() is a paid piece - this card is CSS self-implemented,
  backlog already has the option of "evaluating official transition primitives". You can compare it if you introduce official files.
- B formula must have two halves**Seamless counterpointing**(Right half inner layer translateX(−960px))——
  If the seams are visible when still, wear them; for real screenshots, please note that odd widths are rounded up.
- Both pages before and after the transition must have ≥ 30f static establishment/outro - both ends are moving, and the sense of volume is
  motion drowned

## Reference implementation
reference-implementations/transition/full-page-block-flip/
 (BarnDoorSplit.tsx / CubeRotate.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
