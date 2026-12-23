---
name: omniailab-character-assets
description: P2 character master plates, dependency graph, and character sheet specifications.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Character Master Plates, Dependencies, and Character Sheets

## 1. Build the Dependency Graph First

Treat the creator-confirmed screenplay breakdown and character bios as the upstream source of truth, and extract every character, creature, and monster that appears, plus any entity that is mentioned and affects visual design. Register for each entity: age, nationality/ethnicity, occupation/role, character arc, appearance, build, costume, props, state changes, and dependencies. Do not reinvent nationality, era, occupation, or family relationships at the character-prompt stage.

The following relationships must have directed dependencies: blood relatives; costume changes, ages, injuries, and mutations of the same person; twins/clones; hosts and their transformed forms; bonded armor/creatures; continuous damage states. Entities with an upstream dependency output only a waiting card; no full downstream prompt may be written until the upstream is confirmed.

Dependency layers must be judged generically, not hard-coded to the screenplay's terms of address. The typical order is "independent / parent / original human form → children or other blood relatives → mutation / injury / costume change / age state." If a child's appearance depends on 2 parents, it is unlocked only after both parents are confirmed; if a mutated form depends on the original human form, it is unlocked only after the original form is confirmed.

### Character/State Master Plate Production List

Before writing any character prompt, output a production list so the creator can judge the scope. This table lists only the 9:16 character/state master plates that need to be generated individually; it does not list the 16:9 character sheets:

| No. | Character/State | Asset Type | Upstream Dependency | Suggested Batch | Necessity | Reason to Generate | Current Decision |
|---|---|---|---|---|---|---|---|
| R01 | [canonical name and state] | [base character/blood-relative derivative/monster/mutation/costume change/injury/age] | [none or confirmed upstream] | [Batch 1/Batch 2...] | [required/recommended/text is sufficient] | [one sentence on its independent visual value] | Pending confirmation |

The list must cover the entities the screenplay requires, but must not over-split slight expressions, brief stains, ordinary prop-handling actions, or changes that can be performed directly in video into independent assets. The creator may delete, merge, or adjust entries and batches; if deleting an asset would break later dependencies or key identity recognition, briefly explain the impact and let the creator make the final decision. Once confirmed, the list becomes the sole production scope for this stage; entries not listed or explicitly deleted are not generated.

Character sheets are not part of the list confirmation. Once all in-scope 9:16 character/state master plates are finalized, generate all 16:9 character sheets in one go directly from those finalized images; do not list character sheet candidates again, and do not ask character by character whether to greenlight one.

## 2. Phase One: 9:16 Single-Character Approval Plates

Within a batch, output prompts for all characters in the same layer with no dependencies at once, so the creator can generate them in bulk and confirm each one. After delivery, you must ask whether the batch is confirmed and state the next dependency layer that confirmation unlocks. When the creator requests changes, recompose only the affected characters until the whole batch is explicitly confirmed; unconfirmed characters remain in the `Candidate` or `Needs revision` state. Each prompt follows the structure below; delete fields with no content rather than leaving empty labels:

```text
[Layout] Single-character full-body portrait (character approval plate), facing the camera head-on, standing pose.
[Image quality and style] [Inherit the film's core realistic style and materials; live-action photographic texture, with no game-CG look and no retouching filters]
[Bone structure lock] (highest priority) [Specify brow ridge, eye sockets, nose bridge, jaw, and cheekbones according to the screenplay's ethnicity and region; also prohibit conflicting bone structures]
[Fate-shaped presence] [Presence formed by age + occupation/fate, excluding an idol look]
[Facial features] [Visible description of face shape, brows, eyes, nose, and lips, item by item]
[Skin] [Skin tone, weathering, pores, fine lines, scars]
[Hair] [Color, length, shape, texture]
[Physique] [Height, frame, muscle/fat, stance and center of gravity]
[Costume] [Piece by piece: cut, color, material, wear, stains, left/right anchors]
[Props] [Recurring or identity-critical worn/handheld items]
[Detail] [The one facial or bodily detail that best expresses identity]
[Pose and expression] Neutral expression, relaxed facial muscles, arms hanging naturally.
[Background and lighting] Simple, clean light-gray background; soft, even, neutral studio light; no color cast; no clutter.
[Strictly prohibited] [Character-specific prohibitions + face swaps, misreading as mixed ethnicity, retouching, brand-new costumes, period anachronisms]
[Core presence] [One-sentence soul summary]
[Frame] 9:16 vertical, 4K high definition, full-body shot, feet fully shown.
```

Prompts should be specific and individual to each character. Writing only vague words such as "handsome, cinematic, premium, average build" is prohibited.

## 3. Dependency Unlocking

