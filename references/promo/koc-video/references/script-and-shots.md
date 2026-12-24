---
name: omniailab-promo-koc-video-script-and-shots
description: "Voiceover, Storyboard and Video Prompt" — detailed rules for the creator-native social video (KOC / UGC) direction: first settle how the whole piece progresses, then complete one continuous line of delivery, and only then decide how the shots carry it.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Voiceover, Storyboard and Video Prompt

> **Trigger**: once the character anchor is confirmed, write the voiceover, the storyboard and the final video prompt.

First settle how the whole piece progresses, then complete one continuous line of delivery, and only then decide how the shots carry it. Do not draw a time grid first and then fill each cell with an ad line.

## 0. Settle the content progression and the speech plan

Before writing the verbatim voiceover, think it through in short internal notes: what the opening draws the viewer into; what action, observation, opinion or answer carries it forward; and what new understanding, state or choice the ending arrives at. It need not be a fixed three-act structure, and not every opening question has to be mechanically answered in a particular shot, but every segment must inherit from the one before it and add something new.

With multiple clips, record for each segment "the state the previous segment left behind" and "what this segment adds". If swapping two segments makes no difference at all, they are probably just parallel selling points and have not yet formed a narrative progression.

Before writing the lines, also build a single **speech plan** for the whole film. It is the source of truth for voice ownership: for each piece of voice, state the `speaker` (who is talking), the `source` (on-camera speech / off-screen voiceover) and the `voice_identity` (whether it is the same voice as in other clips); segments with no lines are explicitly marked `no speech`.

- `On-camera speech`: the corresponding character is visibly speaking, lip-synced as needed.
- `Off-screen voiceover`: the narrator is not in frame; on-screen characters must not be written as speaking these lines or lip-syncing them.
- When the same `voice_identity` appears in two or more clips, establish one complete `voice_signature` in the first segment and copy it verbatim into every relevant video prompt. It covers at least language/accent, perceived age, pitch range, timbre brightness, resonance, intimacy, articulation and baseline pace; the emotion, intensity, pauses or relative pace of a given segment may vary, but must not rewrite this lock.
- For multi-person dialogue, record the `speaker` and order of every line; different speakers need audibly distinct identities, without presetting fixed gender, age or vocal templates.

The speech plan is an internal production contract and is not added to the user confirmation questions. The user-facing storyboard presents only the audible relationships and how it finally sounds.

## 1. Write a continuous voiceover

Building on the confirmed opening and core message, first write a passage one person could naturally say in a single continuous run:

- Each passage mainly advances one feeling, judgment or usage process; among synonymous evaluations, keep only the most specific one.
- Support judgments with actions happening right now and concrete observations, instead of stacking abstract adjectives.
- Every line of voiceover corresponds to the current action, observation or immediate judgment, and drives the next action or attitude; do not write ad copy detached from the shots first and then paste it onto the picture.
- Allow short sentences, pauses and asymmetric phrasing; do not make every line a neatly structured ad slogan.
- The voiceover is not required to carry the Hook; when the picture, dialogue or sound has already done the opening, the main voiceover can come in a little later.
- First person may perform a believable usage situation, but must not add hard capability claims or impersonate third-party testimonials.
- The CTA matches the tone of what came before and the real purchase path; if there is no clear entry point, simply land the piece naturally.

Avoid using the same linguistic template repeatedly, such as recurring "it's not... it's...", "what I love most is..." or "it's that kind of...". The point is not to swap out banned words, but to read the whole passage aloud: if it sounds like four unconnected ad headlines, rewrite it as a single line of life.

A 15-second Chinese piece usually runs about 40–55 characters, English about 32–40 words, leaving time for action and natural pauses. If it runs over, first cut repeated evaluations, secondary selling points and adjectives; never ask the character to speed up to fit.

