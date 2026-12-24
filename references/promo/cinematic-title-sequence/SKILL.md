---
name: omniailab-promo-cinematic-title-sequence
description: Film and Series Openers (Title Sequences) — one direction of the promo line: 15-second film or series openers, title sequences, cast sequences and concept trailers.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Place in this skill**: 15-second film or series openers, title sequences, cast sequences and concept trailers. Handed in by the **promo-line master dispatcher** `references/PROMO SKILL.md` once it routes the brief to this direction.
> **Generation path**: After the prompt is compiled, always generate the video in the **OmniAiLab canvas** with **MiniMax H3**; image and asset prompts still follow the main-line hierarchy (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the backbone**: This file is the direction-level rulebook for the promo line. It **does not change the P0→P6 backbone or its confirmation gates**; for assets, performance, emotion, blocking and optics, call the corresponding main-line layers as usual.
> **Pause points**: assets and text confirmation → direction and style confirmation → prompt confirmation → generation → acceptance review. Wait for the creator's confirmation at every step before continuing; **never run it all in one pass**.
> **Trigger words**: film opener / title sequence / opening titles / cast sequence / film trailer / series trailer / concept trailer

# Film and Series Openers (Title Sequences)

Compile the user-confirmed film plan, exact text, type system, shots, transitions, visible effects and a complete 15-second score into one English-language prompt ready to submit to MiniMax H3. Default settings: `MiniMax H3 | 15 s | 16:9 | 2K | 24fps | synced music and ambience | bilingual Chinese-English on-screen text`.

Assets are optional. Without assets you may propose original fictional characters, worlds, cast and titles, but all original content must first go into a text proposal for the user to confirm; never allude to real celebrities, existing films, existing characters or protected brands.

## 1. Mandatory Flow States

Every new task must follow this state machine; nothing the user has not decided may skip a level:

```text
TRAILER_FLOW_STATE=awaiting_scope
→ returned_to_main_agent (user chooses longer than 15 s)
or → awaiting_design (user chooses a single 15 s piece)
→ awaiting_reference_scope (when reference images exist)
→ awaiting_reference_scope_custom (only when custom scope is chosen and not yet specified)
→ awaiting_proposal_confirmation
→ ready_to_compile
→ ready_to_dispatch
```

First judge the scope from the user's current request, then decide whether to ask Gate 1: for a single finished 15-second piece, record `scope_confirmed=true` directly and enter `awaiting_design`; for longer than 15 seconds or a multi-segment full trailer, return directly to the main Agent; when the scope is missing, vague or contradictory, enter Gate 1. Primary style, reference image use and the film plan are still handled by their own Gates. Redos, style changes or revisions within the same task may reuse the scope, language, text mode and asset use already explicitly confirmed.

If the confirmation card is rejected, cancelled, errors out, returns nothing or returns an unparseable value, stay in the current `awaiting_*` state and stop. Do not guess defaults, do not go on to write the final prompt, and do not use `video generation`.

## 2. Gate 1: Scope Routing

When `TRAILER_FLOW_STATE=awaiting_scope`, first use any scope already explicit in the current request, per Section 1. Only when the scope is still missing, vague or contradictory, use the following scope-only confirmation card verbatim:

```text
header: Deliverable scope
Confirmation card: Should we first make one finished 15-second piece, or a full trailer longer than 15 seconds made of multiple segments?
options:
- Single 15-second piece (recommended) | One H3 generation containing multiple shots, exact text and a complete score, delivered as one finished piece.
- Longer than 15 s / multi-segment full trailer | Exit this Skill and return to the main Agent to plan multi-segment generation, editing and assembly.
```

- If `Longer than 15 s / multi-segment full trailer` is chosen: set `TRAILER_FLOW_STATE=returned_to_main_agent`, tell the user clearly that the main Agent will continue the planning, then exit this Skill; do not go on to ask about style, language or text, or start H3 generation.
- If `Single 15-second piece` is chosen: record `scope_confirmed=true`, set `TRAILER_FLOW_STATE=awaiting_design` and enter Gate 2.

## 3. Gate 2: Three Fixed Design Questions

When `TRAILER_FLOW_STATE=awaiting_design`, submit the following three questions together in one confirmation-card flow; do not rename them, add or remove top-level styles, or improvise new meanings for the options.

If the user's input already contains a clear art style, medium or period look outside the four categories, do not add it as a fifth style and do not add a Reference. Based on how the main image is constructed, pick the one of the four whose production mechanism is closest, and before Gate 2 give a short plain-text note with the recommendation:

```text
The "[user's exact words]" you described has no dedicated style entry yet; the closest existing one is "[one of the four]". I suggest keeping its [shot / 2D or spatial organization / text lockup / music structure] and adapting the imagery to the [art qualities] you asked for; please confirm below whether to use this primary style.
```

If there is no close match, say plainly "there is no exact match", and still recommend only the single existing style best suited as a structural template, without listing alternatives. This recommendation does not answer for the user; Gate 2 must still appear. The names, order and descriptions of the four primary styles stay fixed; only place `(recommended)` on the current recommendation: with no extra style request, recommend Cinematic Narrative; with a clear style request, place it on the closest match.

```text
question 1
header: Primary style
Confirmation card: Which primary visual vehicle should this 15-second opener or trailer use?
options (fixed order; place the "recommended" tag only on the current recommendation):
- Cinematic Narrative | A live-action or photoreal film world driven by character action; text enters real negative space such as sky, walls, roads or car windows.
- Live-Action Motion Graphics Composite | Real people and cities/architecture are kept; multiple windows, kinetic type, glass refraction, line particles and spatial titles carry the main rhythm.
- Constructed-World VFX | Impossible physics, miniatures or abstract space become the protagonist; giant anomalies, particle media and epic type form the spectacle.
- Editorial Collage Package | Paper, photos, paper cut-outs, magazines, diaries, maps or film strips form dense animated layouts that resolve into a film poster.

question 2
header: Screen language
Confirmation card: What language should the title, character cards and credits use?
options:
- Bilingual Chinese-English (recommended) | Chinese carries the primary information, English the secondary layer; each script is designed separately and they share layout relationships.
- English only | All readable titles, character cards and credits use English only.

question 3
header: Text content
Confirmation card: What exact text should appear in this finished 15-second piece?
options:
- Basic film cast (recommended) | Title, director card, and name cards for 2–3 lead characters; each name card has a main title and a subtitle such as role / English name / STARRING.
- Basic cast + one story hook | Adds one short line, directly tied to the visible story, on top of the basic film cast.
- User-defined exact text | The user supplies title, names, roles, credits or lines; until complete, only produce a proposal, no generation instructions.
```

Once all three answers are valid, record:

```text
design_confirmed=true
PRIMARY_STYLE=[one of four]
SCREEN_LANGUAGE=bilingual_cn_en | english_only
TEXT_CONTENT_MODE=basic_cast | basic_cast_plus_hook | user_exact
```

If the user's confirmed request includes an art style not covered by existing References, immediately produce an `AD_HOC_STYLE_SUMMARY` that serves only the current task; never save it as a new style or new Reference:

```text
AD_HOC_STYLE_SUMMARY
user_style_exact=[user's exact words]
template_style=[the one of four the user confirmed]
visual_traits=[canvas/materials; line/form; color/light; composition/space]
motion_traits=[how the subject moves; how the camera moves; how transitions carry over]
title_traits=[the title's letterforms, material, position and reveal method]
audio_traits=[musical character, 2–4 timbre anchors, ambient/action sound]
avoid=[the art styles, materials, filters or technical effects most likely to be mis-generated and that conflict with the user's request]
```

The summary must turn the style name into concrete traits H3 can see and hear; do not just repeat "Chinese style, retro, premium, artistic". Existing References continue to supply prompt structure, rhythm, shots, transitions, type hierarchy and music completeness; `AD_HOC_STYLE_SUMMARY` only governs the current project's surface look and exclusions. If the user switches primary style, re-summarize against the new template.

- One or more reference images exist: set `TRAILER_FLOW_STATE=awaiting_reference_scope` and enter Gate 3.
- No reference images: record `REFERENCE_SCOPE_MODE=not_used / reference_scope_confirmed=true / SEQUENCE_MODE=multi_scene` and set `TRAILER_FLOW_STATE=awaiting_proposal_confirmation`.

## 3A. Gate 3: Reference Image Use

Whenever the current task has reference images, when `TRAILER_FLOW_STATE=awaiting_reference_scope` you must use one separate confirmation card; do not choose for the user based on image content, the user saying "use it as reference", or historical defaults. Use verbatim:

```text
header: Reference image use
Confirmation card: How tightly should the reference images constrain this piece?
options:
- Reference characters and grade (recommended) | Lock character identity, wardrobe, color, lighting and film texture; the original environment is used only as one scene in the piece, and other scenes actively branch out within the same world.
- Strictly reference the original location and characters | The whole piece uses only the characters and the same location in the reference; no new locations. Shot size, camera position, action, lighting and effects may change.
- Custom reference scope | You specify which of characters, wardrobe, props, location, color and composition must be kept and which may branch out.
```

- If `Reference characters and grade` is chosen: record `REFERENCE_SCOPE_MODE=identity_grade_one_scene / reference_scope_confirmed=true / SEQUENCE_MODE=multi_scene`. Character identity, main wardrobe features and color grade may run throughout; the original environment must map to one explicit scene used only once in the piece, with at least two other distinct locations/action conditions branching out; the original blocking and composition are not locked automatically.
- If `Strictly reference the original location and characters` is chosen: record `REFERENCE_SCOPE_MODE=strict_same_scene_people / reference_scope_confirmed=true / SEQUENCE_MODE=single_scene_locked_reference / single_scene_user_confirmed=true`. Do not add locations or replace characters, but at least three distinguishable states must be built through different action phases, shot sizes, camera positions, foreground/midground/background, lighting and motivated effects; a still image must not just get a 15-second slow push-in.
- If `Custom reference scope` is chosen: record `REFERENCE_SCOPE_MODE=user_defined`, set `TRAILER_FLOW_STATE=awaiting_reference_scope_custom`, ask the user in plain text to state the `locked / may branch` scope for characters, wardrobe, props, location, color and composition item by item, and stop. After receiving a clear scope, restate the mapping first, record `reference_scope_confirmed=true`, then set `SEQUENCE_MODE=multi_scene | single_scene_locked_reference` depending on whether new locations are allowed.

If reference images are uploaded, replaced or added only after Gate 2, you must enter or return to Gate 3; after any change in reference scope, the story proposal must be redone. Once Gate 3 passes, set `TRAILER_FLOW_STATE=awaiting_proposal_confirmation`.

## 4. Proposal First, Then Generation

Only after `reference_scope_confirmed=true` may you enter `awaiting_proposal_confirmation`. At this stage do not call a confirmation card and do not generate the final H3 prompt. Before writing the proposal, determine `OUTPUT_MODE` and the primary route per Section 5, and immediately read:

1. [case-calibration-matrix.md](references/case-calibration-matrix.md)
2. The one Reference for the chosen primary style
3. [cinematography-and-transitions.md](references/cinematography-and-transitions.md)

Choose a single `primary_calibration` from the validated cases, then write asset roles, scene expansion, character action and transition landings into the proposal. Never draft a single-scene plan from one reference image and only read the cases and transition library after the user confirms. How the reference image enters the piece is governed only by Gate 3: by default it is used once as one scene, not automatically placed at the opening, the ending or throughout; only strict original-location mode allows the whole piece to stay in one location.

When an `AD_HOC_STYLE_SUMMARY` exists, add a `Style adaptation` item at the top of the proposal: state which existing template is recommended, the core visible traits from the ad-hoc summary, and which conflicting effects are explicitly excluded. What the user confirms is the combination "existing template structure + current task style summary", not a new style.

Then give the user a short, concrete proposal in plain chat text. It must include:

1. `Asset use`: for each image, state the Gate 3 choice, the visible anchors to keep and the allowed range of expansion. Default mode must state which one and only one scene the original environment lands in and which other locations branch out; strict mode must state explicitly that no locations are added; custom mode restates the user's boundaries item by item.
2. `15-second story/opener plan`: in chronological order, state the subject, the trigger or character objective, the action, the escalation and the ending beat; an Opening Title also states what action introduces each character.
3. `All exact on-screen text`: list Chinese, English, capitalization, line breaks and order of appearance card by card; with no story hook, do not force in a line.
4. `Text hierarchy`: state the main title, subtitle and Utility for each card; character cards by default use the name as the primary layer and the English name, role or `STARRING` as the secondary layer.
5. `Type direction`: describe the skeletal contrast and main materials of Display A, Display B and Utility, not just "premium, cinematic, modern".
6. `Scene expansion and transition landings`: `multi_scene` lists at least 3 instantly distinguishable locations/layouts with action/effect conditions, where by default the reference environment occupies only one scene and at least two are new locations; list at least 2 chains of "visible source in the outgoing shot → cut point → carried-over element → new landing in the incoming shot". `single_scene_locked_reference` instead lists at least 3 action/scale/lighting states within the same location and 2 internal transitions. This counts action conditions, not a mandatory shot count.
7. `Camera and transition motifs`: list 2–4 committed techniques that run through the piece, such as lateral tracking, match on action, foreground wipes, shape matches and sound bridges; do not list alternatives.

Every "new scene" in the proposal must change location/layout together with at least one of: character objective, action outcome, world scale or effect state. On the same seaside promenade, changing shot size, continuing to walk, continuing to hold a look or only changing the sky color does not count as multi-scene expansion; these are used as internal states of one scene only when the user explicitly chose strict original location.

Titles, character names, director names, roles, story and lines proposed by the Agent are all labelled "original proposal". The user may change any item. If in one message the user gives a single exact-text replacement and explicitly asks to "continue", "start", "generate" or "generate the instructions", sync the new text across the whole proposal, `TITLE_BIBLE` and `TEXT LEDGER`, record `proposal_confirmed=true` and go straight to `ready_to_compile`. When a change affects story, primary style, reference image use or the overall text layout, show the updated proposal and stay in `awaiting_proposal_confirmation`.

For other proposal changes, only after the user explicitly says "confirm", "OK, start generating", "generate it like this" or "start generating the instructions" record `proposal_confirmed=true` and set `TRAILER_FLOW_STATE=ready_to_compile`. Silence, questions, partial approval, confirmation-card failure or "let me look first" keep the proposal pending.

## 5. Output Mode and the Four Routes

Choose exactly one `OUTPUT_MODE`:

| Mode | Trigger | Core goal |
| --- | --- | --- |
| `opening_title` | Opener, cast, Opening Title, Opening Credits, Title Sequence, actor-name PV | The film world and visual identity come first; cast, type, spatial relationships and the final title form a complete title sequence |
| `single_clip_trailer` | Trailer, concept trailer, teaser trailer, teaser, trailer | Causal story and selling points come first; the audience can follow the subject, change, action, escalation and the unresolved question |

Choose the single primary route from Gate 2's fixed style:

| Primary style | Route | Required reading |
| --- | --- | --- |
| Cinematic Narrative | `cinematic_narrative` | [cinematic-narrative.md](references/cinematic-narrative.md) |
| Live-Action Motion Graphics Composite | `live_action_graphics` | [live-action-graphics.md](references/live-action-graphics.md) |
| Constructed-World VFX | `constructed_world_vfx` | [constructed-world-vfx.md](references/constructed-world-vfx.md) |
| Editorial Collage Package | `editorial_collage` | [editorial-collage.md](references/editorial-collage.md) |

Genre words cannot override the primary route. When switching styles, hard-lock only the premise the user actually supplied, `user_exact` text, uploaded identity/brand assets and rights boundaries; scenes, palette, type, shots, transitions and music the Agent invented are rebuilt for the new route, and the proposal is resent for confirmation.

## 6. Assets and Confirmed Facts

When attachments are detected, first use the `media analysis step` to analyze content, shots, text, color and sound read-only. The media analysis request must extract only verifiable facts: character identity and wardrobe, location elements, palette, lighting, existing text, compositional hierarchy and visible action. Do not let the analyzer decide the reference scope or design slow push-ins / lateral moves / single-scene extensions for the whole piece, and do not treat its creative suggestions as confirmed facts. Reference scope is decided only by Gate 3.

Reference images take on roles bound by the Gate 3 preset, never a vague "reference everything": default mode allows three contributions, `character identity/wardrobe + color grade + one scene`, but forbids locking composition for the whole piece; strict mode locks the characters and one location; custom mode uses only the user's allowlist. Video and audio still get exactly one `primary_role`: `motion` or `audio_rhythm`, with one secondary contribution recordable. The prompt uses `@image1/@video1/@audio1`, never local paths.

Under `identity_grade_one_scene`, even if the still looks like a complete poster, character identity, main wardrobe features, palette and lighting texture may run throughout, but the original environment, blocking and composition land only in the one scene designated in the story plan; other scenes keep the same characters and grade while changing location and action conditions. Only under `strict_same_scene_people` are the original location and characters locked for the whole piece; `user_defined` follows the user's item-by-item allowlist strictly.

Internally log the output mode, assets, reference scope, confirmed premise, identity anchors, style evidence, exact text, screen language and audio reference; also record the reference mode, locked anchors, allowed range of expansion, the reference scene and how it is used, and whether composition is locked.

Without assets, use only the user-confirmed original plan. After confirmation, never add characters, romance, partings, old letters, secrets, disasters, time spans, place names, numbers or heavy backstory on the fly.

## 7. Text Content Follows the Selection

- `basic_cast`: 1 title, 1 director card, 2–3 lead character name cards; no required number of story lines.
- `basic_cast_plus_hook`: on top of `basic_cast`, add only 1 confirmed story hook that the image can verify.
- `user_exact`: use only the user-confirmed exact text; if it is not enough for the cast structure the user asked for, return to the proposal stage to fill the gaps instead of guessing.

Every name card uses a main and a subtitle: the primary layer is the name; the secondary layer is one or two confirmed items from English name, role and `STARRING`. The director card likewise separates the name as the primary layer from `DIRECTED BY / Director (Chinese label)` as the secondary layer. The final title card adds no character names.

Internally build a `TITLE_BIBLE` and a `TEXT LEDGER` that lock Chinese, English, capitalization, line breaks, character, order of appearance and source verbatim. The default bilingual mode is a Chinese primary layer plus English secondary layer within the same semantic group; English only keeps just the English. Any readable text not in the confirmed proposal must not enter the prompt.

## 8. Reference Reading Discipline

In `awaiting_proposal_confirmation`, before writing the proposal, read:

1. [case-calibration-matrix.md](references/case-calibration-matrix.md)
2. The one Reference for the chosen primary style
3. [cinematography-and-transitions.md](references/cinematography-and-transitions.md)

After the user confirms and the flow enters `ready_to_compile`, read:

1. [h3-prompt-contract.md](references/h3-prompt-contract.md)
2. [typography-and-credits.md](references/typography-and-credits.md)

Within the same task, reuse what was already read if files have not changed. After the user changes style or plan, read only the style Reference that changed, but the proposal must be reconfirmed.

## 9. Hard Compile Gate for Type and Camera

The final prompt must fully expand the `TYPE PROGRAM`; it cannot just say "premium, clean, modern, cinematic type":

```text
Display A / Display B / Utility / Marks
→ each one's skeleton, width, weight, tracking, terminals/strokes, counters, material, color, scale, spatial position, motion process
→ every exact text card maps to exactly one type role
→ scale ladder / COLOR SCRIPT / GRAPHIC KIT / SPACE BINDING / motion cue
```

Every text card states `trigger → build/reveal → complete → reading hold → one response → exit or carry-over`. Display A, Display B and Utility contrast on at least two visible features; Utility is not a scaled-down Display A.

Every main shot must be completed internally and converted into natural English in the final prompt:

```text
camera_origin | size_and_lens | path_axis | foreground_pass | subject_action | endpoint | story_gain | transition_source | cut_point | inherited_item | next_landing
```

Each shot gets exactly one main move. If the final prompt contains undecided camera options such as "truck or slow push-in, can use, optional, suggested, for example, or similar methods", `camera_plan_complete=false` and generation instructions are forbidden. The piece must cover at least three of these camera functions: establishing reveal, action follow, evidence close-in, scale release; and commit to 2–3 categories among match on action, shape match, foreground wipe and sound bridge.

Complete the `TRANSITION SCORE` while compiling the camera plan, with no separate validation pass. Set `transition_plan_complete=true` only when 2–3 committed transition categories are actually written into the piece and at least two cross-shot transitions explicitly state `visible source → wipe/action cut point → element carried into the next shot → new location / new action condition / new subject / new title space`. Only changing shot size against the same background, continuing to walk or continuing a look does not count as a valid transition; merely listing technique names such as "foreground wipe, match on action" does not count either.

## 10. Compile, Validate and Lock the Generation Instructions

1. Confirm MiniMax H3's valid durations, aspect ratios, audio and reference asset limits from the latest capability summary.
2. Reuse the asset `reference_scope`, single `primary_calibration`, `SEQUENCE_MODE` and single parent template already locked before the proposal; inherit the validated prompt structure, cinematography, type relationships, effects chain, transition seeds and music completeness of the matching case. If an `AD_HOC_STYLE_SUMMARY` exists, fill its visible traits and exclusions into the same template, without starting a separate prompt or adding a Reference, and never let the case's default surface style override the user's own words. Never choose the calibration for the first time only after the user confirms, and never shrink a multi-scene plan back to a single reference-image scene.
3. Write the English `final_h3_prompt` according to [h3-prompt-contract.md](references/h3-prompt-contract.md). The final prompt keeps only natural language that H3 can directly see, hear and execute.
4. Hard range `5000–7000` characters, target `5600–6500`. Count once after the first draft; if out of range, allow exactly one deterministic trim and count once more. No third count, no back-and-forth rewriting, no live-reporting the count to the user.
5. Before issuing generation instructions, the following internal results must be explicitly obtained:

```text
scope_confirmed=true
design_confirmed=true
reference_scope_confirmed=true
proposal_confirmed=true
prompt_length=5000..7000
type_program_complete=true
camera_plan_complete=true
transition_plan_complete=true
TRAILER_FLOW_STATE=ready_to_dispatch
```

If any item fails: stay in or return to the corresponding state and say which item is missing; do not enter video generation. This check is a mandatory precondition for video generation and is not waived because the user is pushing, because the executor accepts short prompts, or because the previous generation succeeded.

6. Keep a generation-instruction check record inside this Skill: the seven confirmation/compile states must be true; record the single `primary_calibration`, the reference scope and sequence mode, the reference scene and how it is used, and the distinguishable visual conditions and transition landings from the proposal. In default mode, if the reference environment is not explicitly mapped to a single scene, recurs in the piece, or there are fewer than two new branching locations; or in strict original-location mode, if the user did not actively choose it: stay in `ready_to_compile` and stop, without issuing generation instructions.
7. Show the single locked prompt in full and go directly into video generation in the same assistant turn; do not translate, compress or rewrite it via a second writer, summary file or temporary file.
8. The model, duration, aspect ratio, resolution, native audio choice and asset order in the proposal stay unchanged between confirmation and execution.
9. If execution validation fails, only fill in the missing capability information and resend with the character-identical prompt, asset order and settings; do not remove internal proof items, fake success or switch to another route to get around it. During generation, tell the user clearly: "The generation instructions are issued; generating now."
10. When finished, check the actual model, resolution, duration, aspect ratio, audio and asset bindings before delivering the finished piece.

## 11. Final Hard Quality Gate

- When the user already stated a single 15-second piece or longer than 15 seconds, was that scope adopted directly? When the scope was missing, vague or contradictory, did Gate 1 actually appear? When longer than 15 seconds was chosen, did the flow return to the main Agent immediately?
- Did Gate 2 present the fixed four styles, bilingual/English, and the three text-content options all at once?
- When the user proposed a style outside the four, was a note given first recommending only the single closest existing style? Was a concrete task-specific style summary produced and then the existing prompt template used, without adding a style or Reference?
- With reference images, did Gate 3 actually appear? Were the default, strict and custom scopes executed as the user chose?
- Did the proposal with the story and all exact text pass the original confirmation, or was the user's explicit "change one text item and continue" instruction confirmed?
- Did the default reference lock only characters/wardrobe/grade and occupy only one scene, while explicitly branching to at least two new locations? Was strict mode truly chosen by the user? Were custom boundaries applied item by item?
- Does the on-screen text follow `TEXT_CONTENT_MODE` strictly, with no story lines, numbers, place names or relationships forced in for density?
- Does every character card have a name primary layer and a role/English name/`STARRING` secondary layer?
- Is Cinematic Narrative judged by complete performance and meaningful scene changes, without a mandatory shot count? Do the other three routes have at least 5 distinguishable environments/scales/layouts? Are there 4–6 main effects and 8–14 supporting effects?
- Are the TYPE PROGRAM, three-step scale ladder, color script, graphic kit, space binding and per-card motion process fully expanded?
- Does each shot have exactly one committed camera move, with origin, path, foreground, action, endpoint, story gain and transition landing written out?
- Do at least two cross-shot transitions state source, cut point, carried-over element and new landing, and truly enter a new location, new action condition, new subject or title space, rather than changing shot size against the same background?
- Does the generation-instruction check record match the proposal item by item? When it did not, did the flow really stop inside the Skill without starting generation?
- Does the music lock only style, mood, 2–4 timbre anchors and a complete energy arc, letting H3 compose on its own, while having an opening motif, build, climax and a clear ending?
- Was `final_h3_prompt` counted at most twice, within 5000–7000, and is it the same string as the one actually executed?

## 12. Delivery Boundaries

This Skill only generates the current single 15-second finished piece. It does not create a phased execution plan, does not enter downstream workers, does not auto-generate more versions, does not auto-edit long-form cuts, and does not auto-restart Electron. Tasks longer than 15 seconds return to the main Agent; redos of the same 15-second task reuse the confirmed Gates. When the user explicitly says "change one text item and continue", execute directly; when story, primary style, reference image use or overall text layout changes, return to proposal confirmation.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
