---
name: omniailab-promo-anime-game-pv-prompt-rules
description: PV Prompt Compilation Rules, the direction guidelines for anime/manga-style and game PVs. The final prompt is a Markdown document, not a chat summary, a storyboard overview, or a single paragraph of natural language.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# PV Prompt Compilation Rules

## Unit of Compilation

`final_video_prompt` corresponds to one Master Timeline. A Panel is an intermediate state within the semantic storyboard, used to group continuous action; a Logical Shot is a time chapter within the prompt; only a Render Attempt corresponds to one complete video generation. Panels or the nine-panel grid must not be mechanically copied cell by cell into prompt chapters or separate generation jobs. When an approved nine-panel grid exists, the composition, action phases, shot sizes, and shot-to-shot continuity in it that agree with the semantic storyboard must be translated into written "Storyboard Sequence Constraints".

The final prompt is a Markdown document, not a chat summary, a storyboard overview, or a single paragraph of natural language. Once compiled, its title, sections, timecodes, and line breaks are part of the delivery contract and must be preserved exactly when written to the canvas and handed to the execution layer.

## Language Contract

The document title, section headings, Logical Shot narrative names, spec notes, and all generation instructions use the runtime-injected `working_language` throughout. Do not change the user's current language just because this file, Skill examples, or model terminology use Chinese or English. `default_editorial_active`, Editorial, internal visual-system names, and other internal routing fields must not appear in the final prompt; they may only be translated into the actual art style, theme colour, accent colour, and character colour rules the user has confirmed. Model IDs, mode names, asset labels, file paths, parameter names, and any exact titles, character names, dialogue, and on-screen text supplied by the user stay in their original form. Switch to another language only when a hard constraint of the current model explicitly requires it, and explain this to the user first.

Each Logical Shot must state at least: time range, narrative function, starting state, subject action and reaction, camera path, significant background movement, sound events, ending state, and the hand-off to the next segment. Move to the next Shot only when it reveals a new spatial relationship, action progression, subject reaction, or environmental response; do not repeat the same action just to change the shot size.

## Modes and Reference Binding

- When there is no usable valid image asset, you must first generate and confirm a visual authority image matching the current `visual_artifact_type`; pure text-to-video must not be the default shortcut.
- Only when the user's own words explicitly specify an exact opening frame and the Render Contract has selected the corresponding mode, state that the reference image corresponds to second 0, and describe how the frame develops forward from that state.
- Only when the user's own words explicitly specify exact opening and closing frames and the Render Contract has selected the corresponding mode, state the temporal role of both images, focusing on the continuous changes in action, light and shadow, materials, environment, and sound between them.
- In multimodal reference mode, keep the asset slot order and use consistent labels to declare, one by one, the positive contribution of `subject / scene / style / layout / action / audio`. Internal `ignore` decisions are not written into the final prompt.

Appearance and settings already clearly conveyed by the assets are not re-described at length; spend the prompt budget on action, camera, state changes, transitions, and sound. Do not proactively steer toward time-anchored modes, and do not misdescribe ordinary reference videos, three-view sheets, or nine-panel storyboard previews as temporal keyframes or ordinary video references.

## Art Style Authority Contract

Before compilation begins, the Style Authority Gate, any applicable colour-palette and reference-processing confirmation, any necessary visual authority image confirmation, and the Render Contract lock must all be complete, yielding a traceable `style_source → style_authority`, a single `style_authority`, `style_authority_kind`, `palette_authority`, `saturation_policy`, and `reference_processing`. The `generated_asset` path must have an approved `visual_authority_revision` and a specific `visual_artifact_type`; the `existing_asset` path must use `visual_artifact_type=not_applicable`. The internal default visual path must also lock `dominant_theme_color`, a nullable `accent_color`, `accent_policy`, and `character_palette_policy`; other art styles must not inherit these monochrome budgets. User text, established IP, character images, finished illustrations, scene images, layout images, action videos, and standalone style images are all only candidates until confirmed.

