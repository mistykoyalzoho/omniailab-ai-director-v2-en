---
name: omniailab-promo-video-deconstruct
description: Video deconstruction and shot-by-shot recreation — one direction of the promo track: break down a user-supplied video or keyframes, extract evidence of shot order, camera movement, lighting and pacing, and compile it into shot-by-shot recreation prompts.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Place in this skill**: breaks down a user-supplied video or keyframes, extracts evidence of shot order, camera movement, lighting and pacing, and compiles it into shot-by-shot recreation prompts. Brought in by the **promo track master dispatcher** `references/PROMO SKILL.md` once this direction is chosen.
> **Generation standard**: once the prompts are compiled, always select **MiniMax H3** in the **OmniAiLab canvas** to generate the video; image and asset prompts still follow the main-track layers (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the backbone**: this file is a direction-specific rule set for the promo track and **does not change the P0→P6 backbone or its approval gates**; assets, performance, emotion, blocking and optics still call the corresponding main-track layers as usual.
> **Pause points**: footage and text approval → direction and style approval → prompt approval → generation → acceptance; wait for the creator's approval at every step before continuing, and **never run it all in one go**.
> **Trigger words**: video recreation / structure-preserving remake / prompt reverse-engineering / shot-by-shot analysis / video deconstruction

# Video Deconstruction and Shot-by-Shot Recreation

Evidence first: read the video and keyframes before writing conclusions and the recreation contract. Do not treat "analysis" as a substitute for actual generation, and do not present guesses from screenshots as facts read from the video.

## Inputs and Evidence Chain

1. When the user uploads a video, first use the `media analysis step` to read metadata and semantics; record duration, aspect ratio, resolution, subjects, setting, action, shots, lighting, pacing and audible sound.
2. When semantic analysis fails, is too coarse, or the user asks for a precise recreation, use the `media stitching step` to build a high-density keyframe contact sheet: at least 10–12 frames within 15 seconds; for longer videos, split into readable continuous segments with one contact sheet each; for fast action or dense transitions, raise it to about one frame per second. The contact sheet capacity must not be smaller than the actual number of extracted frames.
3. Write the keyframe contact sheets to the canvas; write the full Markdown report to the canvas as well, and link it to the keyframes with `source node linking`. When only screenshots or text descriptions are available, clearly mark which actions, sounds or timings are inferred only.
4. When only a URL is given, do not promise to download the external video; ask the user to upload the video, keyframes or a sufficient text description.

## Deconstruction Report

When the user has not specified a focus, by default break down in depth the characters/subjects, story/action, shots/camera movement, lighting/style and pacing; when they have, do not ask again. The report includes:

1. Metadata, basis of analysis and a one-line characterization;
2. Number of keyframes, number of contact sheets and time covered;
3. Characters and visual anchors, setting, action timeline, shots, lighting and color, style and materials, editing rhythm, sound;
4. Recreatable facts, uncertain items and risks (faces, hands, multi-person identity, text, fast motion or style drift);
5. H3 recreation plan, unified constraints and self-check conclusion.

Keep the same name and visible identifying features for each subject; describe shot size, camera position, camera movement, light sources, materials and action with observable evidence, and do not substitute empty words like "cinematic" or "premium" for analysis.

## Compiling the Video Recreation Contract

First check the current capability summary to confirm the duration, aspect ratio, resolution, audio and reference-asset range supported by the currently selected video model. When the user has not specified a model, default to MiniMax H3; when the user locks another model, compile according to that model's capability notes and do not silently switch back to H3.

1. Group by continuity, not by fixed 15-second segments. When subjects, setting, action flow, sound intent and refs are compatible, form the longest feasible clip group; split only for scene changes, hard cuts in subject/style, first/last-frame dependencies or runtime capability limits.
2. For each group, write the starting state, continuous action and an end state that can be picked up. The next group starts from the previous group's visible end state or an explicit cut; "keep it consistent" is not a substitute for facts.
3. When the current model is MiniMax H3, generate the final prompt in this order: `global baseline → role of each reference asset → environment lighting → spatial baseline → (when there is dialogue) character voice signature → visual progression → sound design → visual style`. For each shot, in order, write the shot size, camera position/viewing direction, one primary camera move, subject behavior, important background response, dialogue or synced sound, and end state; other models use only their corresponding capability notes.
4. Use the user's supplied assets and valid evidence on the canvas. For each `@ImageN`, `@VideoN`, `@AudioN`, state item by item the identity, setting, style, action or sound it locks; preserve the user's attachment order. Ordinary reference images are not first/last frames; treat them as first frame, last frame or keyframe only when the user explicitly says so.
5. The model's automatic optimization may only fill in unspecified content: it must not delete or alter subjects, actions, spatial relationships, composition, shot order, sound or negative requirements; when the user asks for silence, no dialogue, no music or only specified sounds, keep that strictly. Exact UI, text or graphics requirements must be locked verbatim, not stripped wholesale under "no text/logo."
6. When the current model is MiniMax H3 and realistic characters are clearly visible, write natural matte skin texture, normal skin tone, real detail and the lighting the shot actually needs; for multi-person shots, first establish the relationship with a wide shot, then follow the interaction with medium close-ups/close-ups carrying different amounts of information, to avoid face blending and duplicate faces.
7. When the current model is MiniMax H3, treat the current capability notes as the source of engineering truth; with multiple reference assets, also read and follow the refs binding rules in `references/minimax-h3-multi-ref.md`.

## Delivery and Execution

1. By default, deliver two document nodes on the canvas: the "Video Deconstruction Report" and the "Video Recreation Plan." The recreation plan lists each clip group's duration/aspect ratio/model lock, refs, prompt, start and end states and risk points.
2. When the user wants only analysis or prompts, stop at an editable recreation plan and do not start generation; when the user explicitly asks to generate, use `video generation` with the approved model lock and ordered refs.
3. On completion, check: keyframe evidence is on the canvas; every conclusion carries evidence or an inference mark; the final prompt meets the current model's full contract with shot-by-shot action/sound; refs map one-to-one to asset order; there are no leftover template variables, unfounded new plot, or dropped user constraints.

## Boundaries

- Do not treat a fixed "one timestamped prompt every 15 seconds" as a general rule, and do not output Seedance-specific templates to non-Seedance models.
- Do not automatically generate subtitles, legible logos or watermarks for a deconstruction task; but exact text/UI the user explicitly requests must be kept, using a deterministic overlay path.
- Do not trigger this skill for ordinary editing, subtitles, compression, transcoding or film criticism.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
