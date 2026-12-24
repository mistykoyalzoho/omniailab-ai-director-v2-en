---
name: omniailab-promo-cinematic-title-sequence-h3-prompt-contract
description: "MiniMax H3 Title and 15 Second notice generates contract"—— Movie and TV series openings (title sequences) Directional Details: Generate final_h3_prompt time to read.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# MiniMax H3 Title and 15 Second notice generates contract

generate `final_h3_prompt` time to read. The goal is to make H3 Directly execute visible, audible, and timeable 15 Movies are produced in seconds, without outputting creative proposals, internal ledgers, effect name lists, or downstream rewrites. brief.

## 1. Parameters and one-time draft

- default:MiniMax H3, 15 Second,16:9, 2K, 24fps, synchronously generate music and environmental sounds.
- only in `TRAILER_FLOW_STATE=ready_to_compile` and `scope_confirmed=true / design_confirmed=true / reference_scope_confirmed=true / proposal_confirmed=true` Time compilation; there is a reference picture but the purpose is not completed Gate return when Gate 3, does not generate build instructions Prompt.
- Legal frame sizes, durations and reference modes are subject to the current capability summary.
- Write the prompt in natural English; keep on-screen text exactly in the language locked in `TITLE_BIBLE`.
- hard range `5000–7000` character, target `5600–6500`.
- Write it in one go according to the stable structure, and count it once after the first draft is completed; when it goes out of bounds, it only does one silent modification, then counts and locks it. The third round of trial calculations, sentence-by-sentence replacement of characters, and live streaming of counts to users are prohibited.
- When insufficient, add "visible actions, main effects, support feedback, font process, transition cause and effect in the new scene"; when excessive, delete internal fields, repeated adjectives, repeated identities, repeated boundaries and detailed music descriptions. Accurate text, story cause and effect, scene changes and main effects cannot be compressed.
- Reuse material responsibilities, poster expansion ranges, scene conditions, transition points, and main calibration that have been displayed and locked before user confirmation; no temporary rewriting, no new questions, media analysis, independent verification rounds, or character counts during compilation.

for internal use `TITLE_INPUT / STORY_SPINE / CAMERA SCORE / EFFECT MAP / TEXT LEDGER / TYPE PROGRAM SCORE / Number of characters` Not entering final build Prompt. final Prompt only keep H3 Content that can be directly seen, heard, and acted upon.

## 2. unique build execution

If there is no material, use the current legal plain text path; if there is material, select the reference method based on the latest capability summary and retain all confirmed materials. Only when all generated instruction locks are passed and the status is entered `ready_to_dispatch` only after `final_h3_prompt` and in the same assistant turn Execute directly.

Display and execution must read the same locked string. Not allowed to go through the second one writer, a summary file, or another version of the "Generate Instructions" Prompt"Transfer; may not be summarized, shortened, translated, polished, rearranged or serialized before execution.

When the verification fails, only the missing capability information will be filled in, using the same character-level Prompt, material sequence and setting reissue. During runtime, the user is explicitly told that the instruction has been generated; if it is completed but the output contains a runtime error, it is still treated as a failure.

Generate instruction lock:

```text
scope_confirmed=true
design_confirmed=true
proposal_confirmed=true
prompt_length=5000..7000
type_program_complete=true
camera_plan_complete=true
transition_plan_complete=true
TRAILER_FLOW_STATE=ready_to_dispatch
```

Any item is false, unknown Calling is prohibited when the video generation. The tool itself accepts short Prompt It does not constitute the adoption of this contract.

This must be done before generating instructions Skill When writing the same batch of inspection records internally, you cannot just use the sentence "inspected" instead: seven confirmations/Compilation status, unique case calibration, reference range and sequence mode, reference scene and how to use it, distinguishable visual conditions and transition points must be checked one by one and be true. The default mode still requires that the reference environment only falls in one scene and that the entire film diverges to at least two new locations; the strict original scene mode is only established after the user actively selects it.

Arrange Agent Must press final Prompt True character count check 5000–7000, do not adopt the estimated value.`identity_grade_one_scene` Must use `multi_scene`: The reference picture environment only corresponds to one scene, and at least two different locations, and 2 A complete transition to new conditions.`strict_same_scene_people` Only the user is Gate 3 Used when actively choosing `single_scene_locked_reference`, and there must still be at least three distinguishable actions at the same location/scale/Light status. If any one of them fails, stop at this Skill Within, the build is not started.

