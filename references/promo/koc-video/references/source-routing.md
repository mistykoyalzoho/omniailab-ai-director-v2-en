---
name: omniailab-promo-koc-video-source-routing
description: "Product Facts and Reference Routing" — Creator-native social video (KOC / UGC) direction guide: this stage answers only three questions: what counts as a reliable fact;
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Product Facts and Reference Routing

> **Trigger**: mandatory reading after receiving product images, model photos, webpage screenshots or other source material, before any generation.

This stage answers only three questions: what counts as a reliable fact; what each existing asset can lock down; and what is still missing that would lead to an unusable take. It is not responsible for designing the hook, persona or lifestyle setting.

## 1. Establish Fact Boundaries

Run one complete visual and quality check on each source ref and record internally:

- Product category, number of subjects, visible state and technical quality.
- Clearly visible overall silhouette, structure, text, logo and usage relationships.
- Whether there is a reliable human body, hand, tabletop or spatial scale reference.
- Which parts are occluded, blurred, unconfirmable or merely an inference.
- Which roles the asset is suited for: product identity, structural detail, character identity, wearing proportions or scene mood.

User input and source material are the sources of truth. Image analysis is used to judge risk and routing; do not rewrite it into a product-appearance checklist for the downstream prompt, and do not infer price, capacity, efficacy, sales, reviews or where to buy.

## 2. Original Images Carry Product Facts First

A clear, single-subject, unoccluded product image — even on a white background — can go straight into image or video refs to lock product appearance. A white background only describes the shooting backdrop; it does not mean the product image is unusable.

Generate an additional anchor only if one of the following applies:

- A credible relationship of wearing on the body, holding in hand or spatial scale needs to be established, and sufficient scale evidence already exists.
- The original image's angle, occlusion or sharpness cannot support the relationship this video needs to show.
- The content genuinely needs a user-confirmed character anchor or try-on creator anchor to stay consistent across clips.

When generation is needed, KOC defaults to the image-generation model with `quality: medium`; if the user explicitly specifies an image model, quality or parameters, those override this default.

Do not turn a clear product image into an AI scene image just to make it feel "lifestyle." A generated image cannot retroactively prove the product's real structure and size, and it does not replace the original product ref.

## 3. Add Minimal Evidence Based on Risk

When structure, size or wearing relationships will noticeably affect credibility, check whether existing material already provides the corresponding evidence:

- Complex structure: the angles, opening/closing or connections involved in this content must be clearly visible.
- Scale-sensitive: needs verified dimensions, or a real reference between the product and hands, body, furniture or room.
- Wear-sensitive: needs reliable evidence of wearing position, drape, fit or proportion to the body.
- Accurate text matters: the original image carries the truth of text and logo; the video model is not responsible for generating legible text.

When evidence is insufficient and would change the image, ask only about the minimal gap in the first Question: preferably ask the user for a real on-body, in-hand or in-use photo; failing that, ask for actual dimensions, size, or relative size such as mini / standard / large. Do not ask extra questions for low-risk products.

Without scale evidence, do not generate try-on images, product spec cards or multi-view boards to guess the real size. Once you have the numbers, convert them into the relative relationships the current shot needs, rather than mechanically stuffing centimeter values into the prompt.

## 4. Reference Roles

Each ref only takes on the roles it can reliably provide:

| Ref | Primary role |
|---|---|
| Clear original product image | Product identity, overall silhouette, visible structure, logo and packaging |
| Real on-body / in-use image | Body relationship, scale, wearing or usage state |
| Confirmed creator anchor | Character identity, styling, camera relationship |
| Confirmed try-on creator anchor | Same character identity + verified wearing relationship |
| Structure / multi-view reference | Supplements specific angles or structure; reference only, do not reproduce the board layout |

Multi-view, three-view or sheets may be added as real references only when the current capability explicitly supports them; they must never pass as first-frame material. The prompt should state that they are used only to maintain structure, proportions or identity, without reproducing the grid.

## 5. Stage Exit

Before entering the creative stage, you must be able to answer internally:

1. Which product facts can be stated and demonstrated.
2. Which information is unknown and cannot go into the script.
3. What role each ref plays downstream.
4. Whether to ask about scale or add one anchor with a clearly defined purpose.

If existing material is sufficient, proceed directly; do not read the full analysis process back to the user.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
