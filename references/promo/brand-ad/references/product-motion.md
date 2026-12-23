---
name: omniailab-promo-brand-ad-product-motion
description: "Product-Hero Ad" — direction guidelines for brand ads and TVCs (official): read only after brand-ad has selected the "Product-Hero Ad" route.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Product-Hero Ad

Read only after `brand-ad` has selected the "Product-Hero Ad" route. This card defines product identity, the intake questions and the execution chain; read the adjacent references for visual techniques and H3 compilation as needed.

## Route Contract

Stay on this route only when all of the following hold:

1. The user has specified a product-led ad or TVC of any target duration; the final duration is whatever the confirmed final cut actually runs.
2. There is a specific product, packaging, SKU, product line or a sufficiently clear original product description.
3. The product is the sole or absolute hero, and the picture is built around appearance, materials, selling points, ingredients, function, packaging and the final end frame.
4. The goal is a finished commercial in which the product is the absolute hero; when story, characters or a serialized campaign is the core, use the main Skill's "Narrative / Serialized TVC" route.

With only weak signals such as "product video, product promo, premium product ad," fill in duration, subject and delivery goal; do not trigger on category words alone.

## Inputs and Asset Roles

First carry over the main Skill's brand facts, `Brand Direction Lock`, selected direction reference set and licensing rules; run media analysis only on user product images, packaging, logos or reference videos not yet analyzed, and do not re-analyze images already selected in Research. When assets conflict, use this priority:

```text
Explicit user instructions > product anchor image > confirmed storyboard > selected direction references > scene aesthetic anchor > pacing reference video > generic style words
```

- **Product anchor image**: locks shape, packaging structure, logo placement, labels, color, materials, proportions and key identifiers.
- **Logo / wordmark**: retained only as an identity anchor already present in the input assets; never handed to the video model to redraw, and never added after generation.
- **Selected direction references**: carry over only lighting, composition, color palette, material and spatial mood.
- **Reference video**: carry over only camera movement, pacing, transitions and motion structure.
- **Text descriptions**: supplement verifiable category, positioning, selling points, visual motifs and sound direction.

Without a product anchor image, flag the risk to consistency and packaging accuracy. When an existing real brand's branding, packaging or logo must be accurate, ask the user for a front-facing product image or standalone identity assets. For a clearly original concept product, once confirmed before the unified generation, you can first generate a product Hero anchor image and use it directly for video, without adding a pause for intermediate anchors by default; confirm separately only when the user explicitly wants to review each image.

## Minimal Intake

When existing information already determines the direction uniquely, do not ask again. When style Research has not run and a choice that would change the final cut is missing, add at most the following two levels of questions in Chinese:

1. **Focus**: premium texture / tech function / ingredients, taste or energy / lifestyle / multiple selling points or a product-line matrix.
2. **Finished form**: premium brand end frame / fast-paced social / new-product launch reveal / material mood / visual explanation of selling points.

Also fill in duration, aspect ratio or platform, core selling points, whether narration is needed, ad copy / CTA and artistic typography packaging. When the user has not specified narration, propose either narration or a pure sound-design approach based on the ad's expression and confirm it with the creative proposal; do not silently default to no narration. When ad copy, narration keywords or artistic typography packaging is needed, read [voice-keyword-typography.md](voice-keyword-typography.md); the LLM generates copy and typography direction from the current creative. Confirmed creative copy goes only into the H3 video-generation Prompt and is rendered by H3 during generation; it does not enter post-production compositing.

When running style Research, before the image search only ask whether reference images should be searched; do not separately ask about "Focus" or "Finished form": let the 3 recommended candidates carry those differences. Product identity mode, narration, CTA and sound suggestions are folded into the pre-generation confirmation.

## Shortest Viable Execution Chain

Choose the shortest path based on dependencies; do not turn anchors or storyboards into a fixed ritual:

### Direct Generation

