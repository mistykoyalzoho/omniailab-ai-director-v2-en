---
name: omniailab-promo-education-studio-education-video-pipeline
description: "Educational Video Production Pipeline"—— Educational content studio Directional rules: All stage products must be materialized to OmniAiLab canvas canvas.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Educational video production pipeline

## Canvas delivery contract

All stage products must be materialized to OmniAiLab canvas canvas. Initial planning uses a "complete Brief"Editable text node, unified teaching brief, visual direction, complete verbatim narration, complete video script, route suggestions and product list; after the user completes the style and route selection and enters the formal storyboarding stage, create a storyboard text node. pictures, videos,VO, music, and sound effects use the canvas node returned by the generation tool; clipping uses the open video editor plug-in and its Agent ability. Stage completes with valid node id based on chatting Markdown Used to describe the canvas delivery location and purpose.

Follow-up Stage Must be called before consuming text products latest canvas version Reread the latest content. Read the complete storyboard stage Brief; Read the complete media generation phase Brief and formal storyboarding. The user's modifications on the canvas take precedence over the old copy in the session; the user's modifications in the chat take precedence canvas locating locate and pass anchored text edit Write back to the canvas before continuing execution. Don't just rely on the file name, old node identifier Or the script in the chat determines that the document exists.

## Educational Video Creation Contract

Educational video prompts use unified style anchors and shot-by-shot teaching fields; the narration directly enters the video clip prompts and is generated together with screen events, actions, text animations and transitions; after the video is confirmed, independent formal VO As a replacement or finishing layer. Style selection, storyboard generation,H3 Build, canvas, and video editors follow the current OmniAiLab canvas Workflow execution.

## Educational Video Creation Contract

### style anchor

Style is expressed using observable complete visual anchors. pass confirmation card exhibit 3–5 A complete style direction, which converges into a unified anchor point after the user selects it:

- visual media;
- Compositional language and subject-ground relationships;
- Lines, materials and picture texture;
- Color, light, shadow and information hierarchy;
- Presentation methods of teaching information such as timelines, maps, formulas, role relationships, etc.;
- Camera movement and animation rhythm;
- Focus principles consistent with the topic.
- Negative prompt words: picture defects, style deviation, character drift, wrong text, wrong actions and elements that need to be excluded for this theme.

The original style anchor text runs through the script, storyboards, storyboards, key frames and all video prompts, and each shot directly inherits the same anchor point.

### Shot-by-shot teaching contract

After the shot-by-shot contract is completed, the project generation input contract is established:

| layer | content | consumption location |
|---|---|---|
| Project level information | Project name, frame, resolution, file naming, full film time and sequence of clips | Canvas vs. Video Editor |
| shared assets | Characters, sounds, scenes, styles, user materials and their respective applicable clips | Material assembly of each clip |
| Current fragment content | The current clip's visible images, actions, local timeline, verbatim narration, screen text, and sound events | Model prompt |
| Execute settings | Model route, frame, resolution, duration and naming approved by capability summary | generation phase |

Extract cross-fragment shared entities from the full script and complete assetization first. The same character appears across two or more clips, or the lecturer/When the host continues to appear on the scene, a stable identity record and character asset map will be established for him or her; already qualified users can register directly by referring to the map, otherwise use image-generation model Generate a clean background asset image, fixing the face, hairstyle, age, body shape, clothing, color matching and iconic accessories. Each shared asset records the path, purpose, set of applicable fragments, and confirmation status. After the user confirms, the clip assembler attaches characters, sounds, scenes, storyboards and other materials according to the applicable set, and maintains their respective reference responsibilities. The direct text-generated video and the storyboard route share the same shared asset list.

Each shot in the official storyboard must contain the following fields:

| Field | Questions that must be answered |
|---|---|
| Fragment number, full film time period, plan generation duration, submission duration | Where is this narration located in the film, and how many seconds does it take to actually perform model generation? |
| Screen content | What specific objects and changes do the audience actually see? |
| Scenery, camera position, camera movement, transition | How was the information revealed, and why the switch here? |
| Subject, role, props | Who does what, and which objects must be consistent? |
| Verbatim narration | Which sentence falls in which action window of this shot? |
| Responsible for knowledge points and teaching functions | What does this mirror talk about, and what cognitive actions does it help students complete? |
| visual evidence/visual metaphor | What visible changes directly demonstrate the narrator's meaning? |
| student observation tasks/Understand the goal | Where should students look and find at this point? |
| subject accuracy/Teacher review points | Which fact, action, formula, structure, or unit needs to be represented accurately? |
| negative cue words | What visual flaws, stylistic deviations, incorrect text, incorrect movements, or redundant elements need to be eliminated in this shot? |
| screen text | What must appear literally, with what appearance and timing? |
| sound | How do lines, environmental sounds, action sound effects and music work together? |
| Keyframe description | Which stable state needs to be locked first, and which motions are left to H3?  |
| Reference source | Which canvas node or user material is used, and what reference role does it play? |

The skill demonstration category additionally includes action points, correct action comparisons and safety points; the concept explanation category additionally includes visual metaphors; the micro-lecture category additionally includes teaching functions and subject review points. After the fields are complete, enter the video generation.

## intermediate product

Complex tasks use structured intermediates, and the names can be adjusted according to the host system, but the field semantics remain stable:

| stage | minimum product |
|---|---|
| brief | Audience, Goal, Duration, Format, Hypothesis, Materials |
| research | Facts, terms, formulas, sources and items to check |
| script | Paragraph purpose, narration, on-screen text, practice points |
| shot plan | Time code, shot purpose, scene description, transition |
| scenes | Scene types, components, content fields, assets |
| editing_project | Start and end time, audio and video layer, subtitles and key appearance time |
| review | Teaching issues, factual issues, formatting issues, modification suggestions |

Prioritize local modifications: When modifying script paragraphs, only relevant subtitles, shots, and post-production arrangements will be recalculated; when modifying component styles, content data will be reused. Each local modification is recorded as the latest `content version marker`, submit text edits with the exact anchor; if you modify goals, facts, duration budget, or sound topology, return Brief Reconfirm and rebuild affected follow-up plans, and unaffected shots and assets continue to be reused.

## Pre-planning package

### Sound planning within video scripts

Educational videos are created first `Brief.md`, then create `Video scripts and prompts.md`. The latter is the only source of truth for sounds and durations, and the sound topology must first be marked:`Pure narration`, `spoken word broadcast`, `character dialogue` or `Demo without voice`. Verbatim narration written for each generated segment/Lines, number of valid words, reference speed of the entire film, adopted speed, reading aloud/Pause time estimation, sound start and end time,`voice_required_seconds`, 1–2 second screen buffering,`target_seconds`, plan generation time, submission duration, backcalculate speech rate, speech rate load status, full film time code, timbre anchor point, timbre reference selection and sound events. No generation calls will be entered until the sound planning is completed.

When the user does not specify the precise total duration, the first `Brief.md` Write a complete first draft of the verbatim narration, and then follow the effective word count, audience benchmark speaking speed, and punctuation/Breathing pauses and necessary frame buffering calculate the natural total duration. Use real after calculation confirmation card ask:`According to the current script and natural speaking speed, the film is expected to be approximately X Second. Is this duration acceptable?`, the options are fixed to:`accept X seconds (recommended)`, `more seconds`, `fewer seconds`. The latter two items respectively indicate the need to increase the number of script words and teaching content, reduce the number of script words and streamline the content. When selecting more or less, modify the verbatim narration first, then recalculate and reconfirm; the video must not just be stretched or compressed duration, nor may changes in speaking speed be used in lieu of script adjustments. After confirmation, a formal segment-by-segment sound plan is created.

 `target_duration_seconds`/ `voice_budget_seconds` `voice_required_seconds` and `target_seconds` duration  duration 

Before any pictures, audio or video is generated, the complete production plan is first materialized into a "complete Brief"Text node:

```text
brief
→ Brief.md
→ visual direction
→ Video scripts and prompts.md(Including sound planning)
→ whole video script / shot plan
→ Route suggestions
→ Product list
```

The planning package must allow users to see how the entire piece will be understood and presented before it is generated:

- VO is the complete executable text including all verbatim copy;
- visual direction Including medium, color, material, composition, scene, shot rhythm, motion effects and transitions;
- video script Correspond to the narration content, teaching purpose, screen events, screen text, sound and time paragraph by paragraph;
- The route suggestion explains why you choose to generate a video directly based on the shot-by-shot teaching records, or create a shot-by-shot drawing and then use it as a video H3 Picture reference;
- The product listing describes what images, audio, video, subtitles, editable video items, and final files will be generated.

In the planning stage, use independent confirmation card Confirm how the finished film will be delivered, and then ask about the visual style and production route. Choose the one that best suits the current topic, audience and duration from plot narrative, lecturer explanation, role Q&A, blackboard deduction, illustrated poster, experimental practice, case observation, immersive exploration and mixed explanation. 3–5 item. Each card uses "category name: a straightforward explanation" and adds the effect or choice of the current theme; the same group of cards must have obvious differences in narrative body, knowledge carrier or lens structure. whole VO and long scripts are saved in the same complete Brief node. After the user selects it, backfill the node and then enter the next Stage.

The number of canvas text nodes in the initial planning stage is fixed at one. Full narration, video script and planning information available Brief Chapter organization within. Formal storyboard text nodes are created in stages after the user completes style and route selection.

### Script modification closed loop

When the user proposes a script modification: first read the latest canvas version and locate the paragraph/Mirror and read the necessary context, and then submit the minimal modification with precise anchor points; only replace the entire text with a complete rewrite. After modification, you must re-read the latest text and recalculate the narration capacity, segment boundaries, prompt words, subtitles,VO and partial post-production time, and re-pass the hard time limit. You cannot just display the revised draft in the chat.

After the planning package is written to the canvas, five pre-decision gates must be set:

- **Teaching the Dharma in a film**: Selected from the library of educational video narrative formats 3–5 There are clearly differentiated categories, with a straightforward explanation for each item;
- **visual style**: 3–5 A complete style direction card, each card presents a complete observable benchmark;
- **screen route**: Generate videos directly based on shot-by-shot teaching records / image-generation model After storyboarding as H3 Picture reference / a combination of both;
- **gender**:Female voice / male voice;
- **Narrative style**: Clear and friendly teacher explanations / Lively and contagious explanations for children / Steady and professional documentary explanation / User provides reference timbre;
- **Timbre reference**: `Generate timbre reference` / `Use text only to control in prompt words`. The former uses voice-reference generator generate 3–15 You can listen to the sample in seconds, the timbre and tone are more stable, and it is easier to maintain consistency in subsequent videos; the latter saves points and has faster links, but the timbre consistency relies more on prompt words and will fluctuate more;

Six items question After the results are ready, enter keyframe and video generation. The selection result is written back to the planning node and becomes the follow-up Stage of execution lock; Subsequent stages directly inherit the confirmed value. Sound production consists of shot-by-shot narration driving both footage and video native sound, with independent formal audio generated on demand after video confirmation.

## Richness and sound-picture counterpoint

The richness of educational videos is established by a "visual evidence chain", and transitions are used to connect information changes:

```text
Knowledge points/narration
→ Evidence that learners need to see
→ Visible movement or graphic changes
→ Lens purpose and composition changes
→ video generation / Post text layer
```

Each narration must be bound to at least one visual function: asking a question, showing a phenomenon, establishing a space, breaking down a structure, showing cause and effect, comparing two solutions, demonstrating correct steps, revealing results, proposing exercises, or recycling conclusions. Adjacent narration provides visual evidence of continued progression through different subjects, spaces, scales, compositions, or movements.

A complete planning package should also include:

- Opening hook: in front 3–8 Raise issues, anomalies, or observable challenges within seconds;
- Student observation task: let the audience know what to see in this shot;
- Visual metaphor: illustrates what action, space, or material an abstract concept maps to;
- Vision progression: The subject, space, scale, composition, color or movement rhythm change with the advancement of knowledge;
- Style anchors: medium, texture, color, light and shadow, composition, lens and information presentation;
- Recycling at the end: summary, key points of analysis, practice or transfer questions.

### Before generation: calculated based on sound capacity duration

The following "narration reverse duration" rules only apply to `Pure narration` model. Pure narration segments are divided into narration semantic units, not uniform shot lengths; before designing the screen, estimate the narration carrying time segment by segment, and select the current time for each segment. H3 The shortest supported legal duration. video duration It is the result of sound capacity calculation, not a pre-allocated container; pre-determination is prohibited 8 Second,11 seconds or 15 Seconds of video, and then insert narration of different word counts into it. Any narration whose estimated time exceeds the upper limit of a single segment must first be split according to natural semantic boundaries and then calculated separately:

1. Each project first determines a benchmark speaking speed for the entire film: the default Chinese education speaking speed is about 3.0 Character/seconds (approx. 180 Character/minutes); lower grades 2.5–2.8 Character/Seconds, Senior 2.8–3.2 Character/seconds, secondary and adult 3.0–3.4 Character/Second;
2. Numbers, English, formulas and professional terms are converted according to actual spoken syllables, not mechanical counting of written characters;
3. The basic duration uses the "number of effective reading characters" ÷ Baseline speaking speed";
4. Append punctuation pause: comma 0.2–0.35 Seconds, periods, question marks and exclamation points 0.4–0.7 seconds, paragraph switching 0.8–1.2 Second;
5. use `voice_required_seconds = Effective number of characters to read aloud ÷ Use speech rate + punctuation/respiratory arrest` Calculate the sound capacity and add 1–2 Seconds of screen buffering `target_seconds`;Non-speech actions or observation time must not continue to extend the short narration clip outward;
6. Will `target_seconds` Match current upward H3 The shortest supported legal duration. If the discrete duration would leave more than approx. 2 Seconds without narration, first merge adjacent continuous semantics or re-cut segments; when there is an independent presentation without narration, use the corresponding sound topology instead.`target_seconds` When it exceeds the upper limit of the model, it must be split according to the natural semantic boundaries and recalculated separately. When it is shorter than the lower limit of the model, it must be merged with adjacent continuous semantics first.

Pure narration clips record the number of narration words, the reference speed of the entire film, the adopted speech speed, reading time estimation, pause time estimation, narration start and end time,`voice_required_seconds`, 1–2 second screen buffering,`target_seconds`, plan generation time, submission duration, calculate the speaking speed, speaking speed load status and splitting basis. On-camera voiceovers, character dialogues, and voiceless presentations are instead recorded to record the time required to complete lines, mouth shapes, character reactions, or actions. All modes require `submit duration = Planned generation time`, but only the pure narration mode is limited by the no narration head and tail.

The speech rate load state is generated before the hard door:`ok` = The calculated speech speed does not exceed the benchmark speech speed of the entire film + 0.3 and no more than 3.4 Character/Second;`warn` = 3.4–3.6 Character/Seconds, only short sentences, recited formulas or emergency instructions are allowed, and pauses must be retained;`blocked` = Exceed 3.6 Character/Second,VO The actual measured duration is longer than the video, or the pause is deleted to align the video.`blocked` The clip must first be rewritten, split or extended to make it legal duration; Not allowed to be distributed H3, and you are not allowed to generate a short video first and then forcibly post a longer video later. VO.

### Budget pre-flight before generation