Reference binding strictly consumes the final `roles` confirmed by the user:

- Character images, character standees, and three-view sheets are written only as `subject` by default, describing only face, hairstyle, build, costume, accessories, weapons, number of people, and relationships.
- Only when the user explicitly chooses to reference both the character and the original art style may the selected character asset be written as `[subject, style]`.
- When `style_authority_kind=generated_asset`, there must already be a user-confirmed visual authority image of the correct type, and that image carries the single `style_authority`; the original character assets continue to carry only their confirmed identity role.
- In the internal default visual path, original character assets may only be written as `subject`. Character colours follow `character_palette_policy`: when preserving the original palette, it stays confined to the character; when desaturating to flat colour, use flat colour blocks; when converting fully to a single theme colour, only black, white, neutral grey, the theme colour, and local colours the user explicitly kept are allowed. The original image's background, composition, layout, and medium artefacts must never be restored.
- When the user chooses a standalone style asset, character assets continue to lock identity, and only the selected style asset contributes medium, materials, colour, and motion language.
- When the user confirms a written visual direction, that direction becomes the global style contract; no competing style may be added from unselected attachments.
- When the user allows the characters to be redesigned, only the confirmed new character visual authority image enters the prompt; old assets keep only the core concepts the user allows to be inherited.
- Storyboard Preview never enters video reference binding. Even if the nine-panel grid sits on the canvas, it must not be assigned `roles`, a video reference path label, or a reference slot. It contributes written shot constraints only in the storyboard compilation stage below.

The global baseline states the final art style only once and does not list multiple visual systems to "follow simultaneously". The internal default visual path must fully consume the `palette_authority / accent_policy / character_palette_policy / saturation_policy` already locked in `visual-inputs.md` and write them into the prompt in natural visual language, without maintaining a separate copy of colour proportions or visual grammar. Other art styles are compiled from their confirmed sources without adding the internal default path's monochrome rules.

## Render Contract and Execution Budget

The prompt is not a creative document detached from execution capability. Before compilation begins there must be a single Render Contract that locks approval status, identity and art style authority, colour strategy, reference asset roles, duration, aspect ratio, sound, prompt budget, and final file count. Items that do not apply must be explicitly marked as such, not left pending. The prompt only describes what the model needs to see, hear, and execute; execution settings and file count are carried by the contract, and together they form the object of pre-generation confirmation.

`prompt_budget` is determined by a single resolver:

1. First read the prompt limit explicitly stated in the current capability summary;
2. If none is provided, read this Skill's capability notes for the corresponding model;
3. If neither provides one, use the conservative fallback declared by this Skill; if there is no corresponding fallback, stop and gather capability evidence rather than guessing the budget.

If neither the capability summary nor the capability notes expose a character limit, stop compilation and gather capability evidence. Do not guess the budget, do not apply one model's historical limit to another model, and above all do not wait for a generation error before compressing on the fly.

Execution settings must each come from the current capability summary. Shared delivery constraints and execution settings are kept separate; any setting not covered by the capability notes means the Render Contract has not been established, and it cannot be left to the execution layer to guess, add, remove, or move.

## The Approved Storyboard Package Is the Compilation Input

`final_video_prompt.md` is the compiled output of the Storyboard Package, not a new creative stage. Before compilation begins, all of the following must hold: the complete `storyboard_review.md` is visible on the canvas; `storyboard_status=approved`; the `storyboard_revision` bound to the Storyboard Approval exactly matches the current Panels, Logical Shots, and Master Timeline; and, where a Storyboard Preview exists, the `preview_revision` bound to the Approval exactly matches the nine-panel grid currently on the canvas.

The prompt is first compiled into model-executable language from the Brief, asset contributions, Panels, Logical Shots, and Master Timeline in the approved `storyboard_review.md`. Where an approved nine-panel grid exists, its observable composition, action phases, shot sizes, and shot-to-shot continuity are then analysed, and whatever agrees with the semantic storyboard is written into the "Storyboard Sequence Constraints". The nine-panel grid must not add, remove, merge, or rewrite shot functions, time ranges, action causality, transitions, sound events, character identity, art style, or the ending state. In a conflict, the semantic storyboard is the primary authority: stop compiling and return to revise the Storyboard Package, rather than making the call inside the prompt.