## 3. final Prompt structure

Delete the reference section when there is no material; do not create an empty column when there is no certain type of signature:

```text
[Project settings and filmmaking mode]
[Reference material and identity lock] (on demand)
[Movie title and story hook]
[Characters, World and Visual System]
[Accurate text, fonts and layout]
[whole 15 Seconds Music and Sound]
[Lens and filming process]
[Continuity and Final Delivery]
```

Recommended distribution, no character-by-character acceptance:

| part | Suggested characters | focus |
| --- | ---: | --- |
| Settings and Materials | 250–450 | parameter,OUTPUT_MODE, reference contribution |
| Propositions, characters and world | 900–1250 | cause and effect story/Cast relationship, identity, scene, photography, color palette |
| Text and fonts | 750–1050 | Accurate whitelisting, bilingual relations, three-layer font roles, writing process |
| Music and Sound | 260–420 | Complete short song structure, timbre, progression, climax, ending, and mixing |
| shot process | 2800–3900 | Different scenes, actions, main effects, text, transitions, sounds |
| continuity | 150–300 | Keep only the identities, worlds, words and sounds that truly drift |

## 4. Projects, Materials and Identities

Just start by writing:

```text
MiniMax H3|2K|15 Seconds |16:9|24fps|Synchronically generate complete original soundtrack, environmental sounds and action sounds|OUTPUT_MODE=[opening_title or single_clip_trailer]|Main route=[One of the four categories]|Screen language=[Bilingual Chinese and English or pure English].
```

Bind materials item by item without writing "reference all". Each material has only one main responsibility and can make up one secondary contribution:

```text
@picture1: REFERENCE_SCOPE_MODE=[Confirmed mode]. Default mode only locks[Character identity, clothing key features, color palette, lighting and cinematic textures], use the environment in the figure only for[Only scene and time period], the remaining scenes keep the characters and tone but actively change the location and action conditions, and the position of the original picture/Composition does not penetrate; strict mode lock[People and places]But change the action, scene, camera position, front, middle and back scenes, light and source effects; the custom mode specifies the lock and divergent whitelist item by item.
@video1: Main reference[action/camera/clip/style];extract[specific rhythm or spatial relationship].
@Audio1: Reference only[Beats, accents, pauses, energy curves or licensed content].
```

Identity lock writing character/The number of subjects, faces, ages, hairstyles, costumes, props, relationships and era consistency; only those that can be identified in the picture are retained for each character 4–6 an anchor point. The scene locks the era, place and architecture/Stage, physical laws, main materials, front, middle and back scenes and scale evidence.

Even if the static image already looks like a complete poster, it cannot be upgraded to a full-film composition lock on its own. The default mode only allows the main features of characters, clothing, and color tones to penetrate, and puts the original environment into the only confirmed scene; at least two other scenes actively diverge into new locations and action conditions. Strict original scene mode allows the entire film to stay in the same place, but there must still be movement, scale, spatial layering and light changes; custom mode only implements user whitelisting.

## 5. Two filmmaking modes

### `single_clip_trailer`

Propositions must contain observable cause and effect:

```text
TRAILER STORY: [Subject's current state] → [trigger event] → [hinder/opponent/cost] → [subjective action] → [World or relationship upgrade] → [unresolved issues/choose] → [Title].
```

final Prompt Write the causal chain confirmed by the user as a natural English paragraph without retaining the field names. Each major shot advances at least one thing: new action, new evidence, new obstacle, new relationship, new scale, or new suspense. Merely changing scenes, characters walking, characters watching spectacles, character posing, or film titles fading in do not count as plot advancement. After confirmation, no personal relationships, past events, secrets, place names, numbers, disasters or time spans may be added temporarily.

When watching silently, you must be able to answer: who is the subject, what happened, what are the obstacles, and what questions are left at the end. The subject matter can be kept subtle, but it cannot rely solely on Prompt The text inside explains the plot and scenes but does not correspond to the events.

### `opening_title`

The proposition focuses on the film world, character relationships, and careers/Journey action and visual motifs. The cast, fonts and space design are the protagonists, but each person is still recognized through different actions; you cannot just change faces, names and backgrounds.

## 6. Scenes, Effects and Cinematography

The following judgments are first completed internally, and then converted into shot-by-shot natural language:

