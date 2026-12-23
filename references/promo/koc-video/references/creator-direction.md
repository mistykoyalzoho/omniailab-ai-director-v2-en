---
name: omniailab-promo-koc-video-creator-direction
description: "Creator Direction and Character Assets" — direction guidelines for creator-native social video (KOC / UGC): the person is not a model standing next to the product.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Creator Direction and Character Assets

> **Trigger**: after the opening is confirmed, define the character assets and the camera relationship, and generate the identity anchors.

The person is not a model standing next to the product. Every character asset must read as someone in a specific life situation who has a reason to use, review, question or respond to the product.

## 0. Build the Character Asset Sheet

The character asset sheet lists every character whose identity must stay consistent across this piece. Each character asset has a stable id, a defined relationship within the content and its own identity anchor. Storyboards and video prompts reference only character assets from this sheet; never generate a new face on the fly, and never let one asset carry two identities.

## 1. Determine the Content Identity

- **UGC** must first convince viewers that this is the user's own footage: a familiar usage situation, minimal production intervention, believable reactions and actions. Authentic does not mean deliberately shooting it shabby, messy or at low image quality.
- **KOC / creator content** sits on that same credible foundation, but the creator's choices in product selection, styling, space or camera perspective are visible. Polish is acceptable, but it must not become a brand ad shot with a generic model.

Both share the same production pipeline; they differ only in character art direction and camera relationship.

## 2. Translate the Persona into Visible Choices

Do not stop at labels such as "Chinese-American mom, Instagram influencer, male KOC, career woman, real user." Combine the product, audience, city and life stage, usage scenario and content theme to define:

- Silhouette and color relationships of the styling.
- The parts of hairstyle, makeup, accessories or personal habits that matter to this persona.
- The specific space the person is in, and why this moment is being recorded.
- The relationship between the person, the camera and the camera operator.
- A natural state that conveys the person's life stage and content style.

Do not bind ethnicity, gender, age or family role directly to fixed wardrobe and aesthetics. A character's specificity comes from mutually consistent life choices, not from stacked demographic labels.

Together these form the character direction, used for persona selection and the subsequent storyboard; not all of it goes into the character anchor. The character anchor extracts only the visual information each character asset must hold across clips.

Use a confirmation card to give the user 3 persona candidates that create distinct viewing experiences, each written in 1–2 lines covering the character relationship, who is expressing what in which situation, the visible visual tone and why it is credible. The differences must relate to the product and the audience, and must show up as different content behaviors and recording relationships; do not just swap character labels while all three share the same camera operator, camera position and action logic. When the user gives feedback or changes direction, narrow the candidates again; generate the identity anchors for the character assets only after a choice is made.

## 3. Choose the Camera Relationship

First decide what evidence the audience needs to see, then who would most naturally hold the camera and why they start shooting at this moment, and only then write the image texture. Selfie, mirror recording, a friend following along, locked-off camera, tabletop POV, street interview or other approaches all work; the choice comes from the current content behavior and the proof required, not applied directly from the product category or a "UGC feel."

A selfie is defined by the relationship between the shooter and the lens; a person holding a phone is not necessarily filming themselves. A mirror forms the camera relationship only when the person uses the reflection to check, compare or express something, and that behavior matters to the current content; showing the person or the product itself does not automatically call for a mirror.

Camera behavior follows naturally from the camera relationship. Casual handheld recording can have slight shake, reframing or exposure shifts; a friend following along can keep a sense of moving pursuit; a locked-off camera does not need forced shake for the sake of "authenticity." Do not copy the same set of camera effects into every character anchor and video prompt.

## 4. Generate the Identity Anchors

Each identity anchor corresponds to one character asset; it is not the story's first frame. From the confirmed character direction, extract only the visual information every subsequent clip must hold: the character's identity, stable styling, content tone and capture medium.

When generating the anchor, use the image-generation model with `quality: medium` by default; if the user explicitly specifies an image model, quality or parameters, those override this default.

The frame can sit in a natural environment that fits the character, but it stays in a low-narrative state and does not carry the current Hook, a plot event or a shot's starting state. To decide whether an element goes into the identity anchor, ask only: if we cut to another clip, must it remain exactly the same? Only what must stay identical goes into the anchor image; the current action, momentary expression, product relationship, character interaction, changeable prop states, exact camera position and composition are left to the specific storyboard frames.

For non-wearable products, do not pass a product ref when generating the identity anchor. The product enters starting from the specific video clip, with its appearance carried by the original product image.

Generate a combined person-and-product interaction anchor only when a wearable product needs its on-body relationship locked, or when the current product's relationship to the body must hold across clips. Actions and scenes that serve only one shot belong to that clip and are not reused as a film-wide character anchor. Product appearance is carried by the product ref; do not rewrite image analysis into a parts list.

When the person's face is a clear subject and there is a risk of over-retouching, use specific descriptions such as `natural skin texture with visible pores` or `subtle facial asymmetry` as the image requires; they are callable generation language, not a fixed suffix for every image. If a character anchor shows uniform skin smoothing, a waxy look, an ad-model stance, or if without its caption the life stage and content style can no longer be read, it does not go to confirmation; regenerate it first.

Once the user approves a character asset's identity anchor, reuse it in every clip where that character appears. If the user has uploaded a suitable photo of a real person and clearly stated which character asset it corresponds to, use it directly and do not generate a different person for that character.

## 5. Wearables: Combined Anchor

Apparel, shoes, bags, eyewear, jewelry and wearable devices need to establish both the person's identity and the product's on-body relationship:

- The Persona Question offers "persona + usage scenario" directly, rather than first choosing an abstract persona and then building a separate try-on scene.
- If scale evidence is insufficient, first gather the minimum information per `source-routing.md`.
- Generate a single try-on creator anchor of one real person naturally wearing, carrying or putting on the product; it is also the one and only character anchor going forward.
- The prompt focuses on the person, scene, pose, wearing relationship and confirmed scale; the product's structure is carried by the original product ref.
- If a usable real-person try-on photo already exists, prefer it as the character anchor rather than generating an influencer with a different face.

Once the anchor images land on the canvas, use a confirmation card to offer actionable options such as "Use this set of character assets," "Adjust styling / shooting approach" and "Change persona / scene." Revision notes are not confirmation; confirm again after the images are revised.

## Completion Criteria

- Without captions, each character asset's identity, life stage and content style remain recognizable.
- Each character asset has exactly one identity anchor; one identity anchor never carries multiple character assets.
- The anchor images do not perform the current Hook early, nor turn a shot's action, emotion, supporting-character relationship or scene state into something that must recur across clips.
- UGC is credible but not deliberately rough; KOC shows curation but does not become a brand campaign.
- Faces show no obvious skin smoothing or waxy look.
- Wearables have only one real-person anchor, and the product relationship rests on existing scale evidence.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution prohibited.
