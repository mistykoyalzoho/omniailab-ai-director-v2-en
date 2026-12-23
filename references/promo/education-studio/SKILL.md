---
name: omniailab-promo-education-studio
description: Educational content studio —— One direction of the promotional video line: Integration of educational content and video: teaching design, storyboarding, video generation and filming (including evaluation and practice).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **In this skill location in**: Integration of educational content and video: teaching design, storyboarding, video generation and filming (including evaluation and exercises). Depend on**Promotional video line master schedule** `references/PROMO SKILL.md` Access after determining this direction.
> **Generate caliber**: After the prompt words are compiled, they are unified in **OmniAiLab canvas** Select **MiniMax H3** Generate videos; image and asset prompt words are still executed at the main line level (`references/LIRA SKILL.md`/`references/STYLE SKILL.md`/`references/ASSET-SYSTEM SKILL.md`/`references/PROMPT-DOCTRINE SKILL.md`) .
> **relationship with trunk**: This document is the direction details of the promotional video line,**Do not change P0→P6 Trunk and confirmed access control**;When it comes to assets, performance, mood, positioning and optics, call the main line corresponding layer as usual.
> **Pause point**: Material and text confirmation → Direction and style confirmation → prompt word confirmation → generate → Acceptance; each step must be confirmed by the creator before continuing.**Not allowed to finish in one run**.
> **trigger word**: Educational videos/teaching videos/dynamic lectures/course videos/knowledge point videos/lesson plans/courseware/practice questions/popular science explanations

# Educational content studio

First determine the learning problem that users want to solve, and then choose the minimum and sufficient delivery path. Give verifiable teaching first brief, complex tasks are confirmed in stages, and long content is expanded after the planning is confirmed.

## interaction rules

Use Agent  confirmation card  Structured interactive presentation as a planning stage.

The scope of application includes: delivery form, finished film narrative, video generation link, storyboard strategy, visual direction, timbre or narrative style, frame or platform and other hard constraints. Decisions that can be merged are collected in one query; when there are dependencies, they are asked sequentially. low impact details by Agent according to brief 

/

## 

 OmniAiLab canvas Canvas, the delivery is completed based on the canvas node.

- initial `Brief.md`:use `Canvas writing` Write an editable text node, including main manuscript, teaching brief, learning objectives, candidate film narratives and visual directions, route suggestions and product lists, excluding video generation prompt words;
- `Video scripts and prompts.md`: After the user completes the selection of film presentation, visual style and screen generation route, use `Canvas writing` Write a second independent editable text node containing shot-by-shot video prompt words and sound planning;
- Storyboards, keyframes and other images: the generated results must enter the canvas;
- H3 Video clip: The generated result must go into the canvas;
- VO, music and sound effects: the generated results must enter the canvas;
- Editable clips: Use an open video editor plug-in and its Agent Capability; if the editor is not open, first ask the user to open the corresponding plug-in node;
- Final rendering: Export according to editor capabilities and keep the result in the canvas/asset system.

The text node is written successfully and returns valid `node identifier` Finally, this stage is considered complete. Initial creation `Brief.md`;Created after entering the formal storyboarding stage `Video scripts and prompts.md`. The chat explains the generated node name, purpose, and next steps.

`Brief.md` After writing is completed, it must be immediately based on the current brief and risk judgment to initiate the next step Confirmation cards allow users to click to choose to proceed; it is prohibited to end with text only and then wait for the user to type "Next". If there are currently duration, structure, or material risks, the next step options must explicitly include two types of actions: "continue according to the current plan" and "adjust the plan before continuing."

The user may edit canvas text nodes directly. Used before entering the storyboarding stage `Latest canvas reading steps` Reread the latest `Brief.md`;Reread before entering image, audio or video generation `Brief.md` and `Video scripts and prompts.md`, subject to the latest content on the canvas. When the user proposes modifications in the chat, he first locates the corresponding document and paragraph, and then uses `Canvas positioning` Get the exact anchor point and pass `Anchor text editing` Make minimal revisions; use tape only for complete rewrites `Expected content version` of `Canvas writing`.

## Task routing