- `SCENE DIVERSITY`: Default reference picture mode is used `multi_scene`, at least form 3 different confirmed locations/Action conditions, the reference picture environment only occupies one of them. Real shot AE, overhead special effects and editing collage are still at least formed 5 physical location, scale area, or layout state. The number of shots is not mandatory for movie narrative; strictly original scene mode does not add new locations, but the same location at least forms 3 An action that increases information/scale/Light status.
- `HERO EFFECTS`:Full movie 4–6 A main effect that changes the composition or world state and is clearly perceived by the audience.
- `SUPPORT EFFECTS`: Distributed around the main effect 8–14 materials, reflections, lights, parallax, particles, paper edges, environmental feedback or motion details.
- Film grain, basic color grading, normal depth of field, and normal shadows only count as texture, not the main effect.
- For each main effect, clearly indicate the visible source and movement./Change paths, contact objects, screen results and end states; do not list them separately 26 Technical terms are ignored by the model on average.
- Use only one primary camera movement per shot; camera movement must reveal character reactions, spatial scale, world laws, or literal planes.
- The entire film uses a basic photography discipline, up to three main camera movements, and three to four transition families; transitions include the source, cut point, successor, and next shot placement point.

The reuse confirmation draft has been previously obtained from `case-calibration-matrix.md` The only master calibration selected inherits the complete media chain, photography, materials, font relationships, main effects, transition seeds and musical temperament of the case; it replaces the project characters, world, copywriting and exclusive objects. When partially borrowing from the second case, only one mechanism is borrowed and the main medium is not changed.

Real-life motion graphics must be written in full at least twice: Real plate with light source → typography/The plane where the graphic is located → Camera tracking and perspective → Front, middle and back view parallax → figure/architectural occlusion → contact shadow/reflection → Depth of field, motion blur and grain matching → Time to read in full. final Prompt Use natural picture language to express, do not copy English key names.

## 7. Accurate text and card structure

Create internally first:

```text
TITLE_BIBLE:
- master_title
- cast_or_character_cards
- narrative_or_selling_lines
- crew_cards
- language: bilingual_cn_en | english_only
- text_content_mode: basic_cast | basic_cast_plus_hook | user_exact
```

The amount of text is only determined by the user in Gate 2 Determined by the chosen mode, do not add a universal phrase for the pursuit of density:

- `basic_cast`: Title 1, director card 1, main character name card 2–3.
- `basic_cast_plus_hook`: Only added in addition to the basic cast 1 A plot hook that has been confirmed by the user and directly corresponds to the events on the screen.
- `user_exact`: Only use the whitelist confirmed by the user; when the information is incomplete, return to the text solution to complete it, without guessing.

Each character card must have a main and subtitle structure: name as the main layer; English name, role identity or `STARRING` For the sub-layer. The director's card has the director's name as the main layer and ends with `director / DIRECTED BY` For the sub-layer. The specific number of occurrences, combinations, and textless fields are determined by the plot and routing, and there is no fixed sentence minimum limit. Each set of complete readable approx. 0.65–1.35 seconds; the final film title is stable according to the film production mode. 1.4–2.4 Second.

### Language and proofreading

- Default Chinese and English bilingual: Chinese main information + English sub-information is the same group, specifying font shape, font weight, font spacing, line height, color and scale respectively; English is not a mechanically reduced copy of Chinese.
- Pure English: All readable text is in English only.
- all Agent The proposed film title, name, identity, director and plot hook must already appear in the ordinary text plan confirmed by the user; no temporary additions are allowed after confirmation.
- Each title, name, character identity and short sentence are the same word for word in the whitelist, shot by shot and final release; capitalization, punctuation and line breaks are fixed.
- Readable dates, numbers, locations, brands, pseudonyms are not generated outside the whitelist. UI, newspaper text,Logo or watermark; non-semantic Marks Can only be lines, dots, borders, dots, edges, or unreadable textures.

## 8. TYPE PROGRAM with dynamic layout

final Prompt must be written 2–4 distinguishable font roles, expanded into visible parameters one by one:

- `Display A`: Final title/host Hero;Write skeleton, font width, font weight, kerning, and endpoints/Strokes, character accents, materials, colors, scales, spatial positions and dynamic processes.
- `Display B`: Character name or second title; write out the same parameters completely and match A in serif/Sans serif, wide/narrow, thick/thin, solid/Wireframe, static/There are at least two clear contrasts in the build.
- `Utility`: Carrying confirmed identity, English name,`STARRING`, `director / DIRECTED BY`;Specify stable small font skeleton, font weight, kerning, alignment edges and carrier, not just Display A Scaled down.
- `Marks`: Not responsible for the borders, lines, arrows, dots, film holes, paper edges or graphic fragments of new text; clearly state the color, source and recycling method.

