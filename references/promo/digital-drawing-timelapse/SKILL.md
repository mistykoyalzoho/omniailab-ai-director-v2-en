---
name: omniailab-promo-digital-drawing-timelapse
description: digital painting time lapse (15 Second) —— One of the line directions of the promotional video: a prompt word + A finished product picture is generated 15 Second digital painting time-lapse video.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **In this skill location in**: a prompt word + A finished product picture is generated 15 Second digital painting time-lapse video. Depend on**Promotional video line master schedule** `references/PROMO SKILL.md` Access after determining this direction.
> **Generate caliber**: After the prompt words are compiled, they are unified in **OmniAiLab canvas** Select **MiniMax H3** Generate videos; image and asset prompt words are still executed at the main line level (`references/LIRA SKILL.md`/`references/STYLE SKILL.md`/`references/ASSET-SYSTEM SKILL.md`/`references/PROMPT-DOCTRINE SKILL.md`) .
> **relationship with trunk**: This document is the direction details of the promotional video line,**Do not change P0→P6 Trunk and confirmed access control**;When it comes to assets, performance, mood, positioning and optics, call the main line corresponding layer as usual.
> **Pause point**: Material and text confirmation → Direction and style confirmation → prompt word confirmation → generate → Acceptance; each step must be confirmed by the creator before continuing.**Not allowed to finish in one run**.
> **trigger word**: Hand-painting process/Hand-painting time-lapse photography/Painting process video/Digital painting process/Speed ​​painting video

# digital painting time lapse (15 Second)

Use a finished character art or digital illustration reference image, along with this Skill Fixed default prompt words in , generate a15Second character painting process video. Used by default MiniMax H3; When the user explicitly specifies other models, check capabilities first and follow the selection if they are compatible. If the generation fails, try again based on the reason, and then switch to other compatible models instead of sticking to the same model repeatedly.

The full English prompt word in step three is the immutable default prompt word. User only enters `/digital-drawing-timelapse` When a picture is attached and no replacement prompt word is provided, this prompt word is automatically used and its content remains unchanged. No matter how many times it is generated in the future, the default prompt words must not be modified based on the number of times of generation, historical results or session records.

Temporary overwriting of the default prompt in the current call is only allowed if the user explicitly provides another complete video prompt; replacing the prompt will not modify it Skill The default prompt words stored in .

Before each video is generated, the user must select and confirm the output resolution, aspect ratio, and audio processing method through a card pop-up window. These are execution parameters, not modifications to the fixed prompt words. If the user comes with audio, it should be listed as an optional audio track on the same card and can only be synthesized after the user confirms its use. When the user selects no audio, a video without audio is generated.

Book Skill is to directly generate the path. Do not read, attach or use original process videos, interface screenshots, secondary style reference images, storyboards, scripts, audio or other creative materials. No additional interface reconstruction rules, software layout requirements, thumbnail restrictions, cursor shapes, lenses, audio, or other creative constraints that the user has not written into the current prompt word are added.

The reference picture is not the first frame, but is only used to constrain the final character appearance, proportions, clothing, hairstyle, color, special features and other visual content required in the prompt word. The generated video should follow the user prompt words as closely as the capabilities of the selected video allow.

## Step 1: Receive the picture and determine the prompt word

There must be a finished picture for reference.

Directly use the first picture provided by the user as a reference picture. Don't reinterpret other materials as interface or style references. If a picture is missing, ask for the missing picture and do not make it up.

The prompt word is determined in a fixed way:

- User only enters `/digital-drawing-timelapse` When a picture is attached and no replacement prompt words are provided, the complete fixed prompt words in the third step are automatically used.
- Each generation must be used according to the original meaning of the fixed prompt word, and may not be rewritten, compressed, expanded, sequenced or added.
- Prompt word modifications in previous generation, historical results, original process videos, interface screenshots, or session records will not be inherited.
- The default prompt word will only be overridden in this call if the user explicitly provides a new complete prompt word; it will not be updated. Skill The default prompt word in .

The reference image is only used to fix the final visual target described by the cue word or the user explicitly replaces the cue word.