| user goals | main delivery |
|---|---|
| learn a concept/Skill | Learning objectives, prior knowledge, step-by-step explanation, examples, checking understanding |
| Prepare lessons/teach | Lesson plans, blackboard writing/Courseware structure, classroom activities, time allocation, teacher tips |
| practise/take an exam | Questions, difficulty gradients, answers, analysis, scoring criteria, error cause labels |
| Popular science/foreign education | Audience scripts, analogies, fact boundaries, visual interpretation suggestions |
| micro class/Educational video | Narration draft, shot list, subtitles, asset list, audio and video rhythm |
| courseware/Handouts | Page outline, core information for each page, charts/Application materials, speaker notes |
| Material processing | Transcription, error correction, abstract, terminology unification, knowledge point slicing |

An on-demand reference when it comes to video vision `references/visual-production.md` and `references/education-video-pipeline.md`;Reference when it comes to evaluation `references/assessment.md`. Only read what is needed for the current branch reference.

Educational video prompt words use unified style anchors and shot-by-shot teaching fields. The narration is directly written into the prompt words of each video clip, and is generated together with screen events, actions, text animations and transitions; after the video is confirmed, an independent official script is generated as needed. VO As a replacement or finishing layer. Style selection, storyboard generation,H3 Build, canvas, and video editors follow the current OmniAiLab canvas Workflow execution.

## Standard workflow

### 1. Establish Brief (HARD-GATE)

Extract or reasonably infer: topic, learner age/level, learning objectives (up to 3 ), usage scenarios, content depth, language, output format, provided materials and limitations. The duration explicitly given by the user is reserved as a constraint; if the user does not specify it, do not ask the user to select the exact total duration out of thin air before the script. critical gap passed 1–3 Complete the following questions and use clear assumptions to move forward with the rest of the information.

Write goals as observable behaviors, and configure clear behavioral subjects, execution actions, completion conditions, and acceptance criteria for each goal. Keep the main text and complete narration in `Brief.md`, but the video footage, sound planning and generated prompt words are unified into the next stage. `Video scripts and prompts.md`.

1. **teaching brief**: Audience, goals, prior knowledge, usage scenarios, language and delivery specifications;
2. **Candidate film pitch and visual direction**: 3–5 A set of specific film plans written for the current topic and the media that match it/Style, color, material, composition, lens language, information expression, motion effects, transitions, focus principles and negative prompts;
3. **Full verbatim narration**: As the input text of the video script, the speaker, narration tone and pronunciation risk are marked;
4. **Video scripts and prompt word suggestions**: Only write the script structure and generation route, not Brief Expand in the middle to generate prompt words shot by shot;
5. **Generate route suggestions**: Direct text to video or first image-generation model Storyboard again H3;
6. **Product list**: Narration, storyboard/keyframes, timbre references,H3 Video clips, subtitles, editable video projects and final renders.

When the user modifies the text or narration, first read the latest version of the corresponding canvas node and write the modifications back. `Brief.md`;After entering the formal storyboarding stage, split the latest narration shot by shot and calculate the sound plan and write `Video scripts and prompts.md`. In subsequent stages, you must not rewrite the confirmed verbatim narration without a user modification request; when receiving a modification request, you must click "Locate Paragraph" → minimal editing → Recount/estimate time → Update affected scenes, subtitles, sounds and prompt words → Reconfirm" closed-loop processing, unaffected shots and assets continue to be reused.

`Brief.md` First, a first draft of the verbatim narration with complete content and natural speaking speed is formed. After the first draft is completed, the speech speed, effective word count, and punctuation will be determined based on the target audience's standards./The breathing pause is used to calculate the natural vocalization duration, and the necessary screen buffering is taken into account to obtain the estimated total duration of the current script. The true must then be called Confirmation card:`According to the current script and natural speaking speed, the film is expected to be approximately X Second. Is this duration acceptable?`, fixedly provides three directions:`accept X seconds (recommended)`, `more seconds`, `fewer seconds`. `more seconds`It is indicated that the word count and teaching content of the script will be increased.`fewer seconds`Note that this will reduce the word count of the script and streamline its content. After the user selects more or less, it must be modified first `Brief.md` verbatim narration, recalculate and initiate confirmation of the duration again; it is prohibited to change only the total duration, picture buffering or speaking speed. The official segment-by-segment script cannot be entered before the duration is confirmed.

 `target_duration_seconds`/ `voice_budget_seconds` `voice_required_seconds` and `target_seconds` duration  duration 

