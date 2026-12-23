---
name: omniailab-production
description: P6 Generation, Editing and Final-Cut QC Standards — OmniAiLab infinite-canvas execution and delivery checklist.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# P6 OmniAiLab Generation, Editing and Final-Cut QC

## 1. Stage Position and Goals
P6 is the final stage of the pipeline, coming after all video prompts have been approved. The goal is to complete video generation, audio production, editing and assembly, subtitling and final export on the OmniAiLab infinite canvas, and to guarantee delivery quality through the QC checklist. P6 is the only stage that actually calls OmniAiLab to generate video.

This document is a general production standard. References to *Floor 17* and its assets are illustrations from the sample project only (`examples/floor17_script.md`); in actual execution, always substitute the assets, IDs and emotional-curve beats confirmed in P0–P5 of the current project.

## 2. Setting Up the OmniAiLab Canvas
### 2.1 Project Initialization
1. Open [omniailabx.com](https://www.omniailabx.com/) in a browser and log in
2. Click "Start Creating" to enter the infinite canvas
3. Name the project: `"ProjectName"_version_date`, e.g. `"Floor17"_v1_20260905`
4. Set the canvas aspect ratio to 16:9 (matching the whole film)

### 2.2 Uploading Assets
Before building any nodes, upload all pre-production assets to the OmniAiLab asset library:
- Approved character sheets (R01, R02...)
- Character turnaround boards (backup, for when back/side details are needed)
- Prop master boards (P01, P02...)
- Set master boards (S01, S02...)
- First frames (Shot01, Shot02...)

Naming convention: `Type_ID_Name.png`, e.g. `R01_CharacterName_Approved.png`, `S01_SetName_LightingState.png`, `Shot07_ShotName.png`.

### 2.3 Node Build Order
Create nodes on the canvas in the following order, laid out left to right:

```
[Asset Area] → [Script Node] → [Image Nodes×N] → [Video Nodes×N] → [Audio Nodes×N] → [Edit Node] → [Export]
```

**Step by step:**
1. **Asset area**: Drag the uploaded assets to the left side of the canvas as a reference library
2. **Script node**: Double-click an empty area of the canvas → choose "Script Node" → paste the locked script → click Generate
3. **Image nodes**: Create one image node per shot, enter the P4 first-frame prompt, upload the matching reference images, and generate the first frame
4. **Video nodes**: Create one video node per shot and connect each image node's output to the video node's input
5. **Batch binding**: Marquee-select all image and video nodes → right-click "Batch Connect" to pair them automatically in order
6. **Audio nodes**: Create voice-over, BGM and sound-effect nodes
7. **Edit node**: Connect all video node outputs to the edit node, arranged in order
8. **Export node**: Connect the edit node output to the export node

### 2.4 Node Parameters
**Image nodes:**
- Model: choose by scene (Seedream for characters; Nano Banana Pro/Flux for environments)
- Aspect ratio: 16:9
- Reference images: upload per the P4 standard (approved character sheet > set master board > prop master board)
- Prompt: paste the first-frame prompt generated in P4

**Video nodes (critical):**
- Model: set per the P5 parameter table (Seedance 2.5 / Kling O3 / Vidu)
- Duration: set per the shot list (5s / 3s / 10s...)
- Aspect ratio: 16:9
- Input mode: image-to-video, with the first frame as input
- Reference images: first frame + approved character sheet
- Prompt: paste the full video prompt generated in P5

## 3. Batch Generation Workflow
### 3.1 Generation Order
1. Generate all first frames (image nodes) first and approve them one by one
2. Only after every first frame passes, batch-generate the videos
3. Generate videos in shot order, but do the key shots (climax, VFX) first and transitional shots after
4. Check each video immediately after it is generated; regenerate failures on the spot rather than saving them for the end

### 3.2 Batch Operation Tips
- Marquee-select multiple video nodes → right-click "Batch Generate" to queue them together
- OmniAiLab supports parallel tasks; queuing 3-5 shots at a time is recommended
- You can keep preparing audio nodes while generation runs
- Failed nodes display an error; click Retry, or revise the prompt and regenerate

### 3.3 Tracking Generation Progress
Track the status of every shot in a table:

| Shot | First-Frame Status | Video Status | Retries | Notes |
|---|---|---|---|---|
| 01 | ✅Passed | ✅Passed | 0 | |
| 02 | ✅Passed | 🔄Generating | 0 | |
| 05 | ✅Passed | ❌Failed | 1 | Character drift; regenerated with added reference image |

Status markers: ⬜Pending / 🔄Generating / ✅Passed / ❌Failed, redo needed

## 4. Audio Production
### 4.1 Voice-Over
- OmniAiLab audio nodes support AI voice-over
- For each principal character with dialogue, match a voice to their age, identity and tone (e.g. for a tired, tense female voice, pick a low timbre with a slower delivery)
- Voice-over parameters: set speed, pitch and emotion per character and scene (e.g. 0.9x speed, lower pitch, tired/tense)
- After generation, align the voice-over with the picture so lip movement roughly matches (precise lip sync is not required)

### 4.2 BGM
- Overall BGM principle: follow the P1 music bible (e.g. a minimalist low-frequency drone for thrillers/dramas, never wall-to-wall)
- Entry / build / peak / exit: set against the P0A emotional-curve beats and the shot list — e.g. enter barely audible on the first escalation shot, reach full strength at the film's highest peak, and cut out abruptly on the final fade to black, leaving only ambience
- OmniAiLab BGM node: enter the musical-language description approved in P1 (instrumentation, rhythmic texture, frequency bias, dynamics and space), with duration matching the whole film

### 4.3 Sound Effects
Following the script's spatial chain and the shot list, list every required ambience and sound effect line by line (select from the OmniAiLab SFX library or upload your own), covering at minimum:
- Room tone (runs through the main locations as the ambient bed, kept low)
- Location signature sounds (e.g. fluorescent-tube hum in a corridor, mechanical drone in an enclosed space)
- Sync action effects (footsteps, door/switch mechanisms, button presses, etc.)
- Non-verbal vocals (breathing, panting, sighs, etc., for tense shots)
- Emotional stingers (short accent hits for key turns and jump scares)

Sound layering: ambience (room tone) → action effects (sync events) → stingers (scare beats), with volume decreasing across the three layers.

## 5. Editing and Export
### 5.1 Edit Node Operations
1. Drag all video nodes onto the edit timeline in shot-number order
2. Adjust each shot's in and out points so the action matches across cuts
3. Transitions: hard cut by default; special transitions per the shot list (fade in/out, etc.)
4. Layer the audio tracks: dialogue track + BGM track + SFX track, with levels set separately
5. Add subtitles: overlay dialogue subtitles and end credits on the specified shots per the shot list

### 5.2 Pacing Adjustments
- Check pacing against the P0A emotional curve: are tension shots short enough, are breathing spaces long enough?
- Keep total running time within ±2 seconds
- If the cut runs long, compress the establishing shots (shots 1-3) first; never compress the climax
- If the cut runs short, extend the breathing spaces and the hold on the climax

### 5.3 Export Settings
- Resolution: 1080p (1920×1080)
- Format: MP4 (H.264)
- Frame rate: 24fps (matching P1)
- Audio: AAC, 320kbps
- Color: Rec.709
- Preview the entire film at least twice before export

## 6. Final-Cut QC Checklist
Check every item before export; if any item fails, fix it and re-export:

### 6.1 Character Consistency
- [ ] Every principal character's face shape, hairstyle, wardrobe, accessories and props are consistent across all shots
- [ ] Supporting characters, silhouettes or transformed states remain in the state specified by the script in every shot they appear
- [ ] No shot shows a changed face, hairstyle or outfit
- [ ] Character build and height proportions are consistent across shots

### 6.2 Set and Lighting
- [ ] The spatial layout of the same set is consistent across shots
- [ ] Light direction and color temperature do not jump between consecutive shots
- [ ] Overall exposure stays dark; no shot is suddenly too bright
- [ ] Prop position and state are continuous (e.g. a handheld prop being passed, dropped or handed over needs a transition)

### 6.3 Shots and Pacing
- [ ] All shots are in shot-list order
- [ ] Each shot's duration matches the shot list (±0.5 seconds)
- [ ] Shot sizes vary rhythmically, with never 3 consecutive shots of the same size
- [ ] Camera movement is not overused; no more than 3 push-ins in the whole film
- [ ] Action matches naturally, with no jump cuts or duplicate frames

### 6.4 Audio
- [ ] Voice-over is clear and in sync with picture
- [ ] BGM entry/exit points are correct, with no abrupt cut-offs
- [ ] Sound effects are in sync with action (button sound matches the button press)
- [ ] No clipping, excessive noise floor or missing audio
- [ ] Ambience lingering after the cut to black carries atmosphere

### 6.5 Technical Quality
- [ ] Export resolution is 1080p with no blur
- [ ] No watermarks, platform logos or stray text
- [ ] Playback is smooth, with no stutter or artifacting
- [ ] File size is normal (about 20-50MB for 30 seconds)
- [ ] Sufficient black at head and tail (0.5 seconds of black at the start, 1 second at the end)

## 7. Cost and Efficiency Optimization
### 7.1 Model Cost Control
- First run all shots quickly through Seedance 2.0 Fast as a test pass
- Pick out the key shots (climax, VFX, character close-ups) and refine them with Seedance 2.5 / Kling O3
- Transitional shots (walking, empty shots) are fine with the Fast version
- Estimated cost for a 30-second short: 8-12 video generations + 8-12 image generations

### 7.2 Time Estimates
- Pre-production assets (P0-P3): 1-2 hours
- Storyboard and first frames (P4): 1-2 hours
- Video prompts (P5): 30 minutes
- OmniAiLab generation (P6): 2-4 hours (including waits and retries)
- Editing and export: 30 minutes
- Total: about 5-8 hours to the first cut

### 7.3 Version Control
- Export a new version after every major revision, named `ProjectName_v1.mp4`, `_v2.mp4`
- Keep all first frames and video clips; do not delete them
- When revising, regenerate only the affected shots; never redo the whole film
- Once the final version is approved, save the entire canvas project as a template so the workflow can be reused

## 8. Deliverables
On completing P6, you must deliver:
1. Final film MP4 (1080p / 16:9 / 24fps)
2. All storyboard first frames (packaged)
3. All video clips (unedited, packaged)
4. OmniAiLab canvas project link (reusable)
5. Final-cut QC report (item-by-item checklist results)
6. Project asset pack (character/prop/set images + prompt documents)

End of pipeline.

## 9. Editing: Five Stages to Picture Lock

The film's edit always follows five stages, with no skipping:

1. **Assembly** — string all scenes together in script order, **ignoring pacing**. Purpose: see the whole film, and find where it sags and where footage is missing.
2. **Rough cut** — start working on pacing, trimming and reordering. **The list of shots needing regeneration is produced at this stage.**
3. **Generation supervision** — QC rework: regenerate bad shots, clear out blurry ones, and catch whatever doesn't hold up before the fine cut.
4. **Fine cut** — precise fitting; hold a cold-audience test screening (viewers who owe you no favors).
5. **Picture lock** — after picture lock, **no new generations except emergency fixes**, and the color and sound departments must be notified.

## 10. Transitions Are Designed, Not Found

Because every shot is generated separately, **each cut point must be designed like a stunt**:

- Match every cut on **direction of movement + sound**: the shadow of a cup sweeps across frame and hands off to a cash-register drawer sliding open; a windshield wiper crosses the lens and cuts to a wisp of smoke crossing on the same axis.
- Generate **8 extra frames of handle at the head and tail** of every clip (set during P6 batch generation).
- Place the cut on the frame where the wipe element **fills at least 90% of the frame** — **never wait for it to finish passing**.
- The transition list is produced alongside the storyboard in P4/P5 (which cut point, which element covers it, how much it covers, what sound goes with it); don't leave it to be hunted for at the editing desk.

## 11. Color Matching and Sound Design

- **Grading**: every generation comes with its own baked-in grade, so the grading job is **matching** — pulling adjacent shots into one look and pushing night footage darker than any model is willing to go. The base recipe comes from P1's per-timeline lock (see Section 3.4 of `PROMPT-DOCTRINE SKILL.md`).
- **Sound is design-led**: room tone, paper, metal, machinery, city; one low-frequency thud per transition, **at the same level, never accelerating**.
- **Score policy (relation to P1)**: by default the P1 sound bible governs (including BGM entries and exits). When the project is positioned as **restrained realism** (crime / mystery / auteur-realist shorts), the recommended policy is **"no score within scenes, sound design only"** — in that case this section takes precedence: the quiet is not a budget issue; this film is simply that quiet.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