- Relative characters reference the upstream finalized image, inheriting only 2 to 4 stable family traits and diverging naturally by age, gender, and life experience; they must "look like blood relatives but not the same face."
- Costume changes, injuries, ages, and mutations of the same character keep the original face, height, and frame as much as possible, changing only what the story explicitly specifies.
- Highly similar duplication is allowed only for twins or clones.
- A user-uploaded image is not a finalized image; explicit confirmation must be obtained before downstream is unlocked.
- Downstream characters are generated only after the upstream batch is fully confirmed; character sheets or deeper states are generated only after the downstream batch is fully confirmed.
- Do not move on to key props until all required characters, monsters, mutations, and story costume states are confirmed.

## 4. Mutation Degree Gate

When the screenplay does not specify, ask only once: H1 Human-dominant (80% to 90% remains human, with localized alteration of teeth, eyes, nails, hands and feet, ears, or skin surface); H2 Balanced hybrid; H3 Beast-dominant / fully bestial. If the screenplay already specifies it, lock it directly and state the basis, without asking again.

Register each mutation stage independently; the final form must not contaminate earlier forms.

## 5. Phase Two: 16:9 Character Sheets

Only after all 9:16 character/state master plates within the list's scope have been explicitly confirmed by the creator are all character sheet prompts delivered as a batch, or generated in one go within the chat. This stage no longer lists anything and does not ask character by character whether to greenlight. `{{Image 1}}` is always the corresponding character's finalized image; unless the creator actually uploaded a second reference, do not invent `{{Image 2}}`. The sheet no longer generates a side view by default; instead it uses "front headless costume view + complete back view + facial close-up" to increase the effective information density for identity, costume, and hairstyle. After the whole batch of sheets is generated, ask for confirmation all at once; once all required sheets are confirmed, the next step is fixed as the key prop master plate assessment.

First determine the language of the top-left info block: when the screenplay's canonical name is in Chinese, use the Chinese name with the Chinese-language labels for "Height" and "Character"; when the canonical name is in English or Latin script, use the original spelling with `Height` and `Character`; when both a transliterated name and an original-language name exist, use the canonical original name confirmed by the creator. When there is only a character designation and no name, use the screenplay's designation and its language as-is. The info fields consist only of canonical name, height, and character, in a single consistent language.

```text
Based on my uploaded {{Image 1}}, generate a professional Character Sheet, strictly preserving the same person in the reference image — identity, age, bone structure, hairstyle, skin tone, build, costume, footwear or barefoot state, accessories, wear and stains, props, and left/right asymmetric details — with no beautification, no additions or removals, and no redesign.

The frame is a 16:9 horizontal composition on a minimalist light gray-white seamless studio background. The left ~46% area consists of a compact character info block at the top and 2 full-body views below; the right ~54% area is a high-definition facial close-up. The total height of the top-left info block must not exceed 15% of the frame; the character's name font size is about 4% of the frame height, with two lines of small text below for [Height] and [Character], font size about 1.6% of the frame height. The info block must not crowd or overlap the character views.

The 2 full-body views on the left start at about 18% of the frame height and occupy about 76% of the frame height, proportionally scaled, bottom-aligned, and shown fully down to the soles of the feet. The 1st is a strictly frontal costume and body view: starting from the base of the neck, with the head, face, and hairstyle not shown at all; no blank face, blurred face, or masked face may appear; arms hang naturally. The 2nd is a strictly complete back view: it must keep the full head and the entire hairstyle, clearly showing the structure of long hair, an updo, or the back-of-head hairstyle in particular; only the back may be visible, and any glimpse of the face in profile is strictly prohibited. The 2 views must show the same person, same build, same costume, and same proportions, with hands, legs, and feet complete, and shoe soles or bare soles touching the ground.

On the right is a facial close-up of the same person from the top of the head to the collar and a little of the shoulders, frontal with a slight turn; facial identity matches {{Image 1}} exactly, with no change to face shape, age, skin texture, hairline, or hairstyle.

Use broad, soft, neutral studio light with a consistent light direction across all areas, and only a slight natural contact shadow beneath the character's feet. Suppress sharp specular reflections and oily highlights on skin, nose tip, forehead, lips, hair, costume, metal accessories, and shoe uppers, rendering a real, natural matte finish; the eyes keep only a very small, soft catchlight, and metal keeps only a very faint, small soft reflection. Strictly preserve the original skin tone, inherent costume colors, and natural light-and-shadow relationships of {{Image 1}}.

Across all 3 views, the character's identity, age, build, hairstyle, costume layering, footwear or barefoot state, accessories, props, scars, tattoos, damage, and hair state are exactly consistent with {{Image 1}}, and left/right asymmetric anchors keep their original orientation. Keep the background clean; apart from the specified top-left character info, generate no other labels, arrows, dimension lines, or watermarks. 8K ultra high definition, 16:9 horizontal composition.
```

## 6. Acceptance Check

Check each sheet: same person, correct age and bone structure, front view headless with no fake face, back view keeping the full head and hairstyle, feet complete, costume layering, left/right anchors, props, mutation stage, info fields and font size, matte highlights, original inherent colors. Once confirmed, lock it as the sole upstream image for later dependencies; on failure, fix only the failed fields without appending a revision history.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