Before generating, the total number of words in the narration, the reference speed of the entire film, the estimated total duration, and segment by segment must be calculated. `voice_required_seconds`, segment by segment duration, back-calculate the speaking speed distribution,H3 Number of clips, number of necessary storyboards, whether to generate voice-reference generator Sound reference, and whether independent sound effects assets are needed, and the estimated number of times of generation is written into the planning node. Disable batch reuse of the same clip for all clips duration. Flowers, stickers, emphasis strips and light prompts are written into the video prompts by default and are not generated separately. When there are no clear changes in composition, storyboards are not generated repeatedly for each internal scene event. The budget is not closed, the number of generations is abnormal, or there is `blocked` When the speaking speed is under load, adjust the plan first and explain it to the user, and do not directly start the generation in batches.

### After generation: press true timing calibration

Educational explanation execution sound is integrated into the video link: first complete the narration script and split it into storyboards; each video clip retains the verbatim narration, narrative tone, start and end windows, keyword screen events and synchronized actions, and native sound generation is turned on by default. When using reference audio, the timbre anchor point is uniformly written as "@AudioN Lock...Female voice/Male voice narration. If necessary voice-reference generator Timbre reference, combine timbre anchor points with verbatim audition lines and write them `texts`, for example, "Adult female history teacher, lively but not exaggerated, said in Chinese: '...'", do not add undefined extra fields. After the timbre reference enters the canvas, it is registered to the shared timbre record, the timbre anchor point, applicable speaker and applicable fragment collection are recorded, and then the confirmation card is used to allow the user to confirm or regenerate. The Clip Assembler retains this patch path for all applicable clips; audio references are independent of the presence of image or video references. Characters, storyboards, and other visual references are attached separately according to their respective applicable sets. Only if the latest capability summary clearly does not support audio references, change the corresponding segment to a standalone narration replacement plan and explicitly document the reason. After the video clip is confirmed, formal narration and music are generated on demand; audio is read timing Afterwards, replace or overlay the formal VO.

Formal alignment is in units of local semantics, rather than just total duration:

1. Native narration or standalone VO Bind unique video clips or clear time intervals;
2. Each keyword is bound to the visible actions, text or graphic changes responsible for the knowledge point in the storyboard;
3. When the original narration and the screen are aligned, the synchronization relationship is retained first;
4. independent VO When the video is longer than the frame, adjust the rhythm of the mirror, extend the meaningful observation state, or regenerate the video of the mirror;
5. If a certain paragraph is actually VO is longer than the generated video, or needs to be added in order to include the video VO If the speed exceeds the upper limit of the speaking speed, you must go back to the corresponding clip to recalculate and regenerate. Forced compression by editing is not allowed;
6. Preserve videos using video editor projects,VO, independent tracks and editable relationships for subtitles, music and sound effects.

One span spans multiple mirror lengths VO Directly cover the spliced ​​video, uniformly add silence at the end, and only rely on `-shortest` Truncation or just comparing the total duration does not constitute audio-visual alignment.

## sound production process

Default execution order:

```text
whole Brief Verbatim narration chapters in
→ Storyboard-by-shot binding of narration, visual evidence, action results and planning time windows
→ Write verbatim narration, narrative tone, time window and synchronized actions into video prompts
→ Turn on native sound generation and confirm video clips
→ Generate independent formal on demand VO with music nodes
→ based on actual sound timing Create editable video projects
→ Keep or replace native narration, superimpose formal VO, subtitles, action sound effects and music
→ Render after audition check
```

The narration in the video prompt words adopts a clear, friendly, and professional educational tone by default, and uses `working_language`; Enable native sound during the video generation phase. Independent voice tools are used only when users need to stabilize timbre, re-record, or replace native vocals; users only select perceptible timbres or narrative styles. Music is selected based on the theme, and teaching videos give priority to narration and lower the volume in the vocal range; campus promotions can enhance emotional promotion.

The counterpoint of sound and picture follows:

1. The narration keywords fall after the corresponding visual evidence begins to appear, and the conclusion falls when the results of the action are visible;
2. Keep a short preparation time before new concepts appear, and keep reading or observation time after the explanation;
3. When the original narration and the screen are aligned, the synchronization relationship is retained first;
4. independent VO Prioritize extending observable actions, pauses, or segments when longer than the frame to maintain semantic integrity;
5. subtitle button VO actual timing Segmentation, terminology, numbers, units and formulas are consistent word for word;
6. The background music automatically reduces the volume during the vocal range, and action sound effects and keywords are presented at staggered peaks;
7. When modifying a certain narration, update the prompt words and sound layer of the corresponding video clip, then update the audio, subtitles and partial post-production arrangement, and continue to reuse the remaining confirmed materials.

## Dual link option

The video model is used by default `MiniMax H3`. When there is no reference material, use unified style anchors and complete shot-by-shot teaching records; when there are storyboards, user pictures, reference videos or reference audio, use them uniformly. H3 Universal reference mode.image-generation model The generated storyboard is used as a picture reference, which is H3 Provide the basis for subject, scene, composition, material, color and text layout.

Must be used when the link still needs to be selected by the user confirmation card Clickable options:

- `Direct text to video (recommended)`: Faster generation, especially suitable for content with high requirements for lines and screen alignment, allowing H3 Complete composition and dynamic design independently;
- `Mr. Component Mirror Reproduction Video`: First check the text, formulas, layout and composition, and then H3 Generate videos, suitable for content that emphasizes static controllability.

By default it is always recommended to use it directly H3 birth video and in confirmation card Fixed as the first item. words, formulas,UI, brand layout, continuity or static controllability are only used to explain the choice of storyboard alternatives, and shall not be used to change the storyboard into a recommended item; this link can only be entered when the user actively chooses the storyboard route.

### link A: Direct text to video

```text
teaching brief → Unified style anchors and shot-by-shot teaching records → H3 generate → examine
```

Applicable conditions:

- Quick prototyping or creative verification;
- Screen allows H3 Complete the composition independently;
- Text, formulas and graphics need to be accurate, static positions are determined by H3 Complete design while generating;
- Character status, shot rise and fall, and brand layout are clarified by shot-by-shot teaching records.

### link B: Storyboards serve as an all-round reference for post-production videos.

```text
teaching brief → scripts/shot beat
→ image-generation model Generate independent storyboards
→ Check text, formulas, composition and visual consistency
→ H3 All-in-one reference mode uses picture reference and complete shot-by-shot teaching records
→ examine
```

Applicable conditions:

- words, formulas,UI Or the layout is the core of the picture;
- The opening composition, answer placement or transition visuals need to be clarified in advance;
- A series requires stable characters, settings, typography, or visual identity;
- Users want to see static images first and then generate videos;
- A certain stable state drifts repeatedly during direct generation.

Storyboard model fixed use image-generation model. Each downstream reference is a clean, independent image that fully represents the subject, scene, and stable composition. For each picture, identify the subject, scene, style, material, composition, or text format as a reference. Movement processes, action development, event sequences, deformations, cuts, transitions and sounds are described by complete shot-by-shot teaching records.

## selective interaction

The following decisions are used uniformly confirmation card:

- Teaching products: explanation videos / lesson plans / courseware / question group;
- Video link: direct text to video / Storyboards serve as a universal reference;
- Storyboarding Strategy: Go Directly to Video Generation / Generate recommended storyboards;
- Frame:16:9 / 9:16 / 1:1 / Other currently legal proportions;
- Total duration: After the first draft of the narration is completed, the estimated number of seconds deduced from the current script will be displayed, and the number of seconds to be accepted will be increased, the number of words in the script will be increased, and the number of words in the script will be increased to make a longer version, or the number of words in the script will be reduced to make a shorter version;
- Tone or narration style: Clear and friendly teacher explanations / Lively and contagious explanations for children / Steady and professional documentary explanation / Reference timbre provided by user;
- Tone reference:`Generate timbre reference` / `Use text only to control in prompt words`. The former takes one more step to confirm and generate, making the timbre and tone more stable, making it easier to maintain consistency in subsequent videos; the latter saves points and has faster links, but the timbre consistency relies more on prompt words and will fluctuate even more;
- Subtitles and soundtrack: added / Keep the picture and sound pure;
- Delivery: Open editable video project / Final render export.