When the product anchor image is clear, there is only one video, the visual direction, duration and aspect ratio are clear, and no multi-segment assembly is needed: lock product facts and the visual motif, and compile the video Prompt directly after the proposal is confirmed.

### Visual Anchoring

Do static anchoring first when any of the following applies: product identity is unstable; materials/ingredients/internal structure are the core selling point; multiple SKUs must stay consistent as a line; the user needs to confirm the aesthetic first; the first and last frames must be stable.

1. When product identity needs reinforcing, first generate or prepare a product Hero anchor image.
2. When the aesthetic needs reinforcing, prefer using the Research-selected direction reference set directly; only when it cannot handle the required space/first-frame task, read [product-visual-techniques.md](product-visual-techniques.md) and generate a scene aesthetic anchor that contains no product identity. Even if an anchor is generated, H3 still keeps all selected direction images as references afterwards.
3. When multi-shot dependencies are significant, compile the product anchor image, scene anchor and selected techniques into a 3×3 storyboard; each panel carries one function: hook, reveal, selling point, transition, climax or Hero end frame.

### Video Generation

Read [product-h3-compile.md](product-h3-compile.md) and compile the confirmed asset roles, visual motif, ad copy / CTA, typography direction, event pacing, transition mechanics and sound into the video Prompt. Each visual event carries only one primary change; the ending keeps a complete, clear, decelerating and stable product Hero end frame.

### Segmented Generation by Capability

When the target exceeds the current single-generation capability, stay on this route and organize ordered shots per the main Skill's TVC production rules; keep the plan internal for simple ads, and show milestones at nodes that affect downstream work for complex projects:

1. First write one continuous creative spine for the full target duration, then divide it into ordered `sequence` units based on the complete actions, transitions and stable hand-off states in the confirmed storyboard; the number of calls serves final-cut quality and continuity and is not the primary optimization target.
2. The whole chain shares the same product identity lock, `Brand Direction Lock`, aspect ratio, sound direction and final Hero target. The first segment handles the opening; later segments execute only their local beat and do not restate the whole creative.
3. Independent shots end with the subject clear and motion settling, and can run in parallel using the same product anchor image, `Brand Direction Lock` and shared creative spine; continuity-sensitive shots use approved preceding boundary frames or anchors as planned and keep their order.
4. Complete the final cut according to the confirmed shot order, transitions and sound plan. Never trim, interpolate frames, loop or speed-ramp just to hit the target seconds; when drift appears, flag the failing segment and propose a targeted fix, and regenerate only after obtaining new generation authorization. Standalone BGM is decided by user needs and confirmation; keep any needed H3 native narration, ambience and action sound effects.

### Concurrency Boundaries

- Multiple video work items that already have all input refs and do not consume each other's outputs in the same batch are merged into one concurrent batch by default; the execution layer controls the active window according to current capacity limits and keeps H3 at no more than 10 active segments.
- Independent `sequence` units that depend only on shared product/brand refs can run concurrently; shots whose continuity plan explicitly depends on a preceding boundary state stay ordered and are not forced into concurrency.
- Concurrency changes only submission order, not the final `sequence` or assembly order; on failure, list only the corresponding logical output as a regeneration candidate, do not rerun tasks that passed, and do not submit before new generation authorization.

## Canvas Confirmation and Delivery

Before generating media, put the following on the canvas and confirm it all at once with a confirmation card:

- Product facts, sources and identity lock
- Final-cut focus, form, duration and aspect ratio
- One-sentence visual motif
- The anchors/storyboard actually needed and asset roles
- Segment-by-segment visual events, text, CTA and sound strategy

Before delivery, check that product identity is stable, packaging and logo have not drifted, every action serves a selling point, narration is clear, keyword typography is synced with semantic stress and on-screen events, text is legible, sound is synced with transitions, and the final Hero end frame is complete; then return the video path, actual duration and aspect ratio, asset sources and any necessary rights notices.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution prohibited.
