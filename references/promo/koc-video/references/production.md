---
name: omniailab-promo-koc-video-production
description: "Model Execution & Delivery" — Creator-Native Social Video (KOC / UGC) direction guidelines: this file only compiles the confirmed creative for the current model, maintains cross-clip consistency, handles sound, and delivers the results to the canvas.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Model Execution & Delivery

> **Trigger**: After the user confirms the canvas storyboard, read the final storyboard and start generating.

This file only compiles the confirmed creative for the current model, maintains cross-clip consistency, handles sound, and delivers the results to the canvas. Do not redesign the hook, persona, or talking-head script here.

## 1. Compilation Boundaries

The user-confirmed storyboard and `script-and-shots.md` define the prompt content. Model adaptation only selects an available model route, reference assets, and durations based on the current capability summary; it does not add, remove, or reorder shots, actions, characters, scenes, dialogue, or sound design.

Capability notes are used only to judge what is executable; they are not a creative source. Do not read private implementation material.

If the current model cannot execute the confirmed plan, send it back upstream for adjustment; do not silently change content during generation. When the plan exceeds the single-generation duration limit, split it into multiple executable clips that add up exactly to the user-confirmed duration. Capability changes only update the capability summary; they are never written back into this Skill.

## 2. Pre-Generation Refs Check

The chosen model route must be able to carry the declared people, characters, products, scenes, and cross-clip continuity required by the storyboard. Choose reference asset types, counts, and order according to the current capability summary; general image references, first/last frames, video extension, and similar capabilities are not interchangeable. If a user-specified model cannot carry the confirmed plan, explain the gap before generating and get confirmation to switch models or adjust the plan.

Keep using the confirmed character assets and product facts throughout the same video. A character asset's identity anchor is responsible only for that identity, a stable look, and the shooting texture; the current scene, the relationship to the person filming, the character's actions, and the starting state are established by this clip's storyboard. Interaction images or scene first frames that serve only a specific action are used only for the corresponding clip. Add other refs only when they carry a clear responsibility, so that long-lived identity refs don't pull later clips back to the same background, pose, and product relationship, and so that a set of assets doesn't convey conflicting identity, scene, or structure.

Multi-view images, three-view turnarounds, and sheets are used as structural references only when the chosen mode allows it and their role is clear; do not carry the reference-board layout into the final cut. Original product photos are responsible for product facts; do not substitute a generated anchor for the original photo to prove structure or size.

Check again before generating:

- Every character asset and specific product has a usable ref; a person anchor, if needed, has been confirmed; each clip's refs correspond one-to-one with the character assets referenced in the storyboard; wearable products have no second, different real-person anchor.
- Every ref has a clear role in identity, product facts, interaction, or the current keyframe; the current clip's starting state and main action come from the confirmed storyboard, not from the composition or pose of a generic reference.
- This piece's opening is visible within 0–3 seconds, subsequent actions or observations follow on from it, and each product claim has corresponding visible proof.
- The speaker in the storyboard matches the references in the prompt.
- Each voice segment matches the `speaker`, `source`, and `voice_identity` in the speech plan; off-screen voiceover is explicitly narration from someone not on camera, and on-screen characters do not speak or lip-sync those lines.
- The `voice_signature` for a given `voice_identity` is word-for-word identical across all relevant clip prompts; audible distinctions between different speakers must not be lost during compilation.
- Each verbatim spoken line appears only once, and clip boundaries do not cut off a sentence or an action.
- Each ref's role matches its description in the prompt.

## 3. Video Generation

Each clip uses only the visuals, actions, verbatim dialogue, speech plan, and sound confirmed in `script-and-shots.md`. Keep the Voice Lock for the same `voice_identity` word-for-word identical, and let the current capability summary determine the available model route, reference assets, duration, aspect ratio, resolution, and sound settings. File naming follows `KOC-{plan}-clip-{NN}-{seconds}s.mp4`; a single-clip piece may use `KOC-{plan}-{seconds}s.mp4`.

A clip can be one continuous shot or can contain motivated cuts. Do not mechanically turn each row of the shot list into a cut. Multiple clips may change scenes, but character assets, products, and narrative relationships must carry through; a new scene must not simply copy the person anchor's background.

## 4. Sound