First establish a card-by-card mapping: each confirmed text card can only belong to one main font character, and write the main title, subtitle and Utility relationship. Write each group of text clearly: Trigger → reveal/Build → complete word group → Readable stay → A material or space response → Stablize/quit.AE Routes use at least three different font processes and are sequenced, e.g. outline construction, body/Font depth exchange, word block reorganization or stroke transition; "fonts have special effects" cannot be written as wall signs, floor stickers or ordinary fade-ins.

write in full at the same time `scale ladder / COLOR SCRIPT / GRAPHIC KIT / SPACE BINDING / motion cue`: at least full screen/nearly full screen Hero, medium-scale character card, small-scale identity three levels; the basic color relationship is only highlighted once with a source in the middle./Spot colors take over, eventually returning to uniform printing;2–4 Each frame, line, panel, piece of paper, ring, dot or font component is continuously reused and becomes a transition. Preview/AE of Hero It can't just appear in the final film title, before 20%–40% There has been at least one confirmed text takeover in large letters.

If finally Prompt Just write "Advanced font, refreshing font, modern font, cinematic font, bold bold, elegant serif" without the above parameters, set `type_program_complete=false` and stop generating instructions.

## 9. whole 15 second music

The music must be an original piece that has its own origins. 15 A short song in seconds, not an ambient sound bed, scattered low frequencies, continuous sound effects or a long tail without an ending. Only lock style, mood,2–4 A timbre anchor and four sections of energy function, not specified BPM, key, specific chords, notes or second-by-second orchestration:

1. `0.0–2.0s`: Immediately establish a recognizable melody, rhythm or timbre motive; ambient sounds can come in first, but not only ambient sounds.
2. `2.0–8.0s`: Add clear propulsion to create a rhythm with character cards, graphic rigs, or world reveals.
3. `8.0–12.0s`: Contrast and climax preparation through elevation, variation, increased density or a brief break.
4. `12.0–15.0s`: In the final spectacle/The climax is completed at the title of the film, and it is concluded with a clear ending sound, a short freeze frame or a complete harmony; if afterglow is used, a perceptible ending sentence must also be completed first.

set up 2–3 an important synchronization point, and the rest of the melody, drum beats, harmony and orchestration are composed of H3 Original. Ambient sounds and action sounds are only prominent at the moment of contact;BGM Always identifiable and unobstructed by the sound of rain, wind, fighting, machinery and whoosh Cover completely. The ending does not fade to silence by default.

## 10. Number of shots and rhythm

Different routes use different densities and are no longer shared"5–7 "Slow motion":

| model/routing | main status | Optional short insert | rhythm requirements |
| --- | ---: | ---: | --- |
| Preview × film narrative | No quantity set | as required by evidence | Determine shots based on complete actions, character reactions, and causal points; multiple plot beats can be merged into continuous performances to avoid fragmentation |
| Preview × Real shot AE | 8–11 | 1–3 | graphics/Alternate camera movements; continuous upgrades of multiple locations, character cards, and selling point cards |
| Preview × overhead special effects | 7–9 | 1–3 | Normal world→Abnormal→Characters/Price→Second Upgrade→The Biggest Spectacle→Title |
| Preview × Edit collage | 8–12 | 1–3 | Layout, carrier, content plate Quick relay with confirmed text card |
| Opening Title × film narrative | No quantity set | According to action needs | Keep the complete movements of the characters, cast readings and the continuity of the movie world; do not cut the scene separately for the introduction of each name card |
| Opening Title × Real shot AE | 5–8 | 0–3 | Character cards, dynamic fonts, multiple locations and the final visual identity were built step by step |
| Opening Title × overhead special effects | 5–8 | 0–3 | Physical laws, scale areas, roles/The theme card and the final spectacle are jointly established |
| Opening Title × Edit collage | 6–9 | 0–3 | carrier, content plate, mixed text and material assembly continuous relay |

