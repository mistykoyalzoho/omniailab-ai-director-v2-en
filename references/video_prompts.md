---
name: omniailab-video-prompts
description: P5 video prompt generation and OmniAiLab parameter specifications.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# P5 Video Prompt Generation and OmniAiLab Parameters

## 1. Stage Position and Goal
P5 comes after the storyboard and all first frames are approved, and before video generation. The goal is to produce, for every shot, a prompt that can be pasted directly into an OmniAiLab video node, and to specify the model, duration, aspect ratio and other parameters. P5 does not actually generate video; it outputs only prompts and a parameter table for batch execution in P6.

## 2. Video Prompt Structure
Each shot's video prompt consists of the following parts, in a fixed order:

```
[P1 style prefix] + [first-frame state description] + [action description] + [camera movement description] + [lighting/atmosphere change] + [strict constraints]
```

### 2.1 P1 Style Prefix (fixed; every prompt must start with it)
```
Cinematic live-action photographic look, ARRI Alexa Mini digital cinema camera, Cooke S4i prime lenses, 16:9 aspect ratio at 24fps, practical lighting, slightly underexposed, deep shadows, cool blue-gray palette, slight digital noise, matte materials, no HDR glow and no unmotivated rim light, no video-game CG look and no beauty-retouch filters.
```
> In actual use, replace this with the "film-wide style lock" text approved in P1 for the project.

### 2.2 First-Frame State Description
Describe the opening state of the video in one sentence; it must match the approved first-frame image exactly:
```
Opening frame: [character] in [location], [position and pose], [lighting state], [prop positions].
```

### 2.3 Action Description
Describe concretely what the characters/objects do in the video; it must be an executable physical action, not an abstract emotion:
- Good: "Lin Wan slowly raises her head, her gaze moving from her phone to the mirrored wall of the elevator"
- Bad: "Lin Wan feels scared" (not executable)

Action description rules:
- Describe only 1-2 main actions per shot
- Actions have clear start and end states
- Micro-expressions must be specific (a slight frown, dilated pupils, a held breath)
- In multi-person shots, describe each person's action separately

### 2.4 Camera Movement Description
```
The camera [movement type], [speed, e.g. extremely slow/steady/fast], [change in framing from start to end].
```
- Static shot: "The camera is locked off"
- Push-in: "The camera pushes in extremely slowly, from a medium shot to a close-up"
- Tracking: "The camera tracks alongside, keeping the character centered in frame"
- Handheld: "Handheld camera, slight natural sway"

### 2.5 Lighting/Atmosphere Change
If the lighting changes within the shot, it must be described:
```
The light [change, e.g. the fluorescent tube flickers once / light spills in as the elevator doors open / screen light illuminates the face].
```
When nothing changes, write "The lighting stays stable."

### 2.6 Strict Constraints
Every prompt must end with:
```
Strictly keep the character's identity, face shape, hairstyle and costume consistent with the reference images; no face swapping, no adding or removing props, no changes to the set's structure. No text, no watermark, no subtitles.
```

## 3. Complete Prompt Example
```
Cinematic live-action photographic look, ARRI Alexa Mini digital cinema camera, Cooke S4i prime lenses, 16:9 aspect ratio at 24fps, practical lighting, slightly underexposed, deep shadows, cool blue-gray palette, slight digital noise, matte materials, no HDR glow and no unmotivated rim light, no video-game CG look and no beauty-retouch filters.
Opening frame: Lin Wan stands in the middle of the elevator with her back to the camera, facing the closed doors, head slightly bowed over her phone, cold white top light, the elevator's stainless-steel mirrored walls reflecting her back.
Lin Wan slowly raises her head, her gaze moving from her phone screen to the stainless-steel mirrored wall on the left; in the mirror, the dark trench-coated figure behind her slowly lifts its head, long hair sliding away from the side of its face.
The camera pushes in extremely slowly, from a medium shot from behind to a close-up from behind, keeping Lin Wan centered in frame throughout.
The lighting stays a stable cold white top light; the mirror reflection gradually sharpens.
Strictly keep Lin Wan's and the mysterious figure's identities, face shapes, hairstyles and costumes consistent with the reference images; no face swapping, no adding or removing props, no changes to the elevator's structure. No text, no watermark, no subtitles.
```

