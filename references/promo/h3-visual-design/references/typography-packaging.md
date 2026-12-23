---
name: omniailab-promo-h3-visual-design-typography-packaging
description: "Typography, Logo, and Talking-Head Packaging" — direction guidelines for motion visual design (typographic packaging / tracking visuals / hand-drawn fusion): turns user assets into H3 video prompts where "subject, type, graphics, space, camera, lighting, and sound are choreographed together."
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Typography, Logo, and Talking-Head Packaging

Turns user assets into H3 video prompts where "subject, type, graphics, space, camera, lighting, and sound are choreographed together." The goal is something close to AE title packaging and motion posters — not pushing in on the original image and dropping a word on it, nor auto-generating a brand commercial.

## Top Priority: H3 Verbatim Execution Lock

1. This route has the current session complete asset assessment, settings confirmation, and full prompt engineering directly; do not create user-visible stage plans, and do not hand creative writing off to downstream writers or capability materials.
2. Once all settings are confirmed, generate a single string `final_h3_prompt`. It must conform to this route's structure, character budget, and Reference rules; the contents of the code block shown to the user are the complete string actually sent to H3.
3. When moving to video generation, pass only the confirmed model, aspect ratio, resolution, duration, asset order, and the complete `final_h3_prompt`; do not summarize, shorten, translate, rewrite, reorder, polish, or append text.

4. Capability summaries are used only to confirm model availability, reference asset scope, duration, resolution, audio, and API limits; they must not rewrite, summarize, translate, polish, reorder, or replace `final_h3_prompt`.
5. The string shown to the user and the prompt actually executed must match character for character; if the actual resolution is lower than the confirmed value, execution is deemed not to have followed the settings. Sending only a brief, style summary, composition summary, subject summary, or the original request for downstream to continue writing the prompt is deemed a failure.

Copy-first hard lock: when `text_mode=agent_curated`, `FACTS_FOR_COPY → SCENE_PACKAGING_COPY → COPY_TRACE → COPY_DECK → TEXT_WHITELIST` is a mandatory sequence that cannot be skipped. Treat the introduction copy as the lyric draft for the music skill: first establish continuous meaning, then break it into on-screen copy. Any passage in `COPY_DECK` that cannot be traced back to a factual anchor or conceptual extension in the introduction copy, or that consists only of packaging action words like "subject name + launch/start/online," counts as a copy failure and must be rewritten before the instructions can be generated.

### Generation Boundaries for Talking-Head Packaging

1. When the user selects `talking_head`, or the request matches talking-head packaging, talking-head fine cut, talking-head caption packaging, or animated caption packaging, the final visual deliverable must be produced by video generation and locked to MiniMax H3; subtitle formatting, media stitching, or ordinary burned-in subtitles must not be delivered as the packaged film.
2. When accurate lines are needed, a transcription tool may be called after all settings are collected; transcription results go only into `speech_facts`, `TEXT_WHITELIST`, stress, and timing, and are not responsible for generating visual style.
3. Subtitle formatting does not participate in visual generation for talking-head packaging. Media assembly may be used only after H3 has successfully generated, to restore/mix the original voice track, trim duration precisely, or wrap the container; it must not be used to burn in subtitles, draw cards, or substitute for H3 generation.
4. Talking-head packaging by default has H3 generate restrained tactile sound effects simultaneously, and requires the original dialogue, lip sync, and room tone to stay in front. Generated sound effects are turned off only when the user explicitly says "no added sound effects"; when character-level restoration of the original dialogue is required, apply deterministic audio track processing only after the H3 result.

Talking-head visual hard lock: `CAPTION_TRACK` must provide basic subtitles that "advance one at a time," showing only one complete sense group / sentence at a time, with long sentences wrapping to 1–2 lines; showing multiple spoken sentences at once is prohibited, as is a single fixed bottom rounded box for the whole film. Within 15 seconds there must be at least two 65%–110% `KEYWORD_HERO_TRACK` keyword packaging animations, one clearly sourced asset pop-up / source-footage crop / PiP `EVIDENCE_CARD_TRACK`, one `SPEAKER_MINI_HEAD` picture-in-picture layout with the speaker shrunk to the top-left/top-right corner, two 2%–3% composite-layer gentle push-ins/parallax moves, and 3–5 short tactile sound effects each bound to a keyword, card, or layout change. If the final prompt does not state the asset source, the line the card proves, the hold/exit method, or these timings, the instructions must not be generated.