The user has explicitly chosen to inherit directly. Multiple independent decisions with known options can be combined into one confirmation card middle.

## Prompt word writing

### 1. Fixed unified style prompt words

User passes first confirmation card Choose a specific production plan and use it to plan the overall structure and shot-by-shot content. Then select a visual style, converge the visual direction into a prompt that can be directly used for storyboard generation, and write the original text into an editable storyboard script. The unified style prompt words include:

1. **visual media**: Clarify the media type and image quality of the picture;
2. **compositional language**: Lens scene, picture level, relationship between subject and background;
3. **Lines and materials**: Clarify line characteristics, surface material and texture expression;
4. **Color and light**: Clarify the color structure, light and dark relationship and information hierarchy;
5. **information expression**: How to visualize timelines, knowledge points, maps, formulas, architectural details or character relationships;
6. **negative cue words**: Style, visual flaws, character drift, typographical errors and redundant elements that conflict with the educational theme.

The teaching method of the finished film is implemented in the shot-by-shot content. The original text of the unified style anchor runs through storyboards, storyboards, key frames and subsequent video generation; it is reused verbatim in the same project.

### 2. Use the shot-by-shot tutorial field to write storyboards

Each shot is presented as an editable storyboard record, and the field contract is as follows:

```text
Mirror number:
Internal scene events in the clip: list the purpose, content, camera movements and necessary transitions according to the local time of the narration; the number of events is determined by the semantics of the narration, there is no minimum number, and it must not be filled. duration Add a second lens or a rear empty lens out of thin air.
Full film time period:
Valid word count for narration:
Use speech rate:
Basic reading time:
punctuation / Breathing pause:
Teaching observation pauses and purposes:
Narration local start and end times:
Planned generation time:
submit duration:
Screen content:
Scenery and mirror movement:
Camera status:
Appearance status:
main body / Role / Props:
Corresponding narration:
Bear knowledge points:
Notes on Subject Accuracy:
Keyframe description:
Transition design (fill in each pair of adjacent shots one by one):
```text
Front mirror number → Switch time point → Front mirror action → Transition method → transition duration → inherited knowledge relationship → Rear mirror number and frame composition/action
```
Reference source:
```

Educational topics require words, formulas,UI, motion effects, editing and sound, directly supplement it in the "picture content", "transition design" and "corresponding narration" of the mirror: write the screen text word for word to explain the appearance, emphasis, deformation and exit; clearly write the main body movements, camera movements, environmental sounds and action sound effects.

Each time the screen switches, write clearly: switching time point → The scene action of the previous scene → Transition method → The framing of the next frame → duration → The knowledge relationship undertaken. Action matching, shape matching, color inheritance, space advancement, occlusion switching,typography/Graphic transformations, sound bridges and direct switching are selected based on content. Transitions within a clip enter the video prompt; transitions between adjacent video clips simultaneously enter the shot recording and video editing plans on both sides.

Strict requirements for lens connection: each screen switch records the movement of the front lens, transition type, transition start time, transition duration, the knowledge relationship undertaken, and the composition and movement of the rear lens entering the scene. "Natural transition" may not be used in place of specific transition fields; this information must be entered into the video prompt and video editing plan.

### 3. Generate according to the confirmed storyboard

When selecting the storyboard reference link, the unified style anchor point and the corresponding storyboard are directly used to generate an independent storyboard; the user enters video generation after confirming on the canvas.H3 Use the all-in-one reference mode and use the video prompt words directly:

```text
Unified style anchor original text
+ segment_content: Visible images, character actions, local timeline, verbatim narration, screen text, sound events
```