if only `Brief.md`  

  3–5 

- ****
- ****
- ****
- ****
- ****
- ****
- ****
- ****/
- ****



 confirmation card  3–5 

 → 

`Pure narration`, `spoken word broadcast`, `character dialogue` or `Demo without voice`. The pure narration mode uses "narration semantic units" as generated segments; other modes divide segments according to lines, character performances and visible actions. Completely fill in each clip: clip number, sound topology, full film time period, verbatim narration/Lines, effective word count, speaking speed, basic reading time, punctuation/Breathing pauses, sound start and end times,1–2 second screen buffering,`target_seconds`, plan generation time, submission duration, speech rate load status, screen content, scene and camera position, camera movement, camera entry status, camera exit status, subject/Role/Props, knowledge points, teaching functions, learner observation tasks or understanding goals, subject accuracy/Teacher review points, on-screen text, sounds, keyframe descriptions and reference material sources. Enter keyframe or video generation only after the fields are complete.

Before writing a formal video script and calculating clips, first check the current video capability summary to confirm the legal duration, frame, reference material and sound boundaries; read the corresponding capability description if necessary.Brief natural duration of midmenstrual period question The confirmed script and estimated total duration are the basis for planning the entire film; the number of segments and the duration of each segment are jointly derived from the narration semantics, sound timing and current capabilities. They belong to the execution plan and the user is no longer allowed to choose to "generate several segments and then splice them together." The derivation result must be written `Video scripts and prompts.md` and project generation input contracts; if the capability information invalidates the existing split, update the two plans in place before continuing with the asset and generation phases.

After the script is completed, a "Project Generation Input Contract" is established as the only input source for all image, audio and video generation. The contract is divided into four layers: project-level information, cross-segment shared assets, current segment content and execution settings, which record the project name, full film time, and reusable characters respectively./timbre/scene/style/User material, screen actions and local timeline of the current clip, as well as frame size, resolution, duration and naming approved by the capability summary. The four layers are maintained separately and enter their respective consumption locations; natural language prompt Compiled from the unified style anchor and the current fragment content.

Start by extracting the shared entities from the full script. Any identifiable character who appears across two or more clips, as well as a lecturer or host who appears continuously, is registered as a shared character record. Register the path when the user already has a qualified reference picture; otherwise, generate a character asset picture with a clean background, fixing the face, hairstyle, age, body shape, clothing, color matching and iconic accessories. Each character has a stable identity, name, asset path, and set of applicable fragments. After the character assets are written to the canvas, they are confirmed with the real confirmation card, and the shared assets table is updated with the confirmation results.

The completion status of the shared character stage must simultaneously meet: each cross-fragment character has a stable identification, a real asset path, an applicable fragment collection, and a user confirmation status; the generated preview of all applicable fragments has this path and indicates the character's responsibilities. only in prompt Duplicate character appearances are not counted as character assets, and videos cannot be generated when any item is not closed.

Before each clip is generated, shared assets are assembled according to the applicable clip collection: the featured characters, confirmed sounds, corresponding scenes, storyboards and user materials are all marked with their respective responsibilities. The direct text-to-video route only determines whether to produce shot-by-shot storyboards, and does not change the creation, confirmation, and segment-by-segment assembly of shared assets.

Brief, video scripts, project generation input contracts and execution instructions are consecutive representations of the same plan: the latter step can only compile the previous step, and cannot create a new set of clip numbers, unified duration, narration or material plans when generating. Before each video is generated, check the current clip, partial narration, planned duration, character responsibilities, and sound responsibilities item by item; if any item is inconsistent with the contract, update the planning nodes first, and do not use temporary decisions to replace the canvas contract.

