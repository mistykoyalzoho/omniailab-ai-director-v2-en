---
name: omniailab-storyboard
description: P4 storyboard design and first-frame generation standards.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# P4 Storyboard Design and First-Frame Generation

## 1. Stage Position and Goal
P4 comes after scene asset confirmation and before video prompt generation. The goal is to break the script into an executable shot sequence, define shot size, angle, camera movement, duration, content and sound for each shot, and generate a first frame. The storyboard is the core bridge between pre-production assets and video generation.

## 2. Director's Breakdown
### 2.1 Breakdown Principles
- Break down by dramatic beats, not by the script's paragraphs
- One shot = one indivisible unit of dramatic action or emotion
- A 30-second short should have 6-10 shots; 1-3 minutes should have 15-30 shots
- Every node of the emotional curve maps to at least one shot
- Shots in breathing zones can run slightly longer; cuts speed up in the climax zone

### 2.2 Shot Duration Rules
- Establishing shot (environment/entrance): 3-5 seconds
- Action shot: 2-4 seconds
- Emotional close-up: 3-6 seconds
- Climactic reveal: 5-10 seconds (slow push-in or locked-off)
- Transition/black screen: 1-2 seconds
- No single shot may exceed 15 seconds (OmniAiLab's single-shot generation limit); anything longer is split into two shots

## 3. Shot List Format
Every shot must output the following fields as a Markdown table:

| Shot No. | Duration | Shot Size | Angle | Camera Movement | Frame Content | Characters/Props | Scene | Sound | Emotional Intensity |
|---|---|---|---|---|---|---|---|---|---|
| 01 | 5s | Medium shot | Profile | Slow tracking | [specific frame description] | Lin Wan/phone | S01 corridor | Footsteps + electrical hum | 2.5 |

### 3.1 Field Definitions
- **Shot size**: extreme wide shot/wide shot/medium shot/medium close-up/close-up/tight close-up/extreme close-up
- **Angle**: eye level/high angle/low angle/over-the-shoulder/POV/from behind
- **Camera movement**: locked-off/slow push-in/slow pull-out/lateral truck/tracking/subtle handheld/crane
- **Frame content**: specific down to character action, expression, position and lighting changes; never write abstract descriptions such as "she is scared"
- **Characters/props**: reference confirmed character IDs (R01/R02) and prop IDs (P01/P02)
- **Scene**: reference confirmed scene IDs (S01/S02) and lighting state
- **Sound**: ambience/action sound effects/dialogue/BGM, specific down to the sound content
- **Emotional intensity**: 0-10, mapped to the P0A emotional curve nodes

### 3.2 Blocking Data (required for multi-character or multi-object shots)
Following `BLOCKING SKILL.md`, establish a **blocking baseline** for each scene and output blocking data for every shot; descriptions of position and facing in the shot list's "Frame Content" must be translated from the blocking data.

- All shots in the same scene **share one blocking baseline**: coordinates, facing, pose and weapons of characters present, plus prop positions and the camera reference.
- Each shot writes only the character fields that **change** in that shot; unchanged characters inherit the baseline and are frozen (`locked`).
- A moving character must be given a `movementPath` or "start/end coordinates + duration"; writing only "walks over" is not acceptable.
- On every cut, check the twelve inherited items one by one (characters present / geographic layout / left-right relationships / eyeline targets / lighting direction / wardrobe / wounds / weapons in hand / hand state / attachment continuity / object state / emotional progression).
- Output four sections: [Blocking Summary] [Blocking Data] [Assumptions and Risks] [Scene Data (`SCENE_JSON`)].
- See `blocking-stage-schema.md` and `blocking-weapon-library.md` for data fields and weapon IDs; **director's console parameters (aspect ratio / fov / duration) do not go into the prompt body**.

Simple shots with a single character and single object that do not share space with other shots may omit blocking data; **as soon as a second character or a second prop with a carrying relationship appears in the scene, the whole scene switches to mandatory**.

### 3.3 Pacing Check
After the shot list is complete, check that:
- Every emotional curve node has a corresponding shot
- Total shot duration ≈ target running time (±10% allowed)
- Shot sizes vary rhythmically, with no more than 3 consecutive shots at the same size
- Camera movement is not overused; no more than 3 slow push-ins in the whole film
- Sound design is layered, not wall-to-wall BGM in every scene

## 4. First-Frame Generation
### 4.1 Generation Principles
- **Every shot must generate a first frame before image-to-video**; direct text-to-video is prohibited
- First frame = the shot's opening frame, which determines the video's starting state
- The first frame must use the corresponding character approval sheets, scene master plates and prop master plates as reference images
- The first frame's lighting, color and composition must match the shot list

### 4.2 First-Frame Prompt Template
```text
[P1 style prefix, must be copied in full]
[Shot size], [angle], [opening composition of the camera move].
[Specific frame description: where the character is (translated from this shot's blocking data, not reworded), what action, what expression, what the lighting is doing].
Scene: [scene ID and description, referencing the spatial structure and lighting of the S0X scene master plate].
Character: [character ID], strictly keep the face shape, hairstyle, wardrobe and ID badge from the reference image; do not change identity.
Props: [prop ID and state].
Lighting: [specific light source direction, color temperature, exposure], consistent with the scene master plate.
Only [number of characters] characters in the scene, no extra people, no extra text, no watermark (except when this shot's script requires Chinese text on screen, in which case write it precisely with image2.5 per P4 rules).
Live-action cinematic texture, 16:9 landscape composition.
```

### 4.3 P1 Style Prefix (fixed text, must open every first-frame prompt)
```
ARRI Alexa Mini digital cinema camera texture, Cooke S4i prime lenses, 16:9 frame at 24fps, predominantly practical lighting, exposure 1 to 2 stops under, deep shadows that retain detail, cool blue-gray palette, slight digital noise, matte materials, no HDR bloom and no unmotivated rim light, no video-game CG look.
```
> Note: this prefix is an example; in actual use it must be replaced with the "Film-Wide Style Lock" text confirmed in the project's P1 stage.

### 4.4 Reference Image Upload Order
OmniAiLab image nodes support up to 6 reference images, ordered by priority:
1. Character approval sheets (one for each character appearing in the shot)
2. Scene master plate (for the corresponding lighting state)
3. Prop master plates (key props appearing in the shot)
4. Character design sheet (when back/side details are needed)

### 4.5 First-Frame Acceptance
Check frame by frame:
- Character identity matches the approval sheet (no face, hairstyle or wardrobe changes)
- Scene spatial structure matches the scene master plate
- Lighting direction and color temperature match the P1 baseline
- Composition matches the shot list's shot size/angle
- Prop positions and states are correct
- Character positions, facing and left-right relationships match this shot's blocking data; unchanged characters are exactly as in the previous shot, with no teleporting
- No extra people, extra text or watermarks (Chinese text required by this shot's script is not extra and must be rendered precisely with image2.5)
- 16:9 landscape composition

When a first frame fails, rewrite only the failed fields; do not append a history of revision notes. Move to P5 once all first frames are confirmed.

## 5. Shot Continuity and Transitions
### 5.1 Transition Types
- Hard cut by default; over 90% of the film uses hard cuts
- Special transitions must be marked: fade in/out (fade), dissolve, match cut
- Flashy transitions (spins, zooms, page turns, etc.) are prohibited

### 5.2 Axis Rules
- Dialogue/action shots in the same scene must hold the 180-degree line
- Crossing the line requires a clear camera-movement motivation
- In enclosed spaces such as elevators, watch for directional consistency in mirror reflections

### 5.3 Action Continuity
- The ending action of one shot = the starting action of the next
- Character positions, eyeline direction and props in hand must be continuous
- Lighting changes need a trigger (lights switched on/off, a door opening/closing, moving under a different light source)

## 6. OmniAiLab Storyboard Node Integration
- On the OmniAiLab canvas, each shot = one image node + one video node
- The image node generates the first frame and its output is wired to the video node
- Batch operation: marquee-select all first frames → bind video nodes in one click
- Export the shot list as CSV or Markdown and save it as a project document
- First-frame naming convention: `Shot01_5s_MediumShot_Profile.png`
- The OmniAiLab script node can auto-generate a first-draft storyboard, but it must be manually reviewed and revised against these standards before use

## 7. Deliverables
On completion of P4, deliver:
1. The complete shot list (Markdown table with all fields)
2. A first frame for each shot (16:9, count = number of shots)
3. The generation prompt for each first frame (copyable, for reproduction or revision)
4. Shot pacing notes (total running time, average shot length, distribution of climax points)
5. Blocking data for every multi-character / multi-object shot ([Blocking Summary] + [Blocking Data] + [Assumptions and Risks] + `SCENE_JSON`), with one shared blocking baseline per scene

Once everything is confirmed, move to P5 video prompt generation.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution prohibited.
