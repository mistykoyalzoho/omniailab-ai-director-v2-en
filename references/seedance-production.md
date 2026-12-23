---
name: omniailab-seedance-production
description: Video production packaging — the 15-second rule, dialogue budget, shot relationships and continuity.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Seedance Production Packaging

## Contents

1. The 15-second rule
2. Dialogue budget
3. Shots and relationships
4. Continuity
5. Sound
6. Output template

## 1. The 15-Second Rule

- Each group runs at most 15 seconds, with timing reset to 0 seconds within the group.
- Each group must be copyable on its own: characters, setting, reference-image callouts, shots, performance task, dialogue, sound and constraints must not depend on preceding context that is not attached.
- Split long scenes into groups where "new information shifts emotion/power," not by a fixed word count.
- Give each group only one main performance task; the lingering aftertaste of the previous group is the baseline for the next.

## 2. Dialogue Budget

First extract all dialogue verbatim, then split into groups. Unless the user asks for a rewrite, do not drop or alter any lines.

Natural Chinese dialogue can be roughly estimated at 3–4 characters per second; emotional lines, pauses, breaths and reactions run slower. Do not fill all 15 seconds with speech; usually leave at least one dialogue-free reaction beat and a closing hold.

Write each line as:

```text
"Line" — volume; pace; pause before/after which word; stress; breath; line ending; what the face and hands are doing while speaking.
```

Land key lines on the listener's shot whenever possible. The speaker need not always be the subject of the frame.

## 3. Shots and Relationships

By default, enforce a locked-off camera: the camera is completely static, a single continuous take, same focal length and composition, with no dolly, pan, tilt, crane, orbit, handheld shake, zoom, focus pull, cut or transition. Only lift the corresponding item when the user explicitly specifies a camera move.

- Performance test: fixed close shot/close-up, single take, simplified environment and body movement.
- Family/relationship drama scenes: a medium close-up establishes distance, key lines cut to the listener's close-up, props or hands carry the relationship, then a held shot leaves room for the aftertaste.
- Standoff: stable composition, over-the-shoulder or two-shot; as pressure builds, characters can grow stiller; avoid unmotivated dolly, pan or tilt.
- Wordless reaction: clearly state the off-screen stimulus and the eyeline target; usually no need for extra cuts.
- Reserve extreme close-ups for the decisive leak; do not lock the whole scene on facial features.

Spatial elements should serve a function: a tabletop/doorframe is a barrier; a bowl/umbrella/key being handed over is a bridge; a document withheld is power; an old object is a memory trigger.

## 4. Continuity

Write a "continuity state" for each group:

- Character identity, hairstyle, wardrobe, wounds and screen-left/right positions;
- Setting, time, weather, key light direction;
- Prop positions and states;
- Which residue from the previous group the opening expression/posture carries over;
- How this group's final frame hands off to the next group.

When reference images exist, use the user's image numbers/character names and do not invent new appearances. Avoid conflicts between a "fixed face" and complex, large-scale performance.

## 5. Sound

```text
Vocal performance = volume + pace + breath + pauses + stress + line ending
```

Lock the vocal envelope first: keep the same mic distance and base gain throughout; adjacent lines get only small, continuous volume changes, with no auto-gain jumps or clipping. Prefer breath, pauses and line endings to escalate emotion, and avoid a repeated line suddenly getting louder the second time.

- For ambient bed, choose only 1–2 layers relevant to the drama, such as room tone, rain or distant traffic.
- Action sounds can serve as emotional punctuation, such as a cup rim lightly clinking, paper going still, keys being set down.
- Silence is not emptiness: note who is listening and which background sound becomes distinct at that moment.
- Prefer no BGM for restrained drama scenes; if using music, keep it low in presence and never cover breathing or dialogue.

## 6. Long-Scene Template

```text
Continuity overview:
[Characters/setting/props/lighting/screen direction]

Dialogue allocation:
Group 1: [Lines and estimated speaking time]
Group 2: ...

Group N | [Group title] | [Duration]
Continuity state: [Carried-over state]
Main performer: [Whose reaction is central]
Setting and shots: [Self-contained description]
Performance task: [This group's desire, mask, trigger, choice]
Timeline:
0-X s: ...
Dialogue and sound: ...
Final frame: [Emotional residue, props, eyeline and interface to the next group]
Negative constraints: [Base + risks specific to this group]
```

### Negative Constraint Strategy

Few and specific:

- Base: no subtitles or legible UI; stable faces and hands; natural, continuous motion. Do not add an on-screen watermark by default; when the user explicitly requests one, the watermark text uses only "OmniAiLab".
- Scene: e.g. for a micro-expression scene, "no sudden sobbing, no random head turns, no frequent blinking"; for a standoff, "no premature yelling, no villainous sneer, no shaky camera."
- This group: target the failure points, such as "the smile must not vanish completely the instant the answer is heard," "tears only form a thin wetness at the end and do not fall."

Do not list dozens of prohibitions unrelated to the scene; do not simultaneously demand "completely still" and "subtle natural breathing movement."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