Conversations, interviews and podcasts usually work better at 30 seconds or more for establishing the topic, the characters' views and a natural product tie-in, but there is no minimum length. When shorter, write it as a clip worth watching on its own: built around one concrete question and a substantive answer, without forcing product introduction, selling points and CTA all at once; all speakers' lines share the duration budget. With the product temporarily covered, the conversation itself should still be worth listening to. If the host has to push selling points from the very first question, prefer reworking it as a Q&A between friends, a street interview or an ordinary two-person conversation.

The model generation prompt is written in English. Verbatim lines inside it use `deliverable_language`: English by default for North American/overseas audiences, Chinese by default for domestic audiences, with an explicit user specification taking priority. The user confirmation storyboard uses `working_language`, in which verbatim lines stay in the original `deliverable_language` and are not translated. Exact lines supplied by the user always stay in their original wording. The user's conversation language, the audience's final-film language and the model prompt language are three clearly distinct layers.

## 2. Design shots from delivery and action

First map out the complete real-use action chain: what state the character starts in, how they pick up, open, use, wear or put away the product, and where they finally stop. Picking up, opening, loading, zipping, putting on, adjusting and turning to show can together form one complete logic of daily life; do not cut necessary steps just because there is a lot of action.

Then decide which image carries each action:

- **A-roll** carries the character's sustained delivery, reactions and main narrative.
- **B-roll / coverage** shoots product close-ups, operating steps, on-body relationships, results of use or life moments separately, intercut according to the voiceover and information needs.
- Actions that can be completed naturally from the same setup stay continuous; when the relationship between product and body, occlusion or structural state changes become complex, you can cut to the stable state after the action is complete. The cut omits intermediate deformations the model does not need to compute, not the information the audience needs to understand the usage process.
- Richness comes from meaningful action, character reactions, point of view and coverage; a single generation or a single continuous shot is not required to carry an entire complex physical chain.

Only these changes justify a cut:

- The action enters a new stage that cannot be shown clearly from the current setup.
- The information focus or the object being observed changes.
- A new point of view is needed to show the product's relationship to the body, environment or result.
- The scene or time genuinely changes.

A simple turn, pickup, opening, product use or finishing a sentence can stay continuous. Cut boundaries fall after complete lines and complete actions; do not switch clips or reset state mid-sentence or mid-action. Time segments are content rhythm markers and do not automatically represent edit points. If one shot spans several time segments, state `continuous handheld take`, `the camera continues following` or equivalent natural language in the prompt; only write `cut to` when a cut is truly intended, and state the reason for it.

Every 15-second clip forms at least two perceptible visual progressions. A progression may come from a change in the character's state or reaction, a change in the product's relationship to the character or environment, the camera naturally changing distance and subject as it follows the action, or a cut — after a complete line and action — to an informative reaction, POV or product coverage. Visual progression does not mean cutting exactly twice, nor does it require rotating shot sizes; a continuous follow can create change through character movement, reframing and action results. If the picture stays in the same composition, pose and product relationship for a long time, it is not progression, even if the character keeps talking.

Cuts are triggered by action, reaction or information changes. Never cut mid-sentence or while an action state is unstable just to increase the shot count.

Do not mistake rich action for a continuous physical burden inside one generation. When actions, props or body relationships are complex, split the action chain into several independently obtainable pieces of coverage; each image has a clear start, main action and result, and moves to the next stable state via a deliberate cut. Shot count is determined by viewing rhythm and information needs — never by dropping actions to gain stability, nor by cutting mechanically to tick off an action list.

Few shots does not mean a static picture. The whole piece needs continuous content-relevant visual progress, which can come from character action, product state, compositional adjustment, environmental response or a justified cut; if a segment goes a long time without new information, add progression rather than simply extending static talking.

## 3. User confirmation storyboard

The canvas storyboard presents only what the user needs to judge:

```markdown
# {duration} KOC / UGC Video Storyboard

- Concept: {what actually happens at the opening and how it unfolds from there}
- Character: {who is speaking, and in what situation}
- Sound: {who speaks on camera, who is off-screen voiceover, how each voice ultimately sounds, and how the same voice stays continuous across clips}

| Time | Shot | Picture | Verbatim voiceover | Sound |
```

