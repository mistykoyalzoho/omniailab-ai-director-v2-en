---
name: omniailab-motion-row-embed
description: Content rows descend from the air like cards, flatten via rotateX, and upon embedding, a seam of accent color flashes along the bottom edge.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Content Row Embedding

Applicable: Detail pages or list shots where "structured data grows into the page"; batch entrance of row-level content.
Duration: Approx. 2s (12–68f)
Energy: Medium

## Intent
Rows on a detail page do not merely "appear"—they "grow in." Each row descends from the air and snaps precisely into the page layout. The accent-colored seam flashing at the exact moment of embedding serves as a visual foley sound effect for a "click" latch.

## Motion Core
- Rows fly in sequentially from above on a beat; rotateX flattens out from an elevated angle, and scale slightly overshoots before pressing and rebounding.
- Row positions are initially covered with page background color patches as placeholders; upon landing, the patches disappear to let the background texture show through.
- At the moment of embedding, a 2px accent-colored seam along the bottom edge expands from the center outward to both sides, then fades out.
- The camera simultaneously pans down at a constant speed, with the row shower running parallel to the camera movement.

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Timing/Beat | Row `i` cue = `12 + i * 9`, flight takes 12f, final row lands at 60f, accent seam wraps up at 68f ≤ shot budget of 70f. | Calculate "when the final row lands" first, then determine the cue interval—beat multiplied by row count must match the budget (same core arithmetic as the document self-writing card). |
| Flight Pose | `perspective(900px) translateY(−120 * air) rotateX(16° * air)`, scale 1.06→0.995 then 4f press-bounce back to 1. | Flattening via rotateX is the key reading cue for "embedding"; pure vertical drop reads like a sticker. |
| Flying Element | `backgroundImage` takes a full-page screenshot, `backgroundPosition` applies a negative offset to crop out the row. | Texture cropping avoids redrawing content (Q1)—redrawn rows have visible discrepancies with page font rendering. |
| Empty Slot Patch | Row position is initially covered with a page background color patch, which disappears 2f after landing. | Without the patch, pre-baked rows in the texture will show through beforehand, turning the fly-in into a "ghosting" artifact. |
| Embedding Flash | A 2px accent seam on the bottom edge expands from center to both sides over 5f (`Easing.out cubic`), fades out over 8f, with 6px glow. | The seam appears only on the bottom edge and flashes only once; having all four edges flash reads as a selection box. |
| Camera | `cy` 300→760 constant speed 75f pan down. | Camera movement parallel to the row shower creates a "growing while watching" sensation; if the camera waits for rows to finish landing before moving, the shot will drag. |

## Sound
Paragraph cut-in nailed with `transition-soft` (template clip nailed at f475); row landings do not need individual sound effects—when row counts are high and intervals are even, individual pops turn into a machine-gun effect. Relying on the visual accent seam on screen provides the necessary "visual foley" (S2 negative self-check).

## Known Pitfalls
- The landing destination of the fly-in must be the true layout slot of the page, embedding instantly upon landing (Q9)—it needs to "fly in from the air and embed into the dashboard"; hovering above without landing looks fake.
- Light effects such as the accent seam must be clipped within the rounded corner boundaries of the carrier element (Q4 precedent); light spilling past rounded corners is a classic source of cheap visual quality.

## Reference Implementation
`reference-implementations/ui-entrance/content-row-embedding/RowEmbed.tsx` (originally `project/src/demo/live/SceneDetail.tsx`)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
