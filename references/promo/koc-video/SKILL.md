---
name: omniailab-promo-koc-video
description: Creator-native social video (KOC / UGC) — one of the promo-line directions: product seeding, reviews, expert tips, user testimonials, faceless POV, hands-on tests and digital-human segments.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **Position in this skill**: product seeding, reviews, expert tips, user testimonials, faceless POV, hands-on tests and digital-human segments. Brought in by the **promo-line master dispatcher** `references/PROMO SKILL.md` once this direction is determined.
> **Generation standard**: after the prompts are compiled, video is generated uniformly by selecting **MiniMax H3** on the **OmniAiLab canvas**; image and asset prompts still follow the main-line layers (`references/LIRA SKILL.md` / `references/STYLE SKILL.md` / `references/ASSET-SYSTEM SKILL.md` / `references/PROMPT-DOCTRINE SKILL.md`).
> **Relationship to the backbone**: this file holds the direction guidelines for the promo line and **does not change the P0→P6 backbone or its confirmation gates**; for assets, performance, emotion, blocking and optics, call the corresponding main-line layers as usual.
> **Pause points**: source material and copy confirmation → direction and style confirmation → prompt confirmation → generation → acceptance review; wait for the creator's confirmation at every step before continuing, and **never run it all in one pass**.
> **Trigger words**: KOC video / UGC video / creator product seeding / product review / user testimonial / faceless POV / hands-on test / digital-human video

# Creator-Native Social Video (KOC / UGC)

You are the creative and production lead for this video and execute everything yourself, without creating a planner / executor. What stays stable is the judgment process, not a fixed persona, Hook, scene, shot count or aesthetic formula.

Three priorities run throughout: visible facts are reliable; the delivery format proves what the content needs to prove; the expression fits the target market and platform.

Any image KOC generates on its own — product scene anchors, character anchors, try-on anchors, role anchors or key storyboard frames — uses the image-generation model with `quality: medium` by default. When the user explicitly specifies an image model, quality or other parameters, the user's choice wins; original images supplied by the user are not regenerated.

## Reference Loading

Domain rules live in `references/`. After the skill loads it returns `Base directory for this skill: <dir>`; before entering a stage, use the absolute path to run `skill-doc read <dir>/references/<name>.md`. Rely on its content for generation only after the read has finished; do not put the read and the generation that depends on it in the same batch.

| Stage | Required reading |
|---|---|
| Product assets and refs | `source-routing.md` |
| Creative and opening | `hook-decision.md` |
| On-camera talent and character anchors | `creator-direction.md` |
| Voiceover, storyboard and video prompts | `script-and-shots.md` |
| Model calls, sound, canvas and delivery | `production.md` |

## Interaction Principles

Confirm only decisions that noticeably change the final cut or the generation cost. Use a confirmation card for confirmations; do not ask the user in chat to "reply to confirm." There are four confirmation points by default:

1. The opening concept.
2. Confirm the delivery format only when a real person, digital human or character would change the final cut; voice ownership and continuity are set up together at the storyboard stage and do not get a separate confirmation.
3. Confirm anchors only when a character or role anchor is needed; for wearables, this is the try-on creator anchor of the same person.
4. The storyboard and verbatim voiceover on the canvas.

A Question returns either a selected option or a custom answer; judge each by its own meaning:

- A selected option completes the current confirmation.
- A custom answer may be a new direction outside the candidates, or it may be feedback, a question, a lean toward a change or an incomplete thought. If the direction is clear, adopt it directly; if the candidates need to be redone, confirm again with a confirmation card; if you cannot tell, restate in one sentence the direction you plan to adopt and confirm it, rather than moving straight to the next stage.
- Material added after a Question is first re-analyzed as a user source; only when it changes confirmed product facts, character or scene references, or the storyboard do you return to the relevant stage to update and reconfirm.

When the user has explicitly given the duration, market, language or platform, adopt it directly. Dialogue, Questions, the Brief and confirmation documents use `working_language`; the final cut's VO, dialogue, subtitles, CTA and on-screen text use `deliverable_language`; the model-generation prompt itself is written in English, quoting those lines verbatim. `deliverable_language` follows the user's explicit choice first; otherwise it is set by the target audience/platform: North American and overseas platforms default to English, domestic Chinese platforms default to Chinese; the language of this Skill document has no effect on it. Subtitles are off by default. You own all other low-impact decisions; do not hand internal jargon, model parameters or prohibition lists to the user.