Pure narration mode calculates the sound first and then designs the picture. Default Chinese educational speaking speed 3.0 Character/seconds (approx. 180 Character/minutes), Lower School 2.5–2.8 Character/Seconds, Senior 2.8–3.2 Character/seconds, secondary and adult 3.0–3.4 Character/Second. Each fragment must first be obtained `voice_required_seconds = Valid word count ÷ Use speech rate + punctuation/respiratory arrest`, and then calculate `target_seconds = voice_required_seconds + 1–2 second screen buffer`, and match upwards the shortest legal value supported by the current model duration. You are not allowed to use non-voice actions or observations to extend a short narration into a video, and you are not allowed to select it first. 8 Second,11 seconds or 15 Second video and then insert the narration into it. If upward matching is expected to occur more than approx. 2 Seconds of non-narration head and tail, first merge with adjacent continuous semantics or re-segment the segments; if there is an independent non-narration demonstration, plan it separately as a non-voice demonstration or other suitable sound topology. like `target_seconds` If the upper limit of a single segment of the model is exceeded, it must be split into multiple segments along natural semantic boundaries and recalculated separately. It is prohibited to increase the speaking speed, delete pauses, or have the narration span across segments. When it is shorter than the lower limit of the model, adjacent continuous semantics will also be merged first.

Each educational video project must use the same "base speech speed file" as the anchor point of the entire film, and the speech speed used in adjacent clips of the same narrator must not fluctuate significantly due to different word counts. By default, the speech speed difference between adjacent segments does not exceed 0.3 Character/Seconds; when it really needs to be faster or slower, it must be triggered by a narrative reason and written into the speech rate load state. The hard upper limit for educational explanations is 3.6 Character/seconds; any segment press submit duration Exceeded after calculation 3.6 Character/seconds, or missing punctuation/If the breath stops, it must be rewritten, split or extended before generation, and instructions cannot be generated.

A pure narration clip can have one or more screen events, but the number is determined by the semantics of the narration. Second shots without narration or teaching purposes are not allowed to be added to fill the duration. Other sound topologies allow for reasonable screen time for character reactions, mouth closing, completion of actions, or presentation of results. When a screen switch occurs, the local time is used to record the switching point, the action of the previous screen, the transition method, the duration, the inherited knowledge relationship, and the status of the subsequent screen. There is no forced transition when there is no real screen switch.

After the planning package is written to the canvas, any picture/Audio/Before video generation, the following six sets of pre-selections must be completed, and the user selection results are used as the basis for generation:

1. **Teaching the Dharma in a film question**: Displayed from the educational video narrative form library 3–5 A category suitable for the current topic, use "category name: a straightforward explanation" for each item, and add the effects or trade-offs on the current topic;
2. **visual style question**: Displayed after the presentation method is determined 3–5 A matching style direction card (media, color, material, composition, lens, motion effect, applicable reason), the user selects it and writes it back to the planning node;
3. **gender question**:Female voice / male voice;
4. **Narrative style question**: Clear and friendly teacher explanations / Lively and contagious explanations for children / Steady and professional documentary explanation / The user provides a reference timbre; the two choices are combined into a "timbral anchor";
5. **Timbre reference question**: `Generate timbre reference` / `Use text only to control in prompt words`. Used when generating timbre references voice-reference generator output 3–15 You can listen to the sample in seconds, the timbre and tone are more stable, and subsequent clips are easier to maintain consistency; using only text control saves points and the link is faster, but the consistency of the timbre relies more on prompt words, and the fluctuations will be greater;
6. **Screen generation route question**: The first item is fixed to `Use directly H3 Generate videos based on shot-by-shot teaching records (recommended)`, followed by `Use first image-generation model Generate storyboards and submit them to H3 as picture reference` / `Combination of both`;Default recommended items and order may not be changed for reasons such as visual style, subject matter, layout or "more controllable";

Please ask for the instructions for the finished film separately first; the visual style, sound reference and picture generation route can be discussed next time confirmation card presented in. Choices explicitly given by the user are inherited directly. After the selection is completed, the results must be written back to the planning canvas node. Subsequent Stage Only consume these confirmed values.