## 1. Two-Phase Reading

Before the settings inquiry, use only this file and do not pre-read References. After the user completes all settings and before writing each final prompt, use reference reading to read on the spot, once only:

- [h3-execution-grammar.md](h3-execution-grammar.md): Chinese generation instruction structure, copy, composition states, timeline, global checks, and the 7000-character hard cap.
- [subject-packaging-system.md](subject-packaging-system.md): this subject, space mode, and talking-head or source-footage permissions.
- [typography-system-library.md](typography-system-library.md): type roles, color schemes, graphic components, spatial relationships, and motion grammar.
- [music-direction-library.md](music-direction-library.md): the music materials and cues for the selected style.
- Only one confirmed primary style:
  - Fresh & Cute → [style-fresh-cute.md](style-fresh-cute.md)
  - Tech Particle → [style-tech-particle.md](style-tech-particle.md)
  - Cool Art → [style-cool-art.md](style-cool-art.md)
  - Dark Film Glitch / dark-pop glitch / cyber-grunge / underground music magazine / black-and-red Logo launch film → [style-dark-pop-glitch.md](style-dark-pop-glitch.md)
  - Poster Bold-Type Collage / retro collage poster / collage paper cut → [style-poster-collage.md](style-poster-collage.md); when "retro collage paper cut" is matched, enable only its 1A enhanced route
  - Talking-Head Packaging → use the talking-head branch of the already-read [subject-packaging-system.md](subject-packaging-system.md); do not reread the file

Even if they were read earlier in the same session, do not rely on old reading results or memory summaries; if the user changes the settings, re-execute this set of reads. Do not add synonymous References.

## 2. Establish Facts First; Do Not Make Settings for the User

```text
INPUT_FACTS = {
  source_type: video | image | text | mixed,
  source_assets: [real attachment names or asset IDs],
  subject_type: product | person | logo | scene | mixed | unknown,
  logo_layout_type: pure_logo | logo_with_cover_anchor | not_logo | unknown,
  identity_facts: [silhouette/structure/material/color/face/glyphs/space actually visible in the asset that must be preserved],
  speech_facts: [exact lines, stress, pauses; none if absent],
  reference_ratio: [display only; does not replace the deliverable aspect ratio],
  has_audio: yes | no | unknown
}

PACKAGING_SETUP = {
  video_use_mode: creative_rework | preserve_original | not_applicable | awaiting,
  subject_mode: product_hero_stage | person_editorial_stage | logo_motion_stage | scene_rebuild_stage | mixed_stage | preserve_original_packaging | awaiting,
  space_mode: preserve_source_space | rebuild_editorial_space | hybrid_local_set | awaiting,
  output_ratio: 16:9 | 4:3 | 1:1 | 3:4 | 9:16 | 21:9 | awaiting,
  resolution: 2K,
  duration: 5s | 10s | 15s | user_value | awaiting,
  style: fresh_cute | tech_particle | cool_art | dark_pop_glitch | poster_collage | talking_head | awaiting,
  text_mode: agent_curated | exact_user_text | awaiting,
  text_language: agent_recommended | Chinese | English | Mixed | awaiting,
  text_whitelist: [exact text] | awaiting,
  caption_mode: auto_exact_transcript | user_transcript | keyword_only | no_caption | not_applicable,
  music_mode: preserve_original_audio | style_generated_instrumental | user_audio_reference | no_music
}
```

`reference_ratio`, the asset's character, and file names must never be automatically written into `output_ratio` or `style`. `logo_layout_type` is determined automatically only from the reference image/video and echoed back; it is not a new question on the inquiry card.

## 3. Collect Everything on One Up-Front Settings Card

When settings are missing, show the same card; confirmed fields are echoed back directly and not asked again.

After entering this route, the first confirmation card must collect all independent settings still marked `awaiting` in one go. The settings card is owned by this route and takes precedence over the execution layer's generic deliverable-information inquiry. Do not ask about duration or aspect ratio separately first, do not combine duration and aspect ratio into options like `5s 9:16` or `8s 16:9`, and do not start asset analysis, model capability queries, or generation before the settings are collected.