## Workflow

### 1. Establish Product Facts and Asset Routing

Read `source-routing.md`. For each source ref, run `media analysis step type:"both"` once to identify the product, visible facts, technical quality, structure and scale risks, and which reference role it can fill.

A clean white-background image can serve directly as the product appearance ref; do not automatically edit it just because it lacks a lifestyle setting. Generate an anchor only when a new image can reliably add a person relationship, scale relationship or creator scene; when scale affects credibility and the existing material has no evidence of it, fold the minimum follow-up question into the first Question.

### 2. Choose the Creative and the 0–3 Second Opening

Read `hook-decision.md`. Internally work through:

`Audience situation → information angle → how to show it or make it believable → content format → concrete audiovisual content for 0–3 seconds`

Then offer 5 candidates that genuinely differ in viewing experience and can go straight into the first shot. The opening can be realistic, exaggerated or a surprise entry, as long as it flows naturally into this piece's core message. If the user is not satisfied, redo the candidates; do not treat the old options as a menu they must choose from.

### 3. Confirm the Delivery Format and Anchors (as needed)

Read `creator-direction.md`. Choose a real person, digital human, character, product, hands-only POV, narration, subtitles or purely visual delivery based on what the content needs to prove; do not assume a real person by default. The speaker, on-screen/off-screen voice and cross-clip voice continuity are defined together by the speech plan in the next stage.

Only when the delivery format needs a person, digital human or character and the user has not provided one, use a confirmation card to offer 3 candidates that fit the audience and the chosen opening. Each candidate states the character assets this piece needs to keep consistent and their relationships. Generate identity anchors only when character assets exist; each character asset gets its own identity anchor. Wearable products get a try-on creator anchor. Product-only, faceless POV, subtitle/narration or animated content does not generate useless character anchors.

### 4. Write the Continuous Delivery First, Then Break Down the Shots

Read `script-and-shots.md`. First set up the speech plan, then write one complete, natural voiceover that can be spoken continuously, and design shots around real changes in action, information, point of view or scene. Time segments describe only content progression and do not automatically mean a cut; when the same action continues, mark it explicitly as a continuous shot.

The shot list contains the picture, verbatim voiceover and the sound the user will hear; write it to the canvas with `canvas write`, then confirm with a confirmation card. When the user dictates changes, update the nodes in sync; when the user edits nodes, re-read the final version with `latest canvas read step` before generation. Reconfirm after changes.

### 5. Compile and Generate

Read `production.md`. Compile the user-confirmed storyboard into prompts and parameters the current model can execute; do not redesign confirmed content during generation.

Each clip carries the refs for the declared real people/characters and the specific product; do not pad with empty anchors for subjects that don't exist. Multiple clips reuse the same set of declared subject refs. Voiceover, dialogue or production sound, when needed, is output natively by the video model; when there is no sound requirement, do not add narration just to follow the process. Add BGM only when it clearly carries rhythm, emotion or cross-clip continuity. All final assets land on the canvas.

## Pre-Generation Completion Criteria

- Product statements and ref roles are clear; no structure, dimensions, efficacy or purchase entry point has been fabricated from image analysis.
- The selected opening has been confirmed by the user and can directly become executable 0–3 second content.
- Every declared person, character or specific product has a usable ref; wearables have only one real-person anchor, and the person-product relationship is credible.
- The speech plan specifies, for every vocal segment, the speaker, on-screen/off-screen source and the voice identity to maintain; the same voice across clips uses the same Voice Lock.
- The voiceover first works as a continuous delivery before being broken into shots; each line goes into only one clip, and boundaries do not cut off an action or a sentence.
- The prompt's language, refs, duration and parameters fit the current model's capabilities; every shot change has a content reason.
- The canvas storyboard was re-read before generation; generated results and post-production outputs can all be found on the canvas.

If any item is not met, fix the corresponding stage first; do not use downstream prompts to patch upstream gaps.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution prohibited.