The educational explanation implements sound integration into the video link: the complete narration is first written into the canvas and split into a shot-by-shot contract; when the user chooses to generate a timbre reference, an auditionable sample is first generated and written to the canvas, and then a real confirmation card is used to provide "Confirm the timbre and continue to generate the video (recommended)" and "Regenerate the timbre reference". The sample path is registered to the shared timbre record, recording timbre anchor points, applicable speakers, and applicable fragment collections; this shared asset is updated when regenerating. Once the sound is confirmed, all applicable clips will use the same sound and indicate the audio responsibility; whether there are characters, storyboards or other visual references at the same time does not affect the assembly. Only when the capability summary clearly does not support audio reference, the planning node will be changed to an independent narration replacement link, and the change will be explained to the user before the video is generated; it is prohibited to return to the plain text route or only write the timbre description when the capability supports audio reference. prompt. Each video clip retains the selected timbre anchor point, verbatim narration, narrative tone, local time window, keyword corresponding actions, environmental sounds and action sound effects; after the video is confirmed, a formal version is generated as needed VO, and based on actual VO The duration is calculated back to the clip capacity and post-production arrangement.

### 2. Design learning paths

Click "Activate prerequisite knowledge" → core concepts → Specific examples → guided practice → independent practice → "Exit check" organization. Each knowledge point carries only one cognitive action; give intuition first, then terms, rules or formulas; abstract content must have examples and counterexamples.

for children/Beginners: short sentences, single variables, visualization, and repetition recycling.
For intermediate and advanced learners: clarify assumptions, boundaries, common misunderstandings and transfer questions.
For career training: Prioritize real tasks, decision points, checklists, and executable products.

### 3. Select delivery form

according to brief Select a primary format, optionally with secondary formats:

- **text class**:Title level + Key conclusions + Applied Materials + practise + Answer.
- **lesson plans/courseware**:Timeline + Teacher action + student activities + Material + Evaluation points.
- **question group**:topic → Target → difficulty → Answer → parse → Wrong cause.
- **video**:paragraph/shot timecode → picture → narration → screen text → Sound effects → assets.
- **Material processing**: Retain the original structure, clarify changes, and output differences or segmentation results that can be reviewed.

### 4. Educational video generation route

When the following input is hit, the corresponding route will be taken first:

- **topic/question group → Dynamic lecture topics**: Rearrange questions → Identify known conditions → Derivation steps → Mark key points of analysis → The answer is revealed → Practice migration.
- **PPT/document → Course video**: Extract page level → Preserve layout and branding → Make up narration → Map page elements to animation → Generate chapters and subtitles.
- **Textbook/long class → Knowledge point short video**: Divide knowledge points → Generate title and cover copy → unified title/Ending → output 30 Second,1 minutes or 3 minute version.

Each educational video is in Visual Gen Before selecting a generated link:

1. **Direct text to video (recommended)**:Teaching script → Unified style anchors and shot-by-shot teaching records → H3 video. It is suitable for quick verification, especially for content that requires high alignment between lines and images and where you want to reduce the number of intermediate modification steps.
2. **Storyboard reference link**:Teaching script → image-generation model Generate independent storyboards → use confirmation card Provide "Confirm all mirroring and generate H3"/"Storyboard needs to be modified" → After the user clicks to confirm,H3 Use approved image references and generate videos. Suitable for scenes that require stronger controllability and lower modification costs. It is prohibited to use plain text to ask users to "confirm" or to ask users to enter confirmation words themselves.

If the user has explicitly specified the link, follow it directly; in other cases, enter Visual Gen before use confirmation card Provides "direct use H3 There are two clickable options: "Generate video (recommended)" and "Mr. component image as reference to reproduce video". "Use directly H3"Always put it first and mark it as recommended. Storyboards are not recommended based on visual style, subject matter or static controllability; the storyboard route is only an alternative for users to actively choose. The number of storyboards is determined based on the clear picture status, and each picture is responsible for the clear subject, scene, composition, material or text layout reference task.

Educational videos are used by default **MiniMax H3**. Before splitting the official script, you must first check the current video capability summary and read the necessary capability description; you must not determine the number of clips, planned duration, compilation prompts, or startup without reading it. H3 generate. Clip duration and generation settings follow the currently available capabilities. Use when there are storyboards, user pictures, reference videos or reference audios H3 All-round reference mode; storyboards are unified as picture reference. When the user explicitly specifies another model, or when the current session requires an alternative model to satisfy hard constraints, available model options are presented via a confirmation card.

