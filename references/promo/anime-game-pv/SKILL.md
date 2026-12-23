---
name: omniailab-promo-anime-game-pv
description: Anime/Manga / Game PV, one direction of the promo line: anime, manga or game PVs under 15 seconds covering character promos, awakenings, battles, worldbuilding and gacha events.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Position in this skill**: anime, manga or game PVs under 15 seconds covering character promos, awakenings, battles, worldbuilding and gacha events. Routed in by the **promo-line master dispatcher** `references/PROMO SKILL.md` once it identifies this direction.
> **Generation standard**: after the prompt is compiled, always select **MiniMax H3** in the **OmniAiLab canvas** to generate the video; image and asset prompts still follow the main-line layers (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the main trunk**: this file holds the direction-specific rules for the promo line and **does not change the P0→P6 trunk or its approval gates**; for assets, performance, emotion, blocking and optics, call the corresponding main-line layers as usual.
> **Pause points**: assets and text approval → direction and style approval → prompt approval → generation → acceptance review; wait for the creator's approval at each step before continuing, and **never run everything in one pass**.
> **Trigger words**: anime PV / game PV / manga PV / character PV / story trailer / battle trailer / gacha promo / event PV

# Anime/Manga / Game PV

Deliver one unified, watchable anime/manga or game PV, not just analysis, a storyboard or prompts. The main Agent owns asset assessment, visual convergence, storyboarding, prompt compilation, the execution contract and final acceptance; the actual video generation runs through a single one-time video execution batch only. Do not create a staged execution plan, and do not dispatch downstream workers or downstream Agents to rewrite an approved video prompt.

## Production Model

| Entity | Definition |
| --- | --- |
| `Candidate Ref Capsule` | A candidate asset contribution produced by media analysis; it only describes possible roles and carries no final art-style or execution authority. |
| `Style Source` | The original asset, text direction, standalone style reference or new Agent direction confirmed by the user at the Style Authority Gate, used to decide subsequent visual production. |
| `Style Authority` | The single art-style authority that actually enters the video prompt; its type may only be `existing_asset` or `generated_asset`. A user's text direction and the internal visual system can become the `style_source`, but on paths that require generating a visual authority image they cannot pose as the final `style_authority`. |
| `Palette Authority` | The color contract that goes into the final visual authority image and the video prompt. The internal default visual path consists of a black-and-white structure, one high-purity theme color and an optional minimal accent color; other art styles are locked to the user's or the authoritative style source's palette, with no forced monochrome. |
| `Visual Artifact Type` | The actual pictorial form of a newly generated visual authority image. A specific type is used only when `style_authority_kind=generated_asset`; when an existing asset is reused directly it must be `not_applicable`. |
| `Render Ref Capsule` | The asset contract that actually enters video generation, containing non-empty `roles`, positive contribution boundaries and real paths. |
| `Panel` | A production unit for one moment or state in the semantic storyboard, used to approve composition, action progress and continuity. |
| `Logical Shot` | A continuous narrative stretch within the Master Timeline, containing one or more Panels; it is a prompt chapter, not a standalone video asset. |
| `Master Timeline` | The single complete generation plan containing every Logical Shot. |
| `Storyboard Preview` | An optional nine-panel grid derived from the current semantic storyboard. When present, it serves as an auxiliary prompt input for composition, action phases and shot transitions; it is not a character or art-style authority and does not enter a video reference slot. |
| `Storyboard Package` | One complete, user-reviewable storyboard version, made up of `storyboard_review.md`, all Panels, Logical Shots, the Master Timeline and, if the user chose to view it, the generated Storyboard Preview. |
| `Storyboard Approval` | The approval receipt the user gives for the current Storyboard Package through a real confirmation card; it must be bound to `storyboard_revision`, and also to `preview_revision` when a nine-panel grid exists. This approval also authorizes the system to compile the prompt and, once Preflight passes, generate directly. |
| `Render Contract` | The executable contract for one complete generation; the draft first locks capabilities and plan, and the locked version then locks identity, the single art-style and color authority, actual reference slots, current model parameters, prompt budget and final file count. |
| `Render Attempt` | One approved Render Contract, one complete prompt that passed Preflight, one one-time video execution batch and one complete candidate video. |
| `Final Video` | The Render Attempt that passed review and was selected; it replaces earlier candidates rather than being spliced with candidate clips. |

The production topology is fixed as: silent Intake → production route and identity confirmation → Style Authority Gate → color direction and reference processing → visual authority decision → Render Contract draft → required visual authority image and single `style_authority` → locked Render Contract → Panel → Logical Shot → Master Timeline → optional nine-panel grid → complete Storyboard Package approval → `final_video_prompt` compilation and Preflight → generation of one complete Render Attempt. `production_route` records the user's choice and is never rewritten afterwards; whether a visual authority image must be generated first is derived independently through `requires_visual_authority_asset`. Each Render Attempt always generates one complete candidate video; only multiple independent final cuts, durations over 15 seconds or cross-video continuity escalate to a workflow.

## Interaction Contract

First build `intake_state` from the user's original text, real attachments and canvas assets, then ask about missing decisions. Record at least `production_route / identity_source / has_valid_image_asset / style_candidates / style_source / style_authority / style_authority_kind / visual_policy / default_editorial_active / dominant_theme_color / accent_color / accent_policy / character_palette_policy / palette_authority / saturation_policy / reference_processing / requires_visual_authority_asset / visual_artifact_type / visual_authority_revision / visual_authority_status / narrative_focus / duration / aspect_ratio / audio_plan / audio_drive / storyboard_revision / preview_revision / storyboard_status / prompt_status`. Identity, specs and sound information that the user has already stated or that the assets directly prove must be inherited and never asked again; art-style direction is a mandatory confirmation item and cannot be locked silently from text or attachments alone.

`visual_authority_status` may only be `not_applicable | pending | approved`; `storyboard_status` and `prompt_status` may only be `empty | pending | approved`. A newly generated visual authority image or Storyboard Package is `pending` when first created or when its content changes. After compiling the prompt from an approved Storyboard Package, set `prompt_status=pending`; after Preflight passes, set it to `approved` and issue the generation instruction directly. Later artifacts can never retroactively substitute for an earlier state's approval.

The execution order is fixed as: silent Intake → when assets exist, complete media analysis and candidate Ref Capsules → Style Authority Gate confirms `style_source` → resolve the color contract → on the internal default visual path, confirm in turn the theme color, optional accent color and any applicable reference image processing → derive `style_authority_kind / requires_visual_authority_asset / visual_artifact_type` from the visual decision matrix → confirm remaining specs → generate and approve any required visual authority image per path → lock the single `style_authority` and the Render Contract → complete and approve the Storyboard Package → compile and Preflight the prompt → generate directly. No stage may treat a candidate source as the final art-style authority early, or skip past the approval state of a preceding artifact.

Downstream invalidation rules are fixed as follows:

1. `style_source` or `visual_policy` changes: invalidate the palette, reference processing, visual authority, Render Contract and Storyboard Approval, and set `prompt_status` to `pending`.
2. Palette, accent-color role or `reference_processing` changes: if a generated authority image is used, invalidate the current `visual_authority_revision`; regardless of authority type, invalidate the Render Contract and Storyboard Approval, and set `prompt_status` to `pending`.
3. Visual authority asset, type or actual binding changes: invalidate the Render Contract and Storyboard Approval, and set `prompt_status` to `pending`.
4. Panel, Logical Shot or Master Timeline changes: create a new `storyboard_revision`; nine-panel preview changes: create a new `preview_revision`. Either change invalidates Storyboard Approval and sets `prompt_status` to `pending`.
5. Changes only to the model, valid parameters, reference slots or prompt wording that do not alter storyboard semantics: update only the Render Contract or set `prompt_status` to `pending`, without rolling back visuals or storyboard.

Every step that needs the user to choose, confirm or approve generation must invoke a real confirmation card. Plain text may only explain conclusions, describe impact or ask for upload of chosen assets; never list numbered options in a plain reply, never substitute "please reply 1/2/3" or "if there are no changes I'll continue" for a Question Window, and never continue generating without the corresponding confirmation. Question titles, options, descriptions and recommendation wording must all follow the runtime-injected `working_language`; mark a recommended option only when there is a clear basis for it, and phrase it naturally in that language. `default_editorial_active`, Editorial, internal visual system names, internal paths, Skill names and hand-off processes must never be shown to the user. Storyboard approval is the last confirmation gate before execution; once the user approves, the system compiles the prompt, completes Preflight and issues the generation instruction directly. When the user later modifies the storyboard, art style or reference processing, return to the corresponding existing confirmation; other explicit modifications are applied and execution continues. If a required confirmation card is cancelled, errors out or returns no valid result, stop at the current gate.

### Silent Intake

Before the first question, automatically assess: delivery intent; characters/scenes/style/layout/action or reference video; audio; fixed IP and specified characters; duration; aspect ratio; platform; visual direction in the user's description; and conflicts among references of the same kind. Only image attachments or canvas image assets that actually exist, are readable and are relevant to the task can set `has_valid_image_asset=true`; text descriptions, videos, audio, failed placeholders or planned images not yet generated cannot substitute. Analysis results may only form `subject | scene | style | layout | action | audio` candidate contributions: character images, standing art and three-view turnarounds default to `subject` candidates, standalone style images default to `style` candidates, and other assets get candidate roles based on observable content; no asset may become the final `style_authority` before user confirmation.

A fixed IP directly affects only the identity judgment and does not automatically decide the final art style:

1. When there is a fixed IP but no specified character, use only a single-choice confirmation card that allows free input to ask which character, or whether to make an ensemble piece.
2. When a character, ensemble or original character has been specified, lock `identity_source` first, but still confirm through the Style Authority Gate below whether to inherit the original work, the attachments or another visual direction.
3. When the user explicitly allows major changes to the character design, record it as a `reinterpret` candidate; the actual visual source is still confirmed through the Style Authority Gate.

### Production Route and Art-Style Source Decision

When the production approach is unclear, ask "Which approach would you like to start with this time?":

| Single-choice option | User-facing description | Internal path |
| --- | --- | --- |
| Make it with existing assets | Produce the PV directly from existing characters and reference assets | `direct_pv` |
| Lock the key visual first | Finish character and image design first, then produce the PV after approval | `visual_first` |
| Recreate a reference video | Upload a reference video and recreate its shots, action and rhythm | Stop this Skill and hand off to `video-deconstruct` |

The question window shows only the options and user-facing descriptions, never the internal path, Skill name or hand-off process. When the user has explicitly asked for a shot-by-shot recreation of a reference video, hand off directly without showing this question; when the reference video is used only for rhythm, camera movement, transitions or medium reference, stay in this Skill. When the chosen path lacks required assets, state which assets are needed and wait for upload; analyze them automatically on arrival without asking about the production approach again. Once confirmed, `production_route` stays fixed; even if a visual authority image must be generated first later on, explain only that it is necessary preparation for the current route, without rewriting the user's choice.

After asset analysis, every task must run one single-choice Style Authority Gate. Even if the user has already described a style, present that description as the recommended candidate for confirmation; never skip it because of a fixed IP, character images, a finished illustration, a style image or explicit style terms. Questions and options are generated dynamically from the actual assets:

| Available condition | Example single-choice option | Internal result |
| --- | --- | --- |
| Character or figure assets exist | Reference both the character and the original art style | The asset chosen by the user becomes the `style_source`, `visual_policy=faithful`. |
| Character or figure assets exist | Keep only the character identity and rebuild the visual treatment | Use the user's subsequent direction or the internal system as the `style_source`; the original asset locks identity only, `visual_policy=identity_locked_restyle`, and the key visual is generated and approved first. |
| The user has described a visual direction | Continue with the current visual direction | The user's description becomes the confirmed `style_source`; if character assets exist, they lock identity only. |
| Standalone style assets exist | Let the style reference control the visuals | The standalone asset chosen by the user becomes the `style_source`. |
| No usable style source | Let the Agent propose a new visual direction | The internal visual system becomes the `style_source`; character identity is preserved when identity assets exist. |
| Any case | Use or add another style reference | Wait for the user to specify or upload assets; do not continue before confirmation. |
| Any case | Redesign based on the existing setting | Shown only when the user has explicitly allowed changes to the character design, `visual_policy=reinterpret`. |

Show only the 2–4 options that are actually executable at the moment; do not pad the count with paths unsupported by assets. When there are multiple candidate styles, options must name the specific source or allow free input; before user confirmation keep only `style_candidates`, and the answer establishes exactly one `style_source`. Set `default_editorial_active=true` internally only when the user chooses to have the Agent propose a new direction, or chooses to rebuild the visual treatment without giving any other text or image style source; this internal name and its fixed grammar are never exposed as "the only built-in art style". Faithful original art style, user text directions and standalone style references all set it to false.

The Style Authority Gate answer determines the subsequent path: choosing the original work's or original asset's visuals gives `faithful`; choosing a text direction, standalone style asset or new Agent direction with identity assets present gives `identity_locked_restyle`; with no identity assets it gives `original_direction`; allowing changes to the character design gives `reinterpret`. Then read the single visual decision matrix in `references/visual-inputs.md` and derive `style_authority_kind / requires_visual_authority_asset / visual_artifact_type`. When directly reusing existing production-ready assets, use `style_authority_kind=existing_asset / requires_visual_authority_asset=false / visual_artifact_type=not_applicable`; when carrier cleanup, style conversion, identity fusion or character redesign is needed, or there is no directly usable image, use `generated_asset / true / the corresponding specific type`.

Infer character reveal, awakening, battle, worldbuilding or gacha goals from the user's description first; only when the promotional focus is genuinely unclear, use a single-choice confirmation card to ask "character appeal and emotion / skills, action and combat / story, relationships and worldbuilding". One flow contains at most three mutually independent, still-unresolved questions; each must be single-choice with `multiple: true` forbidden. On the internal default visual path, the theme color, accent color and reference image processing depend on the confirmed art style and must be asked in sequence after the Style Authority Gate returns.

### Color Direction, Reference Processing and Video Specs

After the Style Authority Gate returns, first decide whether the internal default visual path is enabled. The following questions show only actual colors and processing results, never Editorial or any internal style name:

- **Theme color question**. First confirm `dominant_theme_color` on its own, offering 3 high-purity, high-saturation theme color directions with clearly different narrative moods, and allow free input. The theme color controls the main environment field, MG graphics, core props/motifs, text/UI emphasis and transition carriers; the colors of the original character art do not automatically decide this answer.
- **Accent color question**. After the theme color is set, ask about `accent_color` separately; it must include a "no accent color" option and may offer 2–3 candidates that each carry only one semantic role, such as danger, supernatural rupture, target lock, identity contrast or impact sparks. Choosing an accent color also locks a single `accent_role`; allow free input, and if the user gives only a color with an unclear purpose, follow up about the purpose.
- **Internal color budget**. Build `palette_authority={ black, white, optional_neutral_gray, dominant_theme_color, accent_color|null }`. The theme color stays within one hue family and may vary in value but must not drift into neighboring rainbow hues; the accent color covers no more than 5% of any single frame and no more than 3% averaged across the film, cannot become the background, a full costume, a large prop, a city lighting system or a sustained rim light, and should disappear for long stretches before reappearing at its single semantic beat.
- **Other art-style paths**. Faithful original art style, user text directions or standalone style references build `palette_authority` from their confirmed palettes; follow up only when sources conflict, the user asks for a color change or the palette cannot be determined, and do not apply the black-and-white single-theme-color budget.

On the internal default visual path with character images present, after palette approval use a single-choice confirmation card to ask how to process the reference images:

- **Keep the character's original colors**: character identity and original colors stay stable, and the theme color controls only the environment and MG; when needed, generate an animation-screenshot reference with the carrier cleaned up, without passing the original background, layout or composition to the video.
- **Desaturate and flatten while preserving**: keep the character's original color logic, but lower saturation and convert to flat solid color blocks, then generate an animation-screenshot reference.
- **Full black-and-white theme-color conversion**: move the character into black, white, optional neutral gray and the confirmed theme color; keep only local colors the user explicitly specifies, restricted to the specified areas.

Record `reference_processing=preserve_original_palette | flattened_palette | strict_single_hue` and the corresponding `character_palette_policy`. When the user has already stated the processing method, inherit it directly; never recolor silently. After palette and reference processing are done, ask only about video specs not yet stated:

- **Duration**: `15 seconds (recommended) / 10 seconds / 6 seconds / other`. When the user has given a duration, inherit it directly; otherwise recommend 15 seconds by default.
- **Aspect ratio**: infer from the platform or the user's text; when it cannot be inferred, ask `9:16 vertical / 16:9 horizontal / 1:1 square`, ordering the recommendation dynamically by publishing context.
- **Sound**: when audio has been uploaded but the user has not stated its purpose, ask "How should this audio mainly be used in production?", offering `reference the music rhythm / reference the dialogue or vocals / analyze rhythm and mood only / don't use this audio`. The first two pass the real audio to the selected video model, the third uses only the analysis results and generates model-native sound, and the fourth returns to the no-user-audio path; when the user has already stated a beat-sync, lip-sync or mood purpose, inherit it directly. When there is no audio and the user has not specified, ask `model-native video sound (recommended) / silent video / leave room for a post-production score`; leaving room for a post score means no BGM is generated, but ambience and action sounds are allowed to sustain the rhythm.

The theme color, accent color and reference image processing questions must be invoked in dependency order and cannot be merged with each other or with video specs; skip the reference processing question when there are no character images. A single spec confirmation card still contains at most three independent questions; ask about duration, aspect ratio and sound after palette and reference processing are locked, without bundling these decisions into combined options.

When the duration exceeds 15 seconds, use a separate conditional window offering only "compress to under 15 seconds" and "switch to the long-form video / full storyboard workflow". Never split into multiple videos and splice them within this Skill. When the user wants on-screen text but has not given the exact wording, request the exact text separately, without asking "do you need text" when that is already clear.

### Visual Approval and Generation Authorization

1. When `style_authority_kind=generated_asset`, after the visual authority image is generated and checked, set `visual_authority_status=pending` and use a real confirmation card offering: continue with the current visual reference, adjust the art-style treatment, adjust the palette, adjust reference image processing, adjust character consistency. After approval, record `visual_authority_revision` and set it to approved; on the existing_asset path set `visual_authority_status=not_applicable / visual_authority_revision=not_applicable`.
2. After all Panels, Logical Shots, the Master Timeline and `storyboard_review.md` are complete, set `storyboard_status=pending` and show the storyboard confirmation card: approve storyboard and generate; view the nine-panel storyboard preview; adjust narrative and pacing; adjust characters and action; adjust visuals and sound. When the user chooses to view the preview, generate the nine-panel grid from the current semantic storyboard and return to the same gate; final approval binds the semantic storyboard, the current locked Render Contract and, if present, the `preview_revision`.
3. When the current `storyboard_status=approved` and the approval receipt binds the current Storyboard Package and Render Contract, compile the complete Markdown prompt. Compilation only converts approved content into an executable prompt and adds no new creative decisions. After the prompt and Render Contract pass Preflight, set `prompt_status=approved` and issue the generation instruction directly.

Each time, modify only the scope the user selected, and re-present affected content according to the unified invalidation rules. When the user chooses to adjust the art style, colors or reference binding, return to the corresponding decision stage, regenerate the visual authority image as needed, then update the Render Contract and Storyboard Package. When Panels, Logical Shots, the Master Timeline, storyboard text or a generated nine-panel grid change, create a new Storyboard Package revision and show the storyboard confirmation card again; other execution information is updated per the user's new request, Preflight is rerun and the generation instruction proceeds.

## 1. Determine Routing and Delivery Scope

"Korean webtoon PV, manga PV, anime story PV, character/ensemble PV" are explicit positive signals for this Skill. Never override a 2D manga/anime subject and divert to the film title sequence Skill just because the user also uses generic terms like "film PV, trailer, teaser".

Build the Brief: the goal is a character/ensemble story reveal, character awakening, battle trailer, worldbuilding showcase or gacha/event promo; record duration, aspect ratio, exact title text, auxiliary assets and `production_route / identity_source / has_valid_image_asset / style_candidates / style_source / style_authority / style_authority_kind / visual_policy / default_editorial_active / dominant_theme_color / accent_color / accent_policy / character_palette_policy / palette_authority / saturation_policy / reference_processing / requires_visual_authority_asset / visual_artifact_type / visual_authority_revision / visual_authority_status / narrative_focus / audio_plan / audio_drive`. Infer or confirm all fields per the Interaction Contract; never recombine them into one omnibus multi-select form.

The following intents leave this Skill:

| User intent | Destination |
| --- | --- |
| Title, cast, Opening Title, Opening Credits or title effects are the main subject | `cinematic-title-sequence` |
| Still-image MAD, lyric text or kinetic typography is the main subject | `h3-visual-design` or the corresponding Skill |
| Music, rap, fashion performance or a music video is the main narrative | `cool-music-video` |
| General motion design MG | `h3-visual-design` or the corresponding Skill |
| Brand tech montage or system visuals are the main subject | `brand-ad` |
| Shot-by-shot breakdown and recreation of a reference video | `video-deconstruct` |
| Live-action ads, 3D anime, long-form story, multiple independent final cuts or cross-video continuity | The corresponding workflow |

If a reference video is used only for rhythm, camera movement, transitions or medium reference for an original anime PV, stay in this Skill and do not inherit its characters, world, brand or text.

## 2. Establish Assets, Identity, Art-Style Source and Color Strategy

1. Use the `media analysis step` to analyze relevant images, video and audio, and first build a candidate Ref Capsule for each asset: `{ id, candidate_roles, contributes, take }`. `candidate_roles` is a set drawn from `subject | scene | style | layout | action | audio`; analysis results cannot substitute for the Style Authority Gate.
2. Character standing art, character images and three-view turnarounds default to high-weight identity references only: lock face, hairstyle, build, costume, accessories, weapons, markings, head count and relationships; the final video need not show every angle, and their own linework, coloring or composition does not automatically grant `style` authority.
3. Scene candidates lock only space and world; style candidates contribute only medium, material, color and motion language; layout candidates contribute only hierarchy, grid, occlusion, slicing and end-card logic; action candidates contribute only action and its relationship to the camera. Only after the user explicitly chooses at the Style Authority Gate does an asset turn from a candidate contribution into the final `style` role.
4. The Style Authority Gate establishes only `style_source`, `visual_policy` and `default_editorial_active`, and does not decide final asset roles or the key-visual form in advance. After palette and reference processing are done, derive `style_authority_kind / requires_visual_authority_asset / visual_artifact_type` uniformly through the decision matrix in `references/visual-inputs.md`; when a visual authority image must be generated, never treat unconverted character assets together with the new artifact as multiple video art-style authorities.

After `style_source` is confirmed, establish the color authority per path:

1. When `default_editorial_active=true`, pass the gates strictly in the order `dominant_theme_color → accent_color|null → accent_policy → palette_authority`. The accent color is not a second main color; the default recommendation is no accent color, enabled only when the narrative needs a single semantic contrast. The user interface shows only actual color directions and purposes, never internal system names.
2. `faithful`, user text directions or standalone style references lock the palette from the confirmed source; override the source only when the user's text explicitly asks for a color change, and do not force black-and-white single theme color.
3. Manage the character's original colors separately from the film-wide editorial palette. `character_palette_policy` is determined by the reference processing answer; extra character colors may stay only within character identity areas and cannot spread to the background, MG, UI or transitions.

The specific pictorial grammar, color budget, character color treatment and visual artifact acceptance for the internal default visual path take `references/visual-inputs.md` as the sole source of truth; this file only decides when to enter that path and which user confirmations must be completed, and does not maintain duplicate visual details.

## 3. Lock the Render Contract and Visual References

First check the current capability summary and prefer an available default video model path. Once the model route is set, build a human-readable Render Contract draft covering approval status, identity and art-style authority, palette, reference asset roles, duration, aspect ratio, sound, prompt budget and final file count, without copying private implementation fields into the document.

- The draft locks `style_source`, `visual_policy`, `default_editorial_active`, `reference_processing`, `style_authority_kind`, `requires_visual_authority_asset`, `visual_artifact_type` and model capabilities. The `generated_asset` path must mark `style_authority=pending / visual_authority_status=pending`, and the actual asset may be written and set to approved only after the user approves the corresponding revision; the `existing_asset` path writes the confirmed asset directly and sets `visual_authority_status=not_applicable / visual_artifact_type=not_applicable`. A locked Render Contract allows no pending fields.
- The internal default visual path must lock `dominant_theme_color`, the nullable `accent_color`, `accent_policy`, `character_palette_policy`, `palette_authority` and `saturation_policy`; choosing no accent color uses the explicit `accent_color=none / accent_policy=none`, not pending. Other art styles mark inapplicable fields as `not_applicable` and lock their source palette. All actually applicable fields must stay unchanged in the visual authority image and the final prompt, but internal field names must never appear in user-facing questions, summaries or prompt headings.
- Execution settings must stay within the range declared by the current capability summary; public delivery constraints and execution settings are kept separately.
- The draft's `reference_slots` records only the planned asset types, order, count, duration limits, existing identity asset paths and anchors yet to be generated; after the key visual/anchors are approved, write the final `roles` and actual paths into the Render Ref Capsule. Before prompt compilation, all slots must be fully locked; candidate roles, unconfirmed styles and assets without a valid slot must never be disguised as participating in generation.
- `prompt_budget` is resolved by a unified priority: current capability summary → this Skill's capability notes for the corresponding model → the conservative fallback in `references/prompt-rules.md`. When neither of the first two exposes a prompt limit, stop before compilation and gather capability evidence; never guess the budget, and never compress ad hoc only after generation fails.
- `final_output_count` is fixed at `1` in this Skill; multiple Panels and Logical Shots are allowed internally, but they do not increase the final file count.
- The Render Contract locks only generation execution conditions and does not replace Storyboard Approval. Even if the contract is locked, `final_video_prompt` must not be compiled as long as the current Storyboard Package has not been saved and approved.

Read `references/visual-inputs.md` and use the single decision matrix to decide whether to reuse an existing authority asset directly or generate a visual authority image of some type, then select actual video references within the modes and slots allowed by the Render Contract draft; never silently drop assets to fit a particular mode. The `generated_asset` path must complete visual authority approval before filling in the single `style_authority`, Render Ref Capsule, actual paths and reference slots; the `existing_asset` path must not fabricate a generated `visual_artifact_type`. Only a locked Render Contract can enter prompt compilation; to change the art-style source, visual form, palette, reference processing, model, mode, sound, asset binding or parameters, return to the corresponding stage per the unified invalidation rules.

When there is no valid image asset that can go directly into the video references, a visual authority image consistent with the current style path must be generated; do not generate directly without an image. When `requires_visual_authority_asset=false`, reuse only assets that are already confirmed and production-ready, and keep the single `style_authority`.
- Only when the user's text explicitly requires a precise opening, precise ending or a frame at a specified time should you passively validate and use a model-supported time-anchoring mode; never proactively introduce, recommend or ask about first-frame, last-frame, first-and-last-frame or keyframe locking, and never steer the user to crop Panels from the storyboard preview as video references.

When a visual authority image must be generated, first query image capabilities, then compile the image prompt per the public Visual Authority Contract in `references/visual-inputs.md` and the current `visual_artifact_type`, and use the `image generation step` to apply the authoritative identity contribution, `style_source`, applicable palette fields, `reference_processing` and pictorial form. The image prompt must distinguish identity that must be preserved, treatment that may be adapted and carrier information that must not be inherited; never use generic phrasing such as "optimize the original image", "keep the original composition" or path-agnostic "generate a promo poster/KV". Generating or overwriting an asset creates a new `visual_authority_revision` and sets `visual_authority_status=pending`.

After generation, first check it with the `media analysis step` against the current `visual_artifact_type`. Every path must keep identity boundaries and remove carrier contamination that should not be inherited; specified-direction and style-fusion paths must hit the chosen style; character redesign must stay within the allowed range of change; the internal default visual path must pass checks for the single theme color budget, accent color budget, pure white/near-white skin tones, hard-edged black shadows, flat color blocks, low-information backgrounds and an animation-screenshot feel, and must not be a mere recolor of the original image or a polished promo poster, three-view turnaround or final storyboard. If it fails, it must not be promoted to `style_authority`; fix the corresponding contract within the same visual stage and regenerate.

After passing the check, place it on the canvas and use a confirmation card offering "continue with the current visual reference / adjust the art-style treatment / adjust the palette / adjust reference image processing / adjust character consistency". After the user approves the current revision, set `visual_authority_status=approved`; when an adjustment is chosen, return to the corresponding production layer rather than rolling every issue back into redoing the poster. Never generate a separate visual reference for each Logical Shot.

After the key visual and anchors are approved, normalize every asset that actually enters video generation into a Render Ref Capsule: `{ id, roles, contributes, take }`. `roles` is a non-empty subset of `subject | scene | style | layout | action | audio`. When `faithful` and no new key visual is generated, the confirmed original character asset may receive `[subject, style]`; when a new key visual is generated, the original character asset keeps only `[subject]` and the approved key visual receives `[style]`; a standalone style asset already absorbed into the key visual is not passed in again as a second video art-style authority. Other assets take on their confirmed scene, layout, action or sound roles, and in the end only one `style_authority` remains. Only after these conversions are done and actual paths are filled in may the Render Contract be set to locked.

## 4. Build Panels, Logical Shots and the Master Timeline

By default, build the semantic storyboard first without generating the nine-panel grid. Each Panel records in `storyboard_review.md` its time point or time range, shot size, subject and action state, foreground/midground/background, camera state, text/graphic events, transition rationale, sound cues and the continuity state inherited from the previous Panel. A Panel is an intermediate production unit, not a standalone video asset, and does not go directly into the video references.

Aggregate completed Panels into Logical Shots. Each Logical Shot records: time range, narrative function, included Panels, start state, main action, end state, camera axis, lighting, environment, transition interface, text state and sound range. Several adjacent Panels can together describe the continuous development of one Logical Shot.

Arrange all Logical Shots on a single Master Timeline. The narrative may follow a "hook → subject/space establishment → action or emotional development → climax → stable end card" arc, but do not apply preset genre templates; the structure must come from the user's goal and the assets.

Complete the Storyboard Package in this fixed order:

1. Use `canvas write` to create or overwrite the same `storyboard_review.md`, writing the complete Brief, asset contributions, `style_source → style_authority`, `visual_artifact_type`, palette authority, saturation policy, reference image processing, sound plan, all Panels, Logical Shot groupings and a gap-free Master Timeline.
2. Confirm that the complete `storyboard_review.md` is visible on the canvas; never use `final_video_prompt.md` as the storyboard document.
3. Form a new `storyboard_revision` from the current storyboard text node and its semantic content, and set `storyboard_status=pending`. If no nine-panel grid has been generated yet, record `preview_revision=none`.
4. Invoke the storyboard confirmation card offering "approve storyboard and generate / view the nine-panel storyboard preview / adjust narrative and pacing / adjust characters and action / adjust visuals and sound". Storyboard Approval binds the current `storyboard_revision`, the locked Render Contract and, if present, the `preview_revision`; when the user asks for adjustments, overwrite the storyboard artifacts, create a new revision and wait for approval again.

Only when the user chooses "view the nine-panel storyboard preview" is a nine-panel grid derived from the current semantic storyboard, with the node named `"Project Name" Nine-Panel Storyboard Preview`, and state clearly: "The nine-panel grid is for confirming shot order, action beats and composition direction; once approved, its executable composition and action information will be translated into the video prompt, but the grid image itself will not be used as a video reference. Characters and art style in the final cut stay consistent with the approved visual authority, while motion and shot transitions are generated according to the master timeline." After the preview lands on the canvas, record the new `preview_revision`, keep `storyboard_status=pending` and immediately return to the same storyboard confirmation card. When the user asks to change the preview content, first modify the corresponding Panel, Logical Shot or Master Timeline to form a new `storyboard_revision`, then re-derive the preview from the new semantic storyboard; never edit only the preview image. Regenerating the nine-panel grid produces a new `preview_revision`, invalidates the old Storyboard Approval and sets `prompt_status` to `pending`.

The storyboard confirmation card is the endpoint of this stage. Until a valid approval bound to the current revision is obtained, do not enter the prompt compilation stage, do not create or overwrite `final_video_prompt.md`, and never treat plain replies such as "storyboard generated" or "compiling the prompt next" as default approval.

## 5. Compile and Preflight from the Approved Storyboard Package

Before entering this stage, verify: `storyboard_status=approved`; the `storyboard_revision` bound by Storyboard Approval matches the current semantic storyboard on the canvas; when a nine-panel grid exists, the bound `preview_revision` matches the canvas preview; the Render Contract is locked. If any required condition fails, return to stage 4 and do not create the prompt. After verification, read `references/prompt-rules.md` and `references/audio-direction.md`, compile the single `final_video_prompt` from the approved Storyboard Package, and respect the Render Contract's `prompt_budget` from the start; never write an unlimited-length version first and compress only after generation fails. The prompt contains, in order:

1. Duration, aspect ratio, mode and the single final video goal;
2. Asset references and the positive contribution boundaries of each Ref Capsule;
3. Continuity locks for characters, scenes, the single art-style authority, visual artifact form, palette authority, saturation policy, reference processing and text;
4. When a nine-panel grid exists, translate its composition, action phases, shot sizes and shot transitions that match the semantic storyboard into "storyboard sequence constraints"; do not write image reference paths or create image slots;
5. The start state, action, end state and hand-off to the next segment for every Logical Shot in the Master Timeline;
6. The real reference relationships for the user's original text, graphic treatments, native sound or confirmed audio;
7. The final end card and a stable hold.

Panels do not map one-to-one to prompt chapters and are not mechanically copied frame by frame into the prompt; Logical Shots are the time chapters within the prompt. The nine-panel grid only supplements composition and action phases consistent with the approved semantic storyboard and must not add, remove or rewrite shot functions; on conflict, stop compiling and return to the storyboard stage to reconcile. Motion must be written as observable camera paths, subject actions, layer changes, physical transitions and sound events, never replaced by words like "cinematic, stunning, smooth" in place of change over time.

The document title, chapter headings, Logical Shot narrative names and body text of `final_video_prompt` all use the runtime-injected `working_language`; model IDs, mode names, asset labels, file paths and the user's exact text stay in the original. The prompt must keep the semantic chapter order and Logical Shot sections prescribed by `references/prompt-rules.md` and must never be compressed into a single plain paragraph or chat summary.

Complete the executable compilation in this order:

1. Compile the candidate prompt and use `canvas write` to create or overwrite the same `final_video_prompt.md` document node; its body must match, character for character, the prompt about to be issued for generation.
2. Validate precisely against the Render Contract's `prompt_budget` using the final prompt's actual character count.
3. When over budget, follow the deterministic convergence order in `references/prompt-rules.md` to remove repeated identity, repeated art style, repeated negatives and shot descriptions that add no new information, overwrite the same document and recount; never sacrifice timeline coverage, action causality, asset binding or sound events.
4. Run the unified Preflight on the same prompt and Render Contract: Style Authority Gate, single art-style and color authority, prompt length, current model parameter whitelist, model and mode, final asset roles, slots/count/duration, real paths, audio plan, duration, aspect ratio, resolution, final file count and unresolved placeholders.
5. Any failure returns to the corresponding contract, storyboard or prompt compilation stage for correction, without creating a Render Attempt. When everything passes, set `prompt_status=approved` and issue the generation instruction directly.

After prompt compilation and before the generation instruction, if the user proactively asks for changes, first determine whether they alter the approved storyboard semantics: changes to shots, time ranges, narrative functions, action, transitions, composition, sound events or the ending state return to stage 4, create a new `storyboard_revision` and must pass the storyboard gate again; wording compression, valid parameters, or model or reference slot corrections that do not alter storyboard semantics update the Render Contract or the same `final_video_prompt.md` directly, then Preflight is rerun and the generation instruction proceeds.

## 6. Create, Review and Repair the Render Attempt

Only when `storyboard_status=approved`, `prompt_status=approved` and Storyboard Approval still binds the current artifacts does the approved Render Contract and `final_video_prompt.md` become an immutable execution brief entering one video generation. The execution layer first confirms the brief still satisfies the contract, then submits the character-identical prompt, asset order and settings; never summarize, translate, rewrite, compress, add settings, switch models, change asset bindings, flatten the Markdown structure or split Logical Shots into separate video jobs.

Failures flow back by production stage:

1. Invalid parameters, length, mode, assets or paths found before submission: return to the Render Contract / prompt compilation stage, without creating a Render Attempt or starting generation.
2. A fix that requires changing the art-style authority, visual artifact form, palette, reference processing or saturation: return to the corresponding Style Authority Gate, palette or reference processing confirmation, regenerate the visual authority image as needed, then update the Master Timeline, Render Contract, prompt, Preflight and affected generation gates.
3. A fix that changes shots, timeline, action, transitions, composition, sound events or the ending state: return to the Storyboard Package, create a new revision and pass the storyboard gate again before recompiling the prompt; when only wording, parameters, model or reference slots that do not affect storyboard semantics change, the main Agent updates the contract and the same prompt document, reruns Preflight and continues execution.
4. Generation succeeded but character, art style, action, pacing, sound or transition quality is unacceptable, without changing approved authorities: enter the full regeneration flow below.

No failure may be worked around by silently removing parameters, compressing the prompt ad hoc, swapping assets or switching models and then continuing; nor may it bypass reconfirmation with automatic retries.

After generation, use the `media analysis step` to check character identity, silhouette, consistency with the approved `style_authority`, `palette_authority` and `saturation_policy`, the internal default visual path's theme/accent color budget and character color policy, action readability, text, shot hand-offs, transitions, pacing, sound relationships, the final hold and anomalous artifacts.

The default repair strategy is full regeneration:

1. Locate the failure point in the Master Timeline.
2. Modify the corresponding Panel, Logical Shot, continuity lock or timeline instruction, and overwrite the Storyboard Package.
3. Create a new `storyboard_revision` and pass the storyboard gate again.
4. Recompile the complete `final_video_prompt` from the approved storyboard; if execution conditions changed, update the Render Contract too.
5. Rerun the unified Preflight and, once it passes, issue the generation instruction directly.
6. Create a new complete Render Attempt, re-review the complete video, and replace the old candidate with the passing one.

Do not generate partial video patches, do not splice repaired shots back into the old video, do not repeat a failed call unchanged, and do not silently switch models or drop reference assets.

## 7. Finalization and Delivery

Verify duration, aspect ratio, final file count, character continuity, the single art-style authority, visual artifact form, palette authority and saturation policy, the internal default visual path's color budget, text accuracy, action completion, Logical Shot hand-offs, sound source and the final hold. Do not make subtitles unless the user explicitly asks.

Export only one final video. The nine-panel storyboard preview, visual authority image, title cards or final prompt are delivered as auxiliary assets only on user request. The final reply provides the final cut path or canvas artifact, duration/aspect ratio, a summary of reference asset contributions, the sound source and one actionable suggestion for the next round of refinement.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution or redistribution is prohibited.
