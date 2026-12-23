---
name: omniailab-promo-anime-game-pv-audio-direction
description: "Anime Game PV Audio Direction" — Anime / manga / game PV direction guide: read only after anime-game-pv has been triggered.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Anime Game PV Audio Direction

Read only after `anime-game-pv` has been triggered. Sound must go into the same Master Timeline; by default use the video model's native sound directly, and handle standalone BGM only when the user explicitly asks for it.

## Sound Source Decision

1. **User provides audio**: first use audio metadata and music analysis to extract the real duration, sections, prominent beats, climax, lyric/vocal entries and emotional turns. If the user has not stated its purpose, you must confirm with a confirmation card: reference the music's rhythm, reference the dialogue or vocals, analyze rhythm and emotion only, or do not use this audio. Only the first two options pass the real audio to the selected video model; the third only writes the analysis into the timeline and uses the model's native sound; the fourth returns to the no-user-audio path. If the user has already stated the purpose, inherit it directly and do not generate replacement music.
2. **User explicitly wants silence**: turn off music, dialogue, ambience and action sounds.
3. **User explicitly wants no BGM**: do not generate music; keep only the native ambience, action sounds or dialogue the user allows.
4. **User provides no audio**: by default use the video model's native sound, and describe in the prompt the per-shot sound events, the overall ambience, and the audible development of the score.
5. **User explicitly requests standalone BGM**: only then generate standalone music; once generated, treat it as user audio and recheck current capabilities. Standalone BGM is never a default step.

## Audio Capability Gate

Confirm from the current capability summary whether the selected video model and mode support audio references:

- If supported, put the real audio path in the corresponding reference slot and declare its purpose in the prompt with a consistent label; you may claim audio conditions the generation only when it is actually passed to the model.
- If not supported, use a confirmation card to let the user choose between switching to a video path that supports audio references, or using the analysis only as a timing/emotion reference and switching to the video model's native sound. Never silently downgrade, and never promise beat-for-beat sync with audio that was not passed in.
- When audio is only a rhythm reference, the prompt describes the corresponding time windows and emotional shifts, but must not say "copy the original audio" or "strictly sync".
- When the user provides no audio and the current path does not support native sound, use a confirmation card to confirm switching to a video path that supports native sound, or accepting silence; never automatically revert to standalone BGM.

## Native Sound Compilation

For each Logical Shot, specify the dialogue, ambience, action sounds or explicit silence synced to the picture; globally, also write the ambience continuity and the development of the non-diegetic score. Sound events must serve the action, transitions and final hold, without piling on generic ad music unrelated to the picture.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
