---
name: omniailab-emotion
description: Emotion sub-skill — emotional premise, inner/outer dual lines, emotional beats, eyeline targets and the vocal envelope, plus character-permission isolation and failure repair.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# EMOTION — Emotion Director (emotion-layer sub-skill)

## Role and boundaries within this pipeline

This file is the **emotion-layer sub-skill** of the OmniAiLab AI Director skill, alongside ACTING (performance), LIRA (image) and CINEDANCE (video prompts). It is responsible only for "how emotion happens within a relationship" and "how to keep it from being ruined by common generation failures"; it is not responsible for shot design, nor for the overall sound tone of the film.

Three boundary rules (important; they take precedence over the defaults inside this file):

1. **Camera conventions defer to the main pipeline.** Shots, camera movement and cutting are ultimately governed by P4 storyboard design and P5 parameters. This file's default of "locked-off camera, single take, camera completely static, no push/pull/pan/track, no cuts" is a **complete positive camera lock**, applied in full **only when the shot is itself designed as a locked-off shot in the main pipeline**; it must not override camera moves and cuts already confirmed in P4.
2. **Sound conventions defer to the main pipeline.** This file's "no BGM, no subtitles" is the default for **single-shot emotion-layer descriptions** and does not apply to the whole film. Film-wide BGM, subtitles and SFX layering still follow the P1 sound bible and P6.
3. **Division of labor with ACTING.** ACTING governs "how the performance holds up" (objective, obstacle, tactics, beats, subtext, body, vocal identity); this file governs "how emotion happens and leaves an aftertaste" (emotional premise, inner/outer dual lines, delay—offset—asymmetry—sparseness—residue) plus "generation failure prevention" (character-permission isolation, action-contact boundaries, visual vocabulary sanitization, sound continuity, failure-repair table). Both are used together in P4 shot-by-shot work and P5 composition.

Platform convention: `Seedance` in this document always refers to **Seedance 2.5**, the model deployed on the **OmniAiLab** video node. Watermarks and credits are always `OmniAiLab`; no other brand appears.

## Naming boundary (to avoid confusion; important)

There are two "emotion" files in this skill, at entirely different levels and stages; never substitute one for the other:

| File | Level | Stage | Content |
|---|---|---|---|
| `emotion_curve.md` | **Whole film** | P0A | Film-wide emotion curve chart, 8–14 nodes, a single audience tension / emotional impact curve |
| `shot-emotion-engine.md` | **Single shot** | P4 / P5 | Single-shot emotion engine: emotional premise, inner/outer dual lines and eight beats within one shot |

Video prompts use the **single-shot** level (`shot-emotion-engine.md`); P0A image output uses the **whole-film** level (`emotion_curve.md`).

## Required reading

Read in full for every task:

- [shot-emotion-engine.md](shot-emotion-engine.md): single-shot emotion engine — inner/outer dual lines, emotional beats, eyelines and naturalistic performance.
- [generation-guardrails.md](generation-guardrails.md): locked-off camera, character isolation, action boundaries, vocabulary sanitization, sound continuity and failure repair.

Read as needed:

- With dialogue, multiple characters, over 15 seconds, or when production grouping is needed, read [seedance-production.md](seedance-production.md).
- When choosing visible signals or diagnosing a puppet-like performance, read [performance-palette.md](performance-palette.md).

## Workflow

Write emotion as the process of a character handling an event within a relationship. First define who can do what and how camera and sound stay stable, then design why the character holds back and how the body leaks; do not just pile up expression labels or after-the-fact prohibitions.

### 1. Extract the material and adopt safe defaults

Extract characters, relationships, setting, inciting event, action/props, dialogue, duration, aspect ratio, reference images, target emotion and end state. When information is missing, make conservative assumptions and flag them briefly.

Defaults: 10–15 seconds, realistic performance, natural production sound; camera defaults to locked-off, single take, completely static, no push-in or pull-out, no pan or track, no crane or orbit, no zoom, no cuts, focal length and composition unchanged (**the camera part applies only when the main pipeline has this shot as locked-off; see "Boundary rules" above**). The single-shot emotion layer by default lays no BGM and adds no subtitles; film-wide BGM and subtitles follow P1/P6. By default, do not add an on-screen watermark; if the user explicitly asks, use only `OmniAiLab`.

Release the corresponding camera lock only when the user explicitly requests a specific camera move; even then, schedule only one simple move with an emotional function.

### 2. Establish the five generation contracts first

Before the timeline, specify:

1. **Lead performer**: only who owns changes in emotion, face, breath, voice and active action.
2. **Supporting characters**: define each one's permitted state; still, unconscious, dead or off-screen characters must not inherit the lead's effects.
3. **Contact boundaries**: state the permitted contact points, the end point of each action and the gap that is always maintained; avoid open-ended words like "approach, press close, lean against".
4. **Camera lock**: locked-off camera, single take, no camera movement and no cuts; declare that composition, focus subject, foreground and background stay unchanged. (**If the main pipeline has already specified a camera move for this shot, this section instead follows P4's camera-move description and does not apply the full lock.**)
5. **Vocal envelope**: specify mic distance, base level, peak ceiling and how it changes between lines across the whole segment; forbid sudden gain increases.

### 3. Write a one-sentence emotional premise

Use: `The character wants ___, but must ___; when ___ happens, they first ___, then ___, and finally choose ___, but are left with ___.`

It must contain desire, cost/mask, stimulus, processing delay, choice and aftertaste. If the user gives only "sad, happy, breaking down", first fill in the specific object, the cause, and why it cannot be expressed right away.

### 4. Design sparse inner/outer dual lines

- Inner line: what changes in the character's understanding or relationship.
- Outer line: what the audience can see or hear.

For each beat choose only 1 primary signal and 1 secondary signal, plus 1 prop or environmental echo if necessary. Priority: gaze/focus → breath/pause → lips or jaw → hands and props → posture/distance → large movements.

Do not drive all the facial features at once. Do not use precise pupil sizes, angles, muscle names or dense second-by-second actions that the model struggles to execute stably.

### 5. Shape a natural performance arc

Choose 3–7 beats depending on duration:

`Baseline/mask → stimulus → cognitive delay → body reacts first → control → small leak → choice/action → emotional residue`

Execution rules:

- Let the information arrive first, then let the emotion form; leave processing time after the key stimulus.
- Let gaze, breath, expression and action happen slightly in sequence; do not demand synchrony.
- Add realism with one slight asymmetry or self-correction.
- The peak must be reached by a continuous rise from the previous stage; no single line may suddenly carry the whole outburst.
- The ending does not reset to zero; keep the changed focus, breath, grip, posture or an unfinished action.

### 6. Design the eyes separately

Assign a few real targets per segment, e.g. the other person's eyes, mouth, an object in hand, a spot beside the shoulder, or the exit. State clearly why the gaze shifts; the eyes move first and the head follows naturally a moment later.

When lively, bright eyes are needed, use "clear focus, stable small catchlights, natural complete blinks, eyelids shifting slightly with attention". Unless the story clearly requires crying, never use any words related to liquid, moisture or the visuals of crying, including in negative sentences. Do not express emotion through sudden pupil dilation or constriction.

### 7. Design relationships, actions and sound

- For key lines, favor the listener's reaction; make clear who is speaking and who is the subject of the frame.
- Give every action a start, a process, an end and a resting state; intimate or high-risk contact must have spatial boundaries written out.
- Keep volume continuous within a line and across adjacent lines. Express escalation through breath completeness, speaking rate, pauses, stress and line endings; avoid "suddenly raising the voice, screaming, exploding".
- If shouting is truly needed, schedule at least one transitional beat and write "keep the same mic distance and base gain, peaks without clipping".

### 8. Sanitize the prompt

Before output, search for every visual/action concept you do not want to appear. Do not name them repeatedly in negative constraints, because the model may ignore the negation and reinforce the noun. Rewrite them as mutually exclusive positive states:

- Don't write "moist but not tearing"; rewrite as "catchlights clear and stable, the area around the eyes unchanged in appearance".
- Don't just write "no kissing"; rewrite as "both faces always keep a clear gap; hands touch only shoulders, back and wrists".
- Don't just write "the dead don't cry"; rewrite as "the supporting character's face is dry and matte, constant in appearance, with no active reactions".
- Don't just write "no random camera moves"; rewrite as the full camera lock (or follow P4's camera-move description).

Keep only negative constraints the model genuinely needs and that will not reinforce the failure object.

### 9. Assemble the Seedance prompt

Each group is at most 15 seconds, timed from 0 seconds within the group. Beyond 15 seconds, split into groups at emotional or power turning points; each group is self-contained with the generation contracts, setting, characters, timeline, dialogue, sound and continuity.

Default output structure:

```text
Emotional premise:
[desire, mask, stimulus, choice, aftertaste]

Seedance copy-ready prompt:
[duration, aspect ratio, setting, lighting, locked composition]

Generation contracts:
Lead performer: ...
Supporting characters: ...
Contact boundaries: ...
Camera lock: locked-off camera, single take, camera completely static, no push/pull/pan/track, no zoom, no cuts, focal length and composition unchanged. (If P4 has already specified a camera move for this shot, follow that move instead)
Vocal envelope: ...

Performance task:
[character objective, hidden tactic, trigger and decision]

Timeline:
0-X s: ...
...

Dialogue and sound:
[per-line volume, speaking rate, breath, pauses, stress, line endings and continuity]

Key controls:
[the 3–6 most important controls]

Negative constraints:
[a few constraints that do not reinforce the failure object]
```

If the user only wants the prompt, omit the analysis and output the copy-ready text directly.

## Quality gate

Check each item before output:

- Is there exactly one clearly defined lead performer, and do the other characters have independent, mutually exclusive states?
- Are contact points, action end points and facial gaps specified, ruling out the model adding intimate actions on its own?
- Is the camera handling consistent with the main pipeline — if the shot is locked-off, is the full camera lock written and every conflicting camera-move word removed; if P4 has specified a camera move, is it executed per the storyboard without mistakenly applying the lock?
- Is there a cognitive delay, restraint/leak, a choice and a non-zero aftertaste?
- Do the eyes have a few clear targets, avoiding a dead stare and excessive pupil control?
- When crying is not needed, is the prompt completely free of related visual semantics, including in negative sentences?
- Are emotional intensity and vocal volume continuous, with no single line jumping a level?
- Are still, unconscious or dead characters locked as constant in appearance with no active reactions?
- Is every group at most 15 seconds, timed from 0, and independently copyable?
- Are the positive instructions, timeline and negative constraints free of conflicts with each other?
- Do public-facing names, author, copyright, site identifiers or watermarks use only `OmniAiLab`, with no invented URLs?

If too long, compress in this order: decorative image-quality words → secondary appearance details → repeated signals → secondary ambient sound. Keep the generation contracts, trigger, primary signals, action boundaries, dialogue, vocal envelope, camera lock, choice and aftertaste.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Copying, distribution or redistribution without authorization is prohibited.