Before the settings card, echo back the known facts in one line:

```text
Assets=[real assets] | Video use=[derivative/locked/not applicable for image input] | Reference ratio=[asset ratio, for reference only, not the deliverable ratio] | Logo composition=[pure Logo/Logo + cover anchor/not applicable]
```

For image input, record `video_use_mode=not_applicable` directly rather than turning it into a question; when video is detected, add "video use mode" to the same confirmation card.

The inquiry routing keeps only these rules: with no assets and no description, first have the user choose to upload an image, upload a video, or enter content; video use mode and space handling are judged separately; locking the source footage forces `preserve_source_space`; images still require confirmation of space handling, with subject type only adjusting the order of recommended options; the reference ratio is only echoed back, with no "adaptive" option; "Agent recommended" still requires user confirmation; if the user chooses required text but does not provide the original wording, the next turn asks only for the exact text.

### Fixed Structure of the Settings Card

The first confirmation card collects only decisions not yet made; each item is single-choice with the recommended option first, and the user may still enter a custom answer. Confirm in order: whether the frame keeps the original environment, rebuilds a packaging space, or mixes locally; whether the subject is organized around a product, person, Logo, or scene; the final aspect ratio; a duration of 5, 10, or 15 seconds; the primary packaging style; whether the readable text is provided by the user or proposed by the Agent based on facts; and the on-screen text language. If the input includes video, also ask whether to rework the video creatively or lock the source footage for packaging only. Fields already specified are echoed back directly and not asked again.

The recommended subject-packaging option is ranked first according to `subject_type`, but it must not be confirmed automatically on the user's behalf. Text control recommends "enter required text" by default; if the user chooses "enter required text" but still gives no text, the next turn asks only for the exact text without repeating the whole card. Text language must still be confirmed, but it determines only the typesetting roles: required text must be kept verbatim and must not be forcibly translated, supplemented, or replaced for the sake of mixed-language layout. When "Agent auto-match" is chosen, `SCENE_PACKAGING_COPY` must be written first before splitting into `TEXT_WHITELIST`, and the user may continue editing the text. When "Agent recommended" is chosen, first give a one-sentence rationale based on the subject, viewing context, and copy length, then write it into `text_language`.

The settings echo should include the assets, video use mode, frame handling, subject packaging, aspect ratio, resolution, duration, style, text, subtitles, and music choice.

While any field remains `awaiting`, continue with the same card and do not generate the instruction prompt.

## 4. The Single Execution Chain After Settings Are Confirmed

1. Read the five types of Reference on the spot per Section 1, without using old summaries from the same session.
2. Following `h3-execution-grammar.md`, first list `FACTS_FOR_COPY`, then write `SCENE_PACKAGING_COPY` (a coherent, easy-to-understand product/scene introduction), then use `COPY_TRACE` to break the introduction item by item into `COPY_DECK / TEXT_WHITELIST`, completing the language check and character budget; do not assemble keywords directly from the subject name, style name, type actions, or material words, and the introduction does not need to appear on screen in its entirety.
3. Following `subject-packaging-system.md`, lock the subject identity, space permissions, and this subject's minimum deliverables; products must establish a `PRODUCT_PROTECTED_LAYER`.
4. Following `typography-system-library.md`, choose the visible type skeleton and 2–4 motion mechanisms; then apply the unique materials, states, and lock block from the current style Reference.
5. Following `music-direction-library.md`, write the music mode, sound materials, and per-state cues.
6. Strictly use the single prompt template and global checks from `h3-execution-grammar.md`, then run the subject- and style-specific checks.

## 5. The Single Generation Instruction

Output only one `final_h3_prompt` in the `working_language`, targeting 5600–6200 characters and never exceeding 7000. Length is counted character by character on the actual string, including spaces, punctuation, line breaks, and asset markers; if it exceeds 7000 or cannot be reliably counted, display and execution are prohibited. Automatic compression order: first delete repeated adjectives → merge repeated identity/negative boundaries → merge synonymous sentences across adjacent states; keep exact text, timings, type roles, asset sources, spatial relationships, action chains, and necessary checks. The prompt shown to the user and the string actually used for video generation must match verbatim; resolution defaults to 2K and the result must be checked; if any setting is unconfirmed, the References were not read on the spot, or any global/subject/style check fails, do not execute.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
