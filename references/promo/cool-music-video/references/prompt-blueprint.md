---
name: omniailab-promo-cool-music-video-prompt-blueprint
description: "Regular Generation Blueprint"—— Cool music video (15 second horizontal screen) Direction details: Final prompt word press "Project → refer to → creativity → music/lyrics/Performance → Vision/font → lens → Global Negative" sorting.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Regularly generate blueprints

The final prompt word is "Project → refer to → creativity → music/lyrics/Performance → Vision/font → lens → Global Negative" sorting. Execution instructions use `working_language`;The generated screen copy defaults to English-only Packed in English, the exact user text and necessary terminology remain intact. Not in the end prompt Write whitename cell data in it. Projects with characters must be read in front of the camera `performance-and-space.md`, complete the action family selection and spatial route first, and you cannot repeat temporary actions while writing.

Arrange Agent The entire paragraph must be completed and displayed first prompt, writing responsibilities cannot be delegated to executive level. There is only one subsequent video generation, and the same string that was shown is passed to the execution layer as is; sending only the character, style, lyrics, and action summary is a failure. Don't spread out low-level implementation details at the orchestration layer.

## length budget

H3 The input limit is 7000 character; character Skill The business hard scope is 5200–6800, security goals 5700–6500. All Chinese characters, English, paths, spaces, punctuation and line breaks are counted. lower than 5200 Usually it means that the execution layer compresses the complete prompt word into a summary and must be intercepted.

| block | Target cap |
|---|---:|
| Projects, references, core ideas | 650 |
| music, lyrics, performance | 1300 |
| Visual and dynamic font systems | 1050 |
| 8–10 Total shots | 3200 |
| Global and negative constraints | 550 |

Single lens control at 270–350 Characters, global materials, full font definitions and character locking are not repeated shot by shot. When adding information, give priority to adding the starting point of the action/exert force/Drop points, camera feedback, font layer movement, and music nodes; don't pile on abstract adjectives. When the draft exceeds the limit, delete repeated adjectives first, and then merge the global rules and adjacent shot descriptions; do not delete real references, actual lyrics, accurate English words, character actions,TYPE LAYER STACK, beat and character consistency. Write when accurate counting is not possible 8 mirror 5600 characters as targets.

## fixed structure

```text
[Project settings]
MiniMax H3, 15 Second,16:9, a retro trendy collage music short film, where the music and images are generated simultaneously.

[Reference material description]
Real material paths and respective uses; missing dimensions written AI Original.

[Core Creativity]
1–3 Sentences describe characters, spatial conflicts, musical movements and collage key visuals.

[Music, Lyrics and Performance]
Music Prompt: Music style,BPM, time signature,groove, drum set,3–4 sound 808 towards,4–6 audio question and answer motif, voice or instrumental only, rap flow/cadence, vocal layering, 0–15 Second paragraph structure and clear ending.
Vocal / lyric:Original rap/K-pop hip-hop according to Rap A1, Rap A2, Pre-hook, Hook 1, Hook 2, optional Response/ad-lib, Final tag Write 5–7 Write the actual lyrics; write down the internal syllables, the final syllables and the cadence change.BGM Write no vocals, no lyrics.
Character Acting: Summary 5–7 An action family, at least 4 space segment, space borrowing/Costume movement, still point and mouth shape/breathe/The relationship between eyes and rhythm.

[Visual and dynamic font system]
color wheel, imaging, main/Auxiliary fonts, four or more formats,TYPE LAYER STACK, space depth,4–6 There are already mirrored methods and hard-cut rules.

[Description of screen process]
Shot N — Time|Scenery/Lens | Space
Scene and characters: Action family:[mirror action family];Space section:[mirror section];Enter path → center of gravity/exert force → spatial or clothing contact → inertia/landing point → Lens feedback.
Typography: "EXACT ENGLISH TEXT";Character skeleton/scale/Material/color;Layer A/B/C(optional D) of depth, perspective, occlusion and readable moments.
Rhythm / Cut: Sound triggering and hard cutting methods.

[Global requirements and negative constraints]
Characters, skin texture, English accuracy, static and dynamic conflicts; face and costume changes, ordinary subtitles, single-layer text, garbled characters,Logo and soft transitions.
```

## regularity principle

- default 8–10 Mirror, click "Create → Hook → change/Take some time → Hook return → "Final closing" grouping; can be arranged inside the lens 1–2 Short beat changes. Each hard cut changes at least two of scene, space, orientation, or depth of text.
- Explicitly fill in shot by shot `action family` and `space segment`: Used throughout the film 5–7 different action families, at least 4 A coherent spatial segment; adjacent shots do not repeat the action family, and at least two more changes are made in the body axis, movement direction, spatial fulcrum, and lens relationship.
- At least 3 Mirror for large movements,2 The mirror generates real space borrowing force,1 Mirror uses clothing inertia,2 The mirror is the static point that connects the previous and the lower. palm touch/Cover the shot at most once, and don't make all transitions rely on camera shots or hands.
- The complete chain of actions must be written: entry path, center of gravity, force, contact, inertia/Drop point and camera feedback; avoid unexecutable empty words such as "twisting the body, cool gestures, and dancing freely".
- 15 Miao Music should have a beginning and an end: when the original song does not specify a genre, it defaults to K-pop hip-hop / trap-rap,according to Intro tag → Rap A → Pre-hook → melodic/chant Hook → Beat switch → Final tag Advance; leave a clear accent, tail, or clean stop on the last beat, don't repeat the same loop from beginning to end or fade out meaninglessly.
- Separation of singing lyrics and screen words: songs can be 5–7 Lines of continuous lyrics, the picture is still only extracted 3–6 An English visual keyword without turning all lyrics into subtitles.
- At least two shots are the dominant static points of the design, and at least three shots have characters making big moves; the rhythm of the picture and the rhythm of the packaging are jointly established.
- Each mirror has a semantic subject, and the same word is divided into Hero base, Print plate, Action/foreground, add if necessary Occlusion/recovery.
- The text on the screen is first completely readable, and then deformed, blocked, torn or withdrawn, and random pseudo-English is not generated.
- The complete prompt word displayed in the chat is the actual generated input; boundary tags, captions, and summaries are not allowed to be sent together.
- whole prompt Must contain at least 8 indivual `Shot`, and in each Shot Write separately in `Layer A`, `Layer B`, `Layer C` and `Rhythm / Cut`;You can't just say "there are three layers of fonts" once in the global paragraph.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