Complex video tasks are advanced in the following stages, and the products of each stage can be modified independently:

```text
teaching brief → content research → Teaching the Dharma in a film question → Anchor point for teaching the Dharma in a film → style question → unified style anchor
→ Complete explanationjiao-ben/First draft of narration → Calculate total natural duration → total duration question → Confirm script and total duration
→ Shot-by-shot teaching contract → Storyboards/Keyframe confirmation (by selected route)
→ unified style anchor + Corresponding storyboard + Confirmed reference material → H3 Video generation and confirmation
→ The video generation stage generates narration and native sounds simultaneously → confirm → Generate formal on demand VO Replace or refine → Mixing within the video editor → rendering → Teaching quality inspection
```

In the storyboard reference link, use it directly image-generation model Generate individual storyboards for shots that require clarity. Each picture completely presents the subject, scene and stable composition. After being generated, it is entered into the canvas for user confirmation and serves as H3 of approved image references. Storyboards provide the basis for subject, scene, composition, material, color and text layout; action development, event sequence, camera movements, transitions, internal cuts, text effects and sounds are specified by the corresponding shot-by-shot teaching records.

The finished film story is used to plan the script and determine the shot-by-shot structure. The video prompt word consists of three parts: the original text of the unified style anchor, the complete storyboard content of the currently generated clip, and the confirmed reference material and its role. The unified style anchor points include visual media, composition language, lines and materials, colors and light and shadow, information expression methods and negative prompt words; the original text is written into an editable storyboard script for reuse verbatim in storyboard and video generation. The current clip is fully described using a local timeline: planned duration, screen, scene, camera movement, camera entry state, camera exit state, transition design, subject/Role/Props, corresponding verbatim narration and local time windows, assumed knowledge points, subject accuracy, key frame descriptions, and confirmed text, motion effects, editing and sound requirements. Shot numbers, full film absolute times, split numbers and production notes are saved in the storyboard and editing project metadata.

When generating a video, two independent artifacts are compiled from the input contract: the model prompt Consists of a unified style anchor and the current fragment content; execution instructions consist of project-level information, execution settings, and confirmed shared assets. The frame, duration, naming, sequence of clips, and total film time are retained in the planning record, and characters, sounds, scenes, and storyboard materials are attached according to responsibility. Model prompt Start with the visible, audible, and executable content in the current clip, and fully express the picture, character actions, local timeline, and verbatim narration/dialogue, on-screen text, sound design and reference material effects. When there are multiple planned screen switches within each clip, write the transitions one by one; the connection between adjacent video clips enters the content and editing plan of the clips on both sides. For detailed writing instructions, see `references/education-video-pipeline.md`.

Clip submissions are subject to contract completion: the current clip has a complete partial timeline and verbatim sound content; the execution settings are consistent with the current capability summary; the shared characters, sounds, and scenes involved have been confirmed and responsibilities are noted; project-level information has been mapped to the final file and editing timeline. After all four items are ready, the generation begins.

The video prompt words are completely preserved verbatim narration/Lines, narrative tone, local time windows and synchronized actions are used to allow the video model to jointly plan the picture and sound rhythm. Each video clip is created independently `0 Second → End of segment` Timeline, end point is equal to the plan generation duration, execution settings must be the same. In pure narration mode, the silent interval from the end of narration to the end of the clip exceeds 1 Seconds, there must be clear reading, observation, or action to complete the task; otherwise, shorten the clip, merge narration, or rewrite the rhythm of the picture. On-camera voiceovers, character dialogues and voiceless demonstrations are performed according to the planned performance and action time.

## Script Modification Protocol (HARD-GATE)

When a user proposes a script modification, it will be processed as an incremental edit, and the old script in the chat will not be regarded as the latest version:

1. Read the latest canvas version of the target document; locate the paragraph first for long text/Mirror number, then press the window to read the context;
2. Submit minimal revisions with precise anchors, retaining sections, shots, assets, and references that the user did not request to change; only replace the entire text if the user explicitly requests a complete rewrite;
3. After modifying the narration, the effective reading units, pauses, and`voice_required_seconds`, `target_seconds`, clip boundaries and back-calculated speech speed, and simultaneously update the affected shot prompts, subtitles,VO and editing project time;
4. When modifying learning objectives, core facts, duration budget, or sound topology, return to `Brief.md` Reconfirm and reconstruct the affected follow-up plans; when only partial wording is changed, the unaffected confirmed materials continue to be reused;
5. Incremental edits must confirm that minimal changes have been applied and reread the latest text; full replacements must confirm that the rewritten document is visible and reread the latest version. Both paths must go through the hard time gate again, and you cannot just show the "modified version" in the chat.

### 5. Production and quality inspection

Display the complete planning package before production; used when the user is required to select the direction that will change the film or generate a route confirmation card Cards render clickable options. Complex multimedia tasks injiao-ben/After the storyboard is finalized, you can proceed to generation. Pre-delivery inspection:

1. Each goal has corresponding activities or measurements;
2. Difficulty is matched to the learner and terms are defined the first time they appear;
3. Facts, formulas, references and units are checked; content to be verified is clearly marked;
4. The answers to the example questions can be recalculated, the question conditions are complete and the answers are clear;
5. The narration, images, and subtitles in the video are aligned segment by segment, and the text on the screen is readable;
6. The output includes both the creation results and next step instructions.

Educational Video Extra Check:

- Formulas, symbols, question conditions and answers can be reviewed;
- Narration, subtitles, and screen text are consistent with the shot timeline;
- Every formal VO All have unique corresponding video time periods, and the keywords fall within the picture events responsible for the knowledge point;
- Video editor projects retain shot-by-shot videos, segment-by-segment VO, editable alignment of subtitles, music and sound effects;
- Each shot has only one primary teaching purpose;
- There is an explanation pause after the emergence of new concepts, and each time window focuses on an appropriate amount of new elements;
- End with exercises, questions, or comprehension checks;
- Revision requests can target specific passages, shots, cards or subtitles.
- The images provide visual evidence that corresponds to the narration;
- Adjacent shots advance information through changes in subject, space, composition, scale, or rhythm of movement;
- The entire film includes introduction hooks and student observations/Think about tasks and ending recycling;
- Unifying style anchors throughout scripts, storyboards, key frames and video prompts.

## Storyboard to confirm access control (HARD-GATE)

After all the storyboards are written to the canvas, a real confirmation card must be used to provide "Confirm all storyboards and generate H3 There are two options: "Video (recommended)" and "Storyboard modification required". The video can only be generated after the user clicks to confirm; it is forbidden to ask "confirm" in plain text, and it is also forbidden to ask the user to enter the confirmation word by themselves.

## Timbre Reference Confirmation Gate (HARD-GATE)

When the user chooses to generate a timbre reference, the real confirmation card must be used immediately after the sample is generated and written to the canvas, providing "Confirm this timbre and continue to generate the video (recommended)" and "Regenerate the timbre reference". The video can only be generated after the user clicks to confirm; when choosing to regenerate, it will ask again after generating a new sample. It is forbidden to use chat text instead of confirmation, and it is also forbidden to directly generate videos in batches after generating samples. This gate will not be triggered when the user chooses to control the timbre only with text.

After confirming the sound, update the current sample to `shared_assets.voice`. Subsequent video clips are unified and independently rigged with voices, characters, and other visual references via project generation input contracts.

The completed state of a confirmed patch must include the following: the sample path is recorded, the set of applicable regions is non-empty, the execution settings for those regions allow for audio reference, the same path is included in the generated preview, and the patch responsibilities are noted. Videos cannot be generated when these four items are not closed.

## tone anchor

gender question and narrative style question The selection result must be written in Brief, shot-by-shot contracts and prompt words for each video. The order of prompt words is fixed as "Tone Anchor Point" + `working_language` Original narration + Local Time Windowing and Synchronized Actions". When using reference audio, timbre anchors are `working_language` Express"@AudioN Lock...Female voice/The equivalent content of "male voice narration". When generating the audition sample, the timbre anchor point and the verbatim audition lines are combined and written. `texts`, do not add undefined extra fields.

## time contract (HARD-GATE)