Talking-head dialogue and ambient sound are generated natively by the video model by default; verbatim dialogue and scene sound are written into the video prompt, and no standalone TTS is created. Switch approaches only when the user explicitly requests external voiceover / a replacement audio track, or the current model doesn't support usable native speech; lip-sync is not used by default.

The verbatim requirement for native speech is a generation constraint; it does not guarantee the final cut is word-perfect. When the user treats lip sync or verbatim accuracy as a hard requirement, explain the model's limits before generating; without listening back or transcription verification, do not claim it has been verified word for word.

The speech plan does not create new voice assets or default to TTS; it only compiles native-speech line attribution, on-screen/off-screen source, and voice continuity into an executable prompt. If the current model cannot reliably distinguish multiple native speakers planned within the same clip, go back upstream and split that segment into independently generated speech units, or explain the current capability limits to the user; never silently collapse different characters into the same voice.

BGM requires one internal judgment, but is not added automatically based on duration:

- Add it when it clearly carries the opening rhythm, emotion, or cross-clip continuity without weakening the dialogue or live sound.
- Do not add it when dialogue, live sound, or intentional silence already forms a complete sound design, or when no fitting direction can be found.
- When used, generate only one music track spanning the whole piece, with style, energy, and rhythm following the characters, scenes, and edit; when dialogue leads, prefer instrumental music.
- Mix it in during post at a fixed low level, with no ducking, volume automation, or voice / master fade-out. If it masks the dialogue, lower the whole track, change the music, or remove it.

The user-confirmed version describes only the final listening experience, e.g. "light, upbeat music sits softly underneath without covering the voice", without showing mixing terminology or internal prohibitions.

No subtitles by default. Generate and burn them in only when the user explicitly needs subtitles. When the hook relies on an exact comment, price, or short line of copy, produce only the confirmed text overlay; this does not automatically enable full-video subtitles.

## 5. Multiple Clips & Final Cut

Clips may be generated in parallel, but each must use its own confirmed prompt and maintain the same person and product according to the chosen mode. After generation, use media assembly to join them in canvas storyboard order:

- Same action or similar scenes: straight cut according to the content's rhythm.
- Across time or scenes: use a transition that suits the content; do not default to a fade to black.
- The first frame of the opening already has content; the ending does not cut off dialogue or action.
- If BGM is used, mix only one complete music track into the final cut.

How clips connect is determined by the current mode: without extension capability, generate each independently from a stable starting point and connect them in the edit; when video extension or first/last-frame control is supported, choose the corresponding inputs per the capability summary. Whichever method is used, the confirmed narrative, actions, and dialogue do not change.

## 6. Canvas & Delivery

| Output | Canvas method |
|---|---|
| Shot list | writing to canvas text node |
| Person / product / try-on anchor | image node returned by image generation, or user-uploaded image |
| Video clip | video node returned by video generation |
| BGM | audio node returned by music generation |
| Assembled, text-overlaid, or subtitled final cut | path-only file written to a video node via writing to canvas |

Once the results land on the canvas, they serve as proof of delivery. The quantity is determined by the user-confirmed plan: by default, one opening produces one video; do not duplicate similar final cuts just to look abundant.

At delivery, report only the final cut and usable assets; do not restate prompts, model parameters, or internal check processes.

## 7. Failure Handling

- Content-safety block: rephrase the wording without changing the confirmed creative.
- Broken physical relationships: keep the complete usage action chain, split complex intermediate changes into independently generated coverage, and retry from a stable starting point or from the state after the action completes.
- Truncated dialogue: shorten the line or adjust clip boundaries, update the storyboard, and reconfirm.
- Failure on the same model: first try a clearer prompt; only after repeated failures consider switching models under the existing authorization rules.
- Canvas write failure: retry once; if it still fails, tell the user clearly.

When character identity drifts, go back to the character asset sheet, that clip's refs, and the prompt mapping and recompile; do not keep piling prohibitions onto the end of the failed prompt. For other failures, go back to the stage where the problem originated and fix it there.

## Completion Criteria

- Parameters conform to the current capability summary.
- Each clip's refs, declared subjects, references, verbatim dialogue, and speech plan are consistent; the Voice Lock for each voice identity has not drifted.
- No sentence in the final cut is cut off or repeated, and the opening and ending are complete.
- BGM, subtitles, and exact text follow the confirmed strategy.
- The user can find the anchor images, storyboard, video clips, and final cut on the canvas.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