The "Storyboard Sequence Constraints" contain only written descriptions a video model can execute, with no nine-panel image paths, asset labels, or reference instructions. They may add compositional development and action phases within the same Logical Shot, but must not force the nine panels into nine shots or nine generation jobs.

The storyboard confirmation question must come after the complete Storyboard Package has been placed on the canvas. Answers obtained earlier, on a storyboard summary, production plan, or a Master Timeline not yet written, do not constitute a valid Storyboard Approval and cannot unlock prompt compilation. The nine-panel grid is not a mandatory prerequisite; once the user chooses to generate it, it becomes part of the current Storyboard Package and of the prompt compilation input.

## Budgeted Compilation and Preflight

Organize information density within the budget first, then write `final_video_prompt.md`. Do not generate an overlong full version first and then trim it on the fly after a failed submission. Priority from high to low: identity and art style authority, timeline completeness, observable action and camera, state continuity, real asset binding, sound events, project-specific failure prevention, decorative description.

Each time a candidate prompt is written into or overwrites the same canvas document, check the exact character count of the final string. When over budget, converge deterministically in the following order, overwriting the same document again until it passes:

1. Merge repeated descriptions of character identity, world, and art style, keeping only the authoritative version in the global baseline;
2. Delete colour, material, continuity, and generic quality words that each Shot repeats by inheritance;
3. Merge repeated negative terms, keeping only constraints tied to this project's real risks;
4. Delete shot descriptions that add no new spatial relationship, action progression, subject reaction, or environmental response;
5. Compress sentence structure without deleting timecodes, action causality, start/end states, asset contributions, or sound events.

Once the length passes, run a single unified Preflight on exactly the same prompt and Render Contract:

- The final prompt's character count does not exceed `prompt_budget`;
- A valid Storyboard Approval currently exists, and its `storyboard_revision` exactly matches the `storyboard_review.md`, Panels, and Logical Shots on the canvas and the Master Timeline used by the prompt; where a nine-panel grid exists, `preview_revision` matches the preview used by the prompt;
- The Render Contract is `status=locked` with no pending fields; the Style Authority Gate has a valid answer, `style_authority_kind` and `requires_visual_authority_asset` are consistent with the actual assets, the conversion from `style_source` to the single `style_authority` is traceable, and the applicable palette and reference-processing fields are locked;
- Model choice, generation route, duration, aspect ratio, resolution, and sound configuration are all within capability;
- Every key and value of the execution settings is within the capability notes, and no shared fields are misplaced;
- Reference asset types, order, count, per-item/total duration, paths, and final `roles` agree with `reference_slots`; original character assets may have `[subject, style]` only with user confirmation;
- When `style_authority_kind=generated_asset`, a visual authority image of the correct type has been generated and confirmed, `visual_authority_status=approved`, and the revision matches; when `existing_asset`, `visual_artifact_type=not_applicable / visual_authority_status=not_applicable`;
- When `default_editorial_active=true`, the confirmed theme colour, accent colour budget, character palette policy, and black/white area hierarchy have all entered the global baseline in natural visual language, and no Editorial or internal system name appears in the prompt; when false, the prompt contains no rules specific to that internal path;
- Where a nine-panel grid exists, the prompt includes the "Storyboard Sequence Constraints", but the grid does not appear in `reference_slots`, and the nine panels have not been split into nine Logical Shots or generation jobs;
- The actual way user audio is passed in matches what the prompt declares;
- `final_output_count=1`, and Logical Shots have not been compiled into multiple generation jobs;
- The timeline covers the full duration with no gaps or overlaps, and all references actually exist;
- The document contains no angle brackets, temporary notes, fake paths, or other unresolved placeholders.