Project generation input contract compiles into two outputs: model prompt Read the unified style anchor point and the content of the current fragment; the execution instructions read the project-level information and execute the setting of shared assets that match the current fragment. Model prompt Begins with visible subjects, scenes, and actions, then organizes partial timelines, verbatim narration/Lines, confirmed on-screen text, ambient sounds and action sound effects. Characters, sounds, storyboards and other reference materials are attached according to usage. The project name, clip number, shot number, absolute time of the entire film and split relationship are used in the canvas and video editor. Each type of information has only one consumption location.

The execution package is assembled in the following order: the unified style anchor point and the current fragment content form the model prompt; The characters, storyboards, scenes and user pictures of this clip are attached according to their responsibilities; the confirmed voice of the speaker is noted separately; the clip number, absolute time and split relationship are retained in the editing plan. The model route, frame, resolution, duration and naming are only read from the execution settings and are not prompt Repeat in the transmission field.

The narration copy, partial narration window, keyword screen events, text, actions, event sequence, camera movements, transitions, editing and sounds in the video prompts are all directly from the corresponding storyboard records. Before submission, confirm that verbatim narration and local time windows are complete, and identify the subject, scene, style, material, composition, action or sound reference role for each reference material. After each video clip is generated, enter the canvas and confirm by pressing the mirror.

### 4. Distinguish between full film time and segment partial time

exist BriefMaintain the absolute time of the entire film in storyboards, storyboards, and editing project metadata, which is used to determine the sequence of clips, total duration, and post-production placement. Establish an independent local timeline in each video generation prompt word: the starting point is fixed at 0 Seconds, the end point is equal to the submission calculated independently by this fragment duration;Convert sound windows, keyword screen events, text animations and necessary transitions to local time. Only in narration-only mode, the silent interval from the end of narration to the end of the clip exceeds 1 Seconds must indicate reading, observation or movement to complete the task; other modes are performed according to the rhythm of character performance and visible movements.

The shot number, absolute time of the whole film, sub-clip number and split relationship are written into the generation task metadata. The video prompt words directly describe the visible entry status, action progress, exit status and local time window of the current clip. After the shot is split due to the duration limit, each sub-segment has a complete and executable partial description, and continuity is maintained through the out-of-camera status, in-camera status, and editing project metadata.

## Educational text, formulas and graphics

The education component directly writes the video prompt words:

- definition/Terminology: title, keyword highlighting, term card, example sentence card;
- formula/Derivation: step-by-step display of formulas, deformed arrows, cards with known conditions, and answers revealed;
- process/Mechanism: flow chart, causal connection, hierarchical structure, timeline;
- Compare/data: Compare cards, tables, bar charts, number axes and key data annotations;
- practise/Feedback: question cards, choices, answer feedback, key analysis points;
- Course slicing: chapter pages, progress bar, unified opening and ending, series number.

Writing order:

1. Lock the copywriting, formulas, numbers, units and symbols that must appear verbatim;
2. Describe the font temperament, font size level, color, position, card or graphic appearance;
3. Explain appearance, path, scaling, stroking, highlighting, transformation and exit;
4. Synchronization points between description and narration, action, sound effects and cuts;
5. Verify the text word for word and item by item before submission. UI/Graphical structure.

When fully accurate, editable or batch replacement is required while preserving deterministic overlay paths.

## Visual and Audio Rhythm

First determine the narration rhythm and information level, and then decide on the animation duration. Whenever a new concept is introduced, at least allow time for "emerge-explain-recycle"; formulas, codes, and complex diagrams appear in layers. The subtitles and narration are semantically synchronized, key words are highlighted briefly, and the entire sentence remains stable and readable.

Reuse the same content model when outputting multiple versions, adjust the canvas scale, font size, subtitle safe area, and opening and ending, and keep the knowledge conclusions consistent.

## quality gate

Before entering the next stage, you must meet:

1. brief: The goal is observable and the audience is clear;
2. script: Each paragraph corresponds to a teaching purpose;
3. shot plan: Pictures can express key relationships;
4. editing_project: Narration, subtitles and screen time are aligned with each other;
5. review: List four types of issues and their processing status: factual, teaching, audiovisual, and typesetting.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