The Shot column must state whether it is a "continuous follow", "same setup continues" or "cut to close-up"; do not just list a string of different shot sizes and leave the user and the model to guess where the edits are. Product constraints, refs, model parameters, mix parameters and internal prohibitions do not go into the user storyboard.

Write the storyboard and verbatim voiceover to the canvas with writing to canvas, then confirm with a confirmation card. When the user gives feedback via the input box, update the node and reconfirm; after the user edits a node directly, re-read the final version with latest canvas version before generating.

## 4. Multi-clip boundaries

Read the capability's legal durations first, then arrange clips. Boundaries must fall after complete actions and complete sentences:

- Each line enters only one clip; never split a sentence or repeat it in adjacent clips.
- A new clip may inherit the previous segment's end state, but starts from new action and new lines.
- If boundaries cannot be aligned, first shorten the lines, adjust action durations or keep wordless action, then update the storyboard and reconfirm.
- Times in each clip prompt start from `0s`; the canvas storyboard uses the global timeline.

Before generating, merge all clips' verbatim lines in order and check them line by line against the confirmed storyboard: nothing added, omitted, rewritten, duplicated or crossing a boundary.

## 5. Compile the video prompt

The prompt contains only the information the current clip actually needs, organized in natural causal order:

1. For each reference, first state its role and scope in this clip: the identity anchor of a character asset carries the corresponding identity, stable look and content temperament; the original product image carries product facts; the interaction anchor carries the confirmed on-body, handheld or scale relationship. Then separately write this clip's opening state, action and composition. Use an image as first-frame input only when it is itself the clip's starting frame; pass the others as ordinary references, and state the corresponding character asset id and role in the order passed.
2. Platform, aspect ratio, the relationship between shooter and camera, and the necessary spatial information of the scene.
3. Whether the current clip serves as A-roll or coverage, the start and result of the action, and whether time segments continue within the same shot.
4. The verbatim lines from the speech plan, the speaker, on-camera/off-screen source, and where in the action they occur; for off-screen voiceover, state explicitly that the narrator is not in frame and that on-screen characters do not speak or lip-sync these lines.
5. The full `voice_signature` for the same `voice_identity` (copied verbatim; clips must not rewrite it on their own); only this segment's performance variations are written separately as emotion, intensity, pauses or relative pace.
6. Ambient sound and the confirmed feel of the music.

English character references default to `the creator`; do not fill in `he / she` from a sample or persona name. Fix a pronoun only when the user explicitly specifies one, and keep it consistent across all clips.

Footage with real people needs a sustained, content-relevant state and small actions, not a static face plus product. The specific performance is determined by the current action and shooting relationship; do not copy the same set of blinks, stray hairs, sway or skin descriptions into every prompt. When the character's and product's appearance is already conveyed by anchors, do not restate the full appearance.

Handheld is not the problem; a lack of shooting logic is. UGC quick captures, selfie video and a friend filming along can keep slight shake and framing corrections; fixed tutorials or stable product demos use a matching camera setup. Camera changes should help the audience see the action, relationship or information clearly.

## Completion criteria

- The whole voiceover reads as one continuous delivery, not a string of ad lines.
- The opening fully inherits the user-confirmed plan, and what follows delivers on the same content line.
- Every segment carries on from the previous one and adds action, information, opinion or result; segments are not parallel displays that could be freely reordered.
- Every cut has an action, information, point-of-view or scene reason; a timecode alone is not a reason.
- Even with a single shot or few shots, the picture keeps progressing and never holds the same state for long.
- The complete usage action chain has not lost steps for the sake of stability; complex body or product relationships are organized into independently generatable coverage and stable states.
- Prompt is in English and its verbatim lines match the target market's language; character reference, verbatim lines and ref roles are consistent throughout; every character asset, identity anchor and reference mapping is consistent throughout.
- Every voice matches the speech plan's `speaker`, `source` and `voice_identity`; the same voice across clips reuses the same Voice Lock verbatim.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