If Preflight fails, return to the Render Contract or prompt compilation stage; do not create a Render Attempt. Every fix first overwrites the same document and reruns Preflight; the corrected contract and prompt must receive pre-generation confirmation again. Never silently drop parameters, compress, switch models, or retry.

## Global Visuals and Continuity

The opening of the prompt establishes the global baseline only once: character identity, setting, the single `style_authority`, the visual artifact form where applicable, `palette_authority`, `saturation_policy`, medium texture, original text, and the final video goal. The internal default visual path writes in, per the confirmed contract in `visual-inputs.md`, the actual role of the theme colour, the accent colour budget, the character palette policy, skin tones, shadows, flat colour blocks, and the amount of environmental information, without showing internal names; it must not re-reference the background, composition, layout, or medium artefacts of the original character assets. Other visual paths inherit only their confirmed direction and are not made monochrome. Subsequent Logical Shots inherit this baseline and do not repeat the same adjectives and negative constraints segment by segment.

Prefer readable 2D hand-drawn motion, 2.5D layer parallax, cut-paper / key-animation slicing, smear frames, impact lines, ink or physical-occlusion transitions, and controlled deformation. Each transition states its entry source, the occluding object, and the next state; complex full-body action must not hide failures behind random fast cuts.

When the user supplies an exact title, character name, logo, or UI copy, use it verbatim. When no exact copy is supplied, use only letterform shapes, graphic layers, colour blocks, and layout motion; do not invent specific prices, campaign rules, product facts, or official claims.

## Prompt Skeleton

The following is a fixed semantic order, not a set of fixed English headings. Every angle-bracketed heading must be replaced with a natural, clear equivalent in `working_language`; the final document must not keep angle brackets or bilingual placeholders:

```markdown
# <Final Video Prompt>

## <Production Specs>

- <Duration>: <duration>
- <Aspect ratio>: <aspect ratio>
- <Video mode>: <selected video mode>
- <Final output>: <one complete, unified anime/manga or game PV>

## <Global Baseline>

<Character identity, world, single art style authority, visual artifact form, palette authority, saturation policy, reference processing, medium, exact text, and continuity locks>

## <Reference Asset Binding>

<Final roles, positive contribution, and slot binding of every real image, video, and audio reference; when there are no external references, express "none" in working_language>

## <Sound Plan>

<User audio actually passed in, the video model's native sound, no BGM or silence, and global sound continuity>

## <Storyboard Sequence Constraints>

<Write only when an approved nine-panel grid exists; translate the composition, action phases, shot sizes, and shot-to-shot continuity that agree with the semantic storyboard into text, and state explicitly that the nine-panel image is not used as a video reference. Omit the entire section when there is no nine-panel grid>

## <Master Timeline>

### <Logical Shot 1> | <time range> | <narrative function>

<Starting state, shot size, camera path, subject action and reaction, significant background movement, graphic or text events, sound, ending state, and hand-off to the next shot>

### <Logical Shot 2> | <time range> | <narrative function>

<New narrative information, inherited state, transition rationale, action development, sound, ending state, and hand-off to the next shot>

## <Final State>

<Closing composition, handling of the exact title when supplied by the user, sound resolution, and a stable hold>

## <Negative Constraints>

<Write only project-specific failure prevention; do not repeat generic adjective lists>
```

Before writing `final_video_prompt.md`, check: every semantic section has a natural heading written in `working_language`; the timeline covers the full duration with no gaps or overlaps; every Logical Shot has a starting state, action, camera, background change, sound, ending state, and hand-off; "Storyboard Sequence Constraints" is included when an approved nine-panel grid exists and omitted when it does not; the nine-panel grid has not entered reference asset binding; every real reference is bound; exact text is kept verbatim; there are no unresolved placeholders. If anything is missing, complete it first; never replace the structure with one long paragraph.

Prompt length follows the Render Contract; there is no target word count to pad toward. Complexity comes from observable change over time and clear asset contributions, not from repeated adjectives, repeated locks, or a count of shots with no narrative increment.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution, or redistribution is prohibited.