## Step 2: Confirm execution parameters

Before starting to generate a video, a card must pop up allowing the user to select and confirm through options:

- Output resolution, no default value preselected
- Output frame ratio, available16:9Recommended but still requires user confirmation
- Audio processing: no audio or synthesized audio
- If synthesized audio is selected and an audio attachment exists, whether to use that audio as the audio track

Cards must provide an explicit "confirm generation" action. Use the fixed prompt word text and only apply the execution parameters confirmed by the user. Video generation must not begin until the user confirms the card. Fixed default prompt word does not require repeated confirmation. When the user closes or edits the card or leaves any required options undetermined, it remains waiting and must not be generated.

## Step 3: Generate directly

A video is directly generated based only on the determined prompt words and this reference picture.

When there is no replacement prompt word, the determined prompt word is the fixed default prompt word in the third step. No separate interface analysis is allowed, no original process videos are used, no old interface rules are added, and no creative instructions are added or deleted. The default prompt word must remain consistent when generated repeatedly.

If the user explicitly provides a replacement prompt word, it is only used in this call and the fixed default prompt word is not modified. The duration, frame, resolution, audio, lens, interface, cursor behavior, time node, style and restrictions are retained according to the currently effective prompt word; the default is when the current prompt word does not specify a frame.16:9



## 

 `/digital-drawing-timelapse` 

```text
Create a 15-second fast-paced character creation timelapse inside a professional digital drawing and character design interface.

Use the provided character reference only as the final target for the character's appearance, proportions, clothing, hairstyle, colors and distinctive features. The process must visibly start from a completely blank canvas and reconstruct the referenced character from scratch.

Show a visible mouse cursor actively controlling the entire creation process. Every major visual change should feel caused by cursor interaction with the UI.

0:00-0:02
Start on a blank white or neutral canvas inside a clean professional drawing interface. The cursor quickly creates the first loose construction lines, head shape, body proportions and basic pose using rough sketch strokes.

0:02-0:05
Accelerate into detailed sketching. The cursor rapidly defines the face, hair, anatomy, clothing silhouette, accessories and characteristic features of the referenced character. Use believable drawing gestures, short strokes, selections, transforms and occasional undo corrections.

0:05-0:08
The rough sketch becomes clean line art. The cursor switches tools, adjusts brush size and cleans the silhouette. Unnecessary construction lines disappear while precise facial details, clothing folds and small design elements are added.

0:08-0:11
Rapid coloring phase. The cursor selects regions and fills the character with the correct colors from the reference. Show quick palette selections, color picking, layer changes, clipping masks and brush passes. Add shadows, highlights and material details in fast succession.

0:11-0:13
Rendering and polish. The cursor adds final lighting, hair detail, skin shading, fabric texture, reflections and small accent details. Briefly zoom into important areas such as the face or costume while refining them, then zoom back out.

0:13-0:15
The interface clears unnecessary guides and panels. The finished character is shown fully rendered and closely matching the provided reference. End with the cursor making one final small adjustment, then stop on a clean full-character presentation.

STYLE:
High-speed digital art timelapse, polished professional character-design workflow, believable drawing software UI, smooth cursor movement, rapid but readable actions, clean layers and tool changes, no random text, no fake dialogue, no unrelated popups.

MOTION:
The entire 15 seconds should feel continuously productive. Avoid long pauses. Compress several minutes or hours of drawing into an energetic timelapse while keeping the progression clearly readable: blank canvas → rough sketch → clean line art → flat colors → shading → polished final character.

CAMERA:
Primarily screen-recording style with subtle digital zooms and pans following the cursor and active drawing area. Keep the UI stable and readable. Do not use cinematic cuts outside the software interface.

IMPORTANT:
The character must not appear instantly or through a single magical transformation. Every stage should visibly build upon the previous one through cursor-driven drawing, editing, coloring and rendering actions.
```

## 



1516:9

If the generation fails, only substantial corrections will be made to the cause of the error, while user prompts and reference images will be retained. New authoring constraints must not be added just for the sake of retrying.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