## 4. OmniAiLab Video Node Parameter Table
Every shot must output the following parameters, mapping directly to the OmniAiLab video node settings:

| Shot No. | Model | Duration | Aspect Ratio | Input Mode | Reference Images | Prompt |
|---|---|---|---|---|---|---|
| 01 | Seedance 2.5 | 5s | 16:9 | Image-to-video | First frame + Lin Wan approval sheet | [Full prompt] |
| 02 | Seedance 2.5 | 3s | 16:9 | Image-to-video | First frame + Lin Wan approval sheet | [Full prompt] |
| 05 | Kling O3 | 5s | 16:9 | Image-to-video | First frame | [Full prompt] |

### 4.1 Model Selection Rules
| Shot Type | Preferred Model | Fallback Model | Rationale |
|---|---|---|---|
| Facial expressions, dialogue, micro-actions | Seedance 2.5 | Seedance 2.0 | Most natural faces and movement |
| Character camera moves, walking, turning | Seedance 2.5 | Vidu | Smooth camera movement, good character consistency |
| VFX, object deformation, environmental destruction | Kling O3 | Wan 2.6 | Strong physics simulation and VFX |
| Product/prop close-ups | Vidu | Kling O3 | High fidelity of object detail |
| Quick tests / low cost | Seedance 2.0 Fast | — | Fast and cheap |
| Pure environment / empty shots | Seedance 2.5 | Wan 2.6 | Good rendition of atmosphere and light |

### 4.2 Duration Settings
- Set strictly per the storyboard; do not extend on your own
- Seedance 2.5 supports 5-30 seconds; Seedance 2.0 supports 5-15 seconds
- Split shots longer than 15 seconds into two, already in the P4 storyboard stage
- OmniAiLab video node duration is in seconds, entered as an integer

### 4.3 Aspect Ratio
- 16:9 across the whole film (landscape short film / cinematic look)
- For short-video platforms (Douyin / WeChat Channels), use 9:16 instead; this must be confirmed in P1
- Do not mix aspect ratios within one project

### 4.4 Input Mode
- **Image-to-video is mandatory**, with the first frame as input
- Text-to-video is prohibited, except for pure black or pure text shots
- Upload the first frame and the character approval sheet together as reference images

## 5. Techniques for Strengthening Character Consistency
### 5.1 Reference Image Strategy
- For every video node containing a character, upload the character approval sheet in addition to the first frame
- In the reference image field of the OmniAiLab video node, the first frame goes 1st and the character approval sheet 2nd
- Repeat the character's core traits at least twice in the prompt: once after the style prefix at the start, and once in the closing constraints

### 5.2 Prompt Anchors
Embed the character's immutable traits in the action description:
```
Lin Wan (shoulder-length black hair, wrinkled white shirt, blue ID-badge lanyard) slowly raises her head...
```

### 5.3 Drift Correction
If the character drifts in the generated video (face/hairstyle/costume changes):
1. Do not change the prompt; regenerate 1-2 times
2. If it still drifts, increase the density of character trait descriptions in the prompt
3. If it still drifts, replace the first frame (regenerate it, making sure the character is clear and front-facing)
4. Last resort: reduce the range of motion and use a simpler action

## 6. Common Problems and Fixes
| Problem | Cause | Fix |
|---|---|---|
| Character face swap | Reference images not weighted enough | Add the character approval sheet as a reference image; repeat traits in the prompt |
| Set deformation | First-frame set unclear | Regenerate the first frame with a clear spatial structure |
| Unnatural movement | Action description too complex | Simplify to 1 main action; lengthen the duration |
| Lighting jumps | Lighting not locked in the prompt | Describe it explicitly in the style prefix and the lighting change section |
| Extra people appear | No constraint in the prompt | Add "only X characters in frame" |
| Text/watermark appears | Model default behavior | Add "no text, no watermark, no subtitles" at the end of the prompt |
| Camera movement too aggressive | Movement description too aggressive | Change to "extremely slow" or "locked off" |

## 7. Deliverables
At the end of P5, deliver:
1. A shot-by-shot video prompt table (with model, duration, aspect ratio and reference image list)
2. A complete, copyable prompt for each shot (plain text, ready to paste into OmniAiLab)
3. Model selection notes (why this model for this shot)
4. A character consistency checklist

Once everything is approved, proceed to P6 generation and editing.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
