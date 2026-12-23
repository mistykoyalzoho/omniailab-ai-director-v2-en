---
name: omniailab-music-scene
description: Music scenes and lip sync — song first, performance second; 12-second chunking and a lip lock make the model "perform" a finished song.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Music Scenes and Lip Sync (Getting the Model to Perform a Finished Song)

**Bottom line: video models will not perform your song.** Ask one to rap and you get a mouth flapping at thin air; ask it to generate music and it either refuses or hands you something you will fight in the edit. So **the music never comes from the model** — **the song is written and recorded first, and then the model "performs" it.**

## Position and Scope in This Pipeline

- **Handles only the generation and sync of music scenes**: song → chunks → black-frame video → prompts → lip lock. Genre, arrangement and mixing belong to music production and are outside this layer.
- **Relationship to the main pipeline**: music sequences still go through the full pipeline (P1 style lock, P4 storyboard, P5 prompts, P6 generation and edit); this layer is a **specialized add-on** to it. All shot-level rules (block order, the eleven iron rules, assets, blocking) **still apply as usual**.
- **Not counted as a separate sub-skill.**

## When and How to Invoke

| When | How to use it |
|---|---|
| **During P4 storyboarding** | First confirm the **song is final-mixed** (not a demo, not a version to be replaced later); chunk it per Section 2 and plan the shots for each chunk |
| **When writing P5 prompts** | For each music chunk, layer the two add-on directives from Section 3 on top of the standard block order |
| **During P6 generation** | **Turn off generated audio in the settings** (the critical step); generate chunk by chunk |
| **During the P6 edit** | Lay the song back under the silent picture; butt chunks together on **breath points** |

## 1. Why It Must Be "Song First, Performance Second"

- **The mouth is locked to the waveform**: the model **builds mouth shapes from the waveform**, so what drives it must be **the final vocal take**. **A demo you plan to replace later will not work** — the mouth shapes will be locked to a voice that does not exist.
- **It cannot generate music**: ask the model to generate music and you get either a refusal or something you have to fight in the edit.
- **Copyright checks**: if the model produces its own sound, the copyright check has something to catch and may block the take outright. **Turn generated audio off and there is nothing to block.**

## 2. The Pipeline (Six Steps, in Strict Order)

1. **Finish the song**: full verse, real vocals, final mix.
2. **Cut it into chunks of about 12 seconds** — the shot length the model handles reliably. **Cut points fall on vocal breath points, never mid-word.**
3. **Turn each chunk into a black-frame video file**: the video track is a **placeholder**; the audio track is **that chunk of the song**.
4. **Turn audio off when generating**: the vocal still drives the lip sync (the mouth is built from the waveform), but the clip comes back **silent**. **The copyright check has nothing to catch and cannot block the take.**
5. **Generate chunk by chunk** — one chunk at a time; never cram two chunks into one prompt.
6. **Edit**: lay the song back under the silent picture and **butt chunks together on breath points**, so the seams fall naturally on breaths.

## 3. Two Add-On Directives (Layered on Top of the Standard Block Order)

### 3.1 Add-On Directive One: This File Is the Song, and He Is Singing It

**Do not say "this is a reference," "this is a lip-sync guide," or "our workflow is..."** — the model has zero interest in workflow, and **meta-narration confuses it**. State only facts.

```text
@[Video1](video_1) — the song they are performing (this file carries the 12-second chunk of [Character Name]'s part).
The audio of this file is this live performance. He sings every syllable of this part —
the rap is nearly continuous, so his mouth rests only at this file's own breath points.
(This file's own picture is black filler — the picture never comes from Video1; only the audio track does.)
```

### 3.2 Add-On Directive Two: This Chunk's Lyrics + Hard Lip Lock + Mouth Ownership

**Writing out the lyrics helps the mouth shapes** — the model reads the phonetics and pre-shapes the vowels. **But text and audio will not line up at the edges, and there the file rules.**

```text
Lyrics for this chunk (as heard in Video1 — [THE FILE IS THE ONLY TRUTH]:
if this chunk starts or ends mid-line, the mouth follows [THE FILE], not this text):
"[Write the lyrics audible in this chunk here, word for word]"

Lip lock (hard) — [Character Name]'s mouth belongs to the vocal in Video1 and to nothing else.
Frame-accurate: every syllable is shaped the way it sounds; no lag, no drift, no frozen mouth —
if the mouth misses the timing of any beat, this take is void.

Mouth ownership — every intelligible word belongs to [Character Name].
Everyone else's mouths are [ALIVE] — open-mouthed laughter, cheering, a silent "hey" —
but they never mimic, echo, or mouth the lyrics.
```

## 4. Known Failures and Fixes

| Failure | Cause | Fix |
|---|---|---|
| Mouth flapping at thin air | No driving waveform was supplied, or a demo was driving it | Chunk from the **final mix**; include Add-On Directive One verbatim |
| Mouth shapes and lyrics misaligned at the start/end of a chunk | Text and audio edges do not line up | State explicitly: "**The file is the only truth**; mid-line, follow the file" |
| Other characters mouth the lyrics too | No "mouth ownership" clause | Add the "mouth ownership" section: other mouths are alive but do not mouth the lyrics |
| Two chunks in one take, rhythm scrambled | Chunk too long, or two chunks crammed into one prompt | One chunk at a time; **12 seconds is the reliable length** |
| A stutter at the seam | Cut point did not fall on a breath point | Cut only on **vocal breath points**, never mid-word |
| Copyright check blocks the generation | The model was allowed to produce sound | **Turn off generated audio in the settings** |
| Emotional break between chunks | Each chunk starts cold | Use the main pipeline's two cross-seam techniques: feed the tail of the previous chunk's last line into the start of this chunk |

## 5. Pre-Delivery QC

- [ ] Is the driver the **final-mix vocal**, not a demo?
- [ ] Is each chunk about **12 seconds**, with cut points on **breath points**?
- [ ] Has every chunk been made into a **black-frame video file** (placeholder video track, song chunk on the audio track)?
- [ ] Is **audio turned off** in the generation settings?
- [ ] Does Add-On Directive One use the "**this is the song, and he is singing it**" phrasing, with **no** workflow narration?
- [ ] Does the lyrics block include the "**the file is the only truth**" edge rule?
- [ ] Are both the **hard lip lock** and **mouth ownership** clauses present?
- [ ] In the edit, is the song laid back under the silent picture with seams on breath points?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
