---
name: omniailab-promo-voice-clone
description: Voice Cloning — one of the promo-film track directions: build a reusable cloned voice from an authorized reference recording (authorization confirmation, source audio check, preview and acceptance).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Position in this skill**: Build a reusable cloned voice from an authorized reference recording (authorization confirmation, source audio check, preview and acceptance). Brought in by the **promo-film track master dispatcher** `references/PROMO SKILL.md` once this direction has been determined.
> **Generation standard**: After the prompts are compiled, video is always generated in the **OmniAiLab Canvas** by selecting **MiniMax H3**; image and asset prompts still follow the main-track layers (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the backbone**: This file is a direction-specific guide for the promo-film track and **does not change the P0→P6 backbone or its confirmation gates**; when assets, performance, emotion, blocking or optics are involved, call the corresponding main-track layer as usual.
> **Pause points**: footage and copy confirmation → direction and style confirmation → prompt confirmation → generation → acceptance; wait for the creator's confirmation at every step before continuing, and **never run everything in one pass**.
> **Trigger words**: voice cloning / voice clone / voiceover voice / voice reuse

# Voice Cloning

Create a reusable cloned voice from a reference recording while protecting speaker authorization, source audio quality and subsequent usage boundaries.

## Inputs

Collect:

- a reference recording in a format supported by the current capability;
- the user's confirmation that they own the rights to use the recording and have obtained the speaker's authorization for voice cloning;
- the target language and intended use, when known;
- optional audio cleanup, preview text and voice naming preferences.

Prefer single-speaker, clear speech with little background interference. Avoid overlapping speakers, heavy music, strong reverb, clipping and long silences. Read the live capability limits at run time; do not hard-code vendor limits into the workflow.

## Step 1: Obtain Authorization

Before inspecting or processing the recording, display the following statement and require the user's explicit confirmation:

> I confirm and warrant that I hold the lawful right to use this audio and have obtained authorization from the speaker(s) in the audio, and am entitled to create a cloned voice; the cloned result will be used only for lawful purposes.

Offer two clear actions: **Confirm and continue** or **Cancel**. Stop immediately if the user cancels, refuses or cannot confirm. This step cannot be skipped.

## Step 2: Inspect the Reference Recording

After authorization, inspect and report:

- whether the format and size are supported by the current capability;
- whether it contains enough usable speech;
- whether there is only one primary speaker;
- whether there is noise, music, reverb, clipping, silence or unstable volume;
- whether preprocessing that would noticeably alter the source recording is needed.

If the recording is unsuitable, explain why and ask the user for a better sample; do not silently force through incompatible or low-quality material.

## Step 3: Confirm Preprocessing

Ask the user separately whether they want:

1. noise reduction, when noise or background music interferes with the speech;
2. loudness normalization, when levels are uneven, too low or at risk of clipping.

When a long recording needs shortening, prefer a continuous, clear segment that ends on a natural pause. When the usable sample is too short, first ask the user for a better recording; only extend or repeat material if the user accepts the quality impact. Preserve the speaker's natural rhythm and timbre as much as possible.

## Step 4: Confirm Language and Preview Text

Identify the primary language and ask the user to confirm or correct it. By default, select a preview text in that language from `references/demo-texts.json`; a short text supplied by the user may also be used.

When the preview text's language differs from that of the reference recording, warn the user that pronunciation and similarity may be unstable.

## Step 5: Create and Accept the Voice

Create the cloned voice using the confirmed reference recording and preprocessing choices, and generate a short preview with the confirmed text.

Check:

- similar to the speaker's voice, without exaggerated distortion;
- clear pronunciation in the target language;
- stable volume and pacing;
- no unexpected background sound, distortion, metallic artifacts or replicated private content;
- suitable for the lawful use the user declared.

When safety checks find a risk, explain the issue in plain language and observe the applicable restrictions, without exposing internal risk codes or implementation fields.

## Step 6: Name and Deliver

Ask the user for a reusable name, or suggest a neutral default. Collect as needed:

- language;
- gender or voice-presentation labels, only if the user wants them recorded;
- a short voice description, e.g. "warm, deep, steady pace";
- the source file name for traceability, without exposing private local paths.

Deliver:

- voice name;
- confirmed language;
- optional description;
- the preview, when available;
- a clear statement that the voice is ready for compatible speech-synthesis workflows.

Do not instruct the user to pass internal identifiers or request fields to any specific tool.

## Step 7: Optional Reuse

Ask the user whether to save the voice under the confirmed name for reuse in future projects. If saved, record only the minimal reuse reference and descriptive information supported by the current environment; if not saved, the voice is limited to the current task.

## Failure Recovery

- No authorization: stop and explain that work cannot continue;
- Unsupported format or poor source audio: request a cleaner, compatible recording;
- Multiple speakers: request a sample of the speaker alone;
- Weak similarity: after user confirmation, recreate using a cleaner segment;
- Noticeable noise or artifacts: re-evaluate preprocessing or replace the source recording;
- Language mismatch: confirm the target language and swap the preview text;
- Repeated use within the same task: reuse the already confirmed voice; do not create it again.

## Boundaries

This Skill only creates authorized reusable voices and quality previews. It does not grant rights to use a speaker's identity, does not bypass authorization, does not support deceptive impersonation, and does not provide vendor API instructions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