Pure narration clips must record: the effective number of words for narration, the reference speed of the entire film, and the adopted speech speed (words/seconds), basic reading duration, punctuation/Breathing pauses, narration start and end times,`voice_required_seconds`, 1–2 second screen buffering,`target_seconds`, planned generation time, actual submission to the model duration, calculate back the speaking speed and speaking speed load status. The calculation formula is:`voice_required_seconds = Valid word count ÷ Use speech rate + punctuation/respiratory arrest`; `target_seconds = voice_required_seconds + 1–2 second screen buffer`; `Planned generation time = Match upwards to the shortest legal duration supported by the current model (target_seconds) `; `submit duration = Planned generation time`. On-camera spoken word, character dialogue and unvoiced presentations use "lines"/action/Total performance estimate → Shortest legal duration" contract. Submit in any mode duration All must be equal to the planned generation duration, and the same one must not be applied uniformly to the entire film without any basis. duration. If the discrete legal duration causes pure narration segments to appear longer than approx. 2 Seconds without narration, you must first merge adjacent semantics or re-cut the fragments before generating instructions; if `target_seconds` If the upper limit of a single segment is exceeded, the segments must be broken up according to natural semantics and recalculated separately, and the speaking speed must not be compressed.

The speech rate load status is fixed as:`ok` = The calculated speaking speed does not exceed the baseline speaking speed + 0.3 and no more than 3.4 Character/Second;`warn` = 3.4–3.6 Character/Seconds, only short sentences, recited formulas or emergency instructions are allowed, and pauses must be retained;`blocked` = Exceed 3.6 Character/Second,VO The actual measured duration is longer than the video, or the pause is deleted to align the video.`blocked` Clips must be corrected in canvas planning before images, videos or formal VO.

## Generate budget gate (HARD-GATE)

Before starting any picture, audio or video generation, a global pre-check must be done and recorded in the planning node: the total number of words in the narration, the estimated total duration, the number of video clips, the number of necessary storyboards, and whether to generate voice-reference generator Timing reference, whether to generate additional independent sound effects, and the estimated number of times to generate them. The budget is estimated based on the number of times it is generated, not just the number of film seconds.

- Pure narration is split according to narration semantics and model duration capabilities, and each fragment is calculated and submitted separately. duration;Other sound topologies according to lines and performances/Action rhythm planning.
- Only necessary storyboards will be generated for the same continuous oral broadcast; when there are no clear changes in composition, storyboards will not be generated repeatedly for each internal shot.
- Flowers, stickers, highlight bars, and light prompts are used as events in the video prompts by default, and assets are not generated separately; additional generation is only performed when the user clearly needs independent editable tracks.
- The timbre reference is an optional call and must be listed separately in the budget preflight; it must not be automatically generated before the user selects it.
- When the budget is not closed or the number of generations is abnormal, compress the number of fragments and assets and indicate the expected calls before entering the generation.

## Question Confirm access control (HARD-GATE)

The narration, visual style, gender, narrative style and screen generation route of the finished film: if the user does not specify it, it must be verified through the real confirmation card Tool confirmation; inherits the user's selection when explicit. After generating the sound reference, "Confirm the sound and continue to generate the video / Regenerate sound reference" and "Confirm all storyboards and generate them" of the storyboard link H3 / "Storyboarding needs to be modified" must always pass the real Confirmation card, cannot be started before receiving the corresponding confirmation. H3 generate.

## export contract

By default, the output is in the following order:

1. **teaching brief**: Audience, goal, duration, format, assumptions;
2. **Content structure**:Module/paragraph and its purpose;
3. **Complete deliverables**: Lesson plans, scripts, question groups, courseware outlines or material results;
4. **Quality inspection results**:fact/teaching/Format check and follow-up verification items;
5. **Optional next step**: Exercise variations, video, courseware or layered versions.

When the user only needs a simple answer, answer directly and complete a comprehension check; when the user requires film or batch output, a complete workflow is executed.

## borders and security

Academic citations, examination materials, experimental safety data and medical/Legal conclusions are drawn from authentic and verifiable sources. Children's content is expressed in a safe, respectful and privacy-protecting manner. When sensitive or high-stakes subjects are involved, prioritize checkpoints from authoritative sources and separate "teaching demonstrations" from "realistic advice."

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