The film narrative does not apply a unified shot length: it is kept until the character completes an action stage, the environment produces results, the relationship changes, or the text is completely readable before cutting; when action, composition, or spatial information is continuously added within the continuous shot, it can be significantly longer than the status shot of the packaging route. Real shot AE, overhead special effects and the normal state of editing collage are about 0.8–2.2 seconds, short insert 0.25–0.65 Second. All routes avoid leaving only a long title after the events in the first half; the final title segment previews about 1.4–2.0 Second,Opening Title about 1.8–2.4 Second.

First confirm internally shot by shot `camera_origin / size_and_lens / path_axis / foreground_pass / subject_action / endpoint / story_gain / transition_source / cut_point / inherited_item / next_landing`, and then use the following natural English structure to expand:

```text
[Lens N|start–end|New information]
Scenery and camera:[focal length/Stable mode],from[starting point]along[unique path]arrive[end], used to reveal[new action/relation/scale/typography];exist[object]Stablize[duration].
figure/Subject and environment:[Continuous action, front, middle and back scenes, story or cast information advanced by this shot].
Picture effect:[Main effect source → path → contact → result → end]; [2–3 supportive feedback].
Text and layout:[Accurate text, font role, placement, build, full moment, dwell and one response];When there is no text, clearly write no text.
Transition:[visible source]arrive[cut point], the next shot inherits[a shape/direction/color/speed/sound]and fell to[new subject].
sound:[Music stages, synchronization points, environments/action sound and BGM mix priority].
```

Only select one main movement for each shot; "traverse or slow push", "can be used", "optional", "recommended", "for example" and "other methods" are all pending solutions. final Prompt When there is a pending camera movement or any of the starting point, path, action, end point, narrative gain, cut point, inheritance item, and drop point is missing, set `camera_plan_complete=false` and stop generating instructions. The entire film covers at least three photographic functions of establishing reveal, action following, evidence approach, and scale release, and determines the use of action matching, shape matching, foreground occlusion, and sound bridge. 2–3 kind.

## 11. Continuity and Final Check

final Prompt Only write necessary boundaries once: character identity, era, world rules, main material, color palette, font role, accurate text, movement motif and music tone are consistent; case-specific name, reality IP, characters outside the whitelist, garbled characters,Logo, watermarks, sourceless particles and causal transitions do not enter the screen.

One-time check before generating instructions:

- `TRAILER_FLOW_STATE` Is it `ready_to_dispatch`, three confirmations and two compilation checks are all true?
- When there is a reference picture, whether to execute it verbatim? Gate 3:Default mode only locks characters/clothing/Tones, the original environment only occupies one scene and diverges into at least two new locations; the strict mode is indeed selected by the user; the custom mode is consistent with the user whitelist?
- `OUTPUT_MODE` Is it accurate? Does the trailer have a causal story confirmed by users?
- Does the default Chinese-English bilingual or user-selected pure English run through all text?
- Whether the text matches strictly `TEXT_CONTENT_MODE`, each character/Does the director's card have a main and subtitle, and no new words outside of the confirmed draft?
- Master Calibration, Matrix and Style Reference Is it consistent, with no subject words covering the media route?
- Whether the film narrative is based on complete performances and meaningful scene changes; whether the other three routes are at least 5 distinguishable scenes/scale/Layout? Is there 4–6 main effect and 8–14 A support effect?
- Does every key effect, camera move, and transition add new information and have visible cause and effect?
- Whether to implement it in the same process of compiling and running the mirror 2–3 Class transition, and at least two cross-camera transitions, the visible source, cut point, inheritance item and new landing point are fully written; the same background only changes scene, continues walking or continues to look at each other will not be counted?
- Whether the font is fully expanded TYPE PROGRAM, card-by-card mapping, three scales, color scripts, graphic components, spatial binding and motion cue; AE Is there at least three dynamic font processes, does collage preserve material and mix?
- Is there only one definite movement in each shot, with the starting point, path, foreground, action, end point, narrative gain and transition points complete?
- Is the music complete? 15 A short song in seconds, with a motive in the opening, advancement in the middle, climax in the second, and a clear ending at the end. BGM Listenable?
- Are there no long shots that add no information, the first half is completely cut away, or the second half is just a long title; are there always movements, relationships, compositions, or spatial changes in the longer sequences of the film's narrative?
- Is all accurate text consistent word for word, with no homophones, mistranslations, or accidental third languages?
- Whether the number of characters is counted at most twice and falls within 5000–7000;Are the display and actual execution the same string?

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
