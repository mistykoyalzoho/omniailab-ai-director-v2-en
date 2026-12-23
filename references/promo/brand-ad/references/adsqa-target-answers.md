---
name: omniailab-promo-brand-ad-adsqa-target-answers
description: "AdsQA Target Answers & Evidence Card" — Brand Ad & TVC (Official) direction detail: read when the user gives only a vague emotion, audience or "premium feel" request, or when the final cut needs stronger persuasion.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# AdsQA Target Answers & Evidence Card

Read when the user gives only a vague emotion, audience or "premium feel" request, or when the final cut needs stronger persuasion. This card turns ad objectives into observable visual and audio evidence; it is not a scoring rubric and does not replace product facts, source verification or the route boundaries of brand-ad.

## Target Answer Table

For each project, write one causal answer stating what the audience should understand after watching the ad:

| answer_id | Dimension | Required content |
| --- | --- | --- |
| answer_visual | Visual concept | Subject relationships, visual symbols, product evidence, and the change that must be seen |
| answer_emotion | Emotion | Emotional starting point, turn, and end point, plus which image / sound triggers each turn |
| answer_theme | Theme / core message | The one line left at the end of the spot, and how product facts support it |
| answer_persuasion | Persuasion strategy | Demonstration, comparison, transformation, authority, social context or another credible reason to believe |
| answer_audience | Audience | Who it speaks to, their life tension or aspiration, and the recognition it should spark |

Append to each answer:

```text
required_evidence: evidence that must appear in picture or sound
failure_if_missing: what the audience will misread if the evidence is missing
priority: must-have | important | optional
```

An answer without observable evidence may not enter the final H3 Prompt; do not substitute abstract adjectives or a hidden brief for evidence.

## Visual Reasoning Card

Write at least one condensed card for every keyframe or sequence:

```text
Visual Reasoning Card
- answer_ids_supported: which target answers this image proves
- unresolved_state: the relationship or question still unresolved at this point
- viewer_position: where the viewer stands, what they can see / do not know
- gaze_flow: eye enters -> blocked / slowed -> focal landing point -> exit
- composition_pressure: one dominant spatial mechanism
- space_roles: what the foreground / midground / background each carry
- primary_action: one primary action
- secondary_clue: one concrete cause or consequence clue
- light_sources: practical light sources, direction, time of day, and light/shadow zones
- lock_constraints: red lines for product identity, materials and continuity
```

Reject the "pretty but evidence-free" moodboard; every image / every shot must answer at least one target answer and carry a clear product action or sound outcome.

## Answer-to-Cut Mapping

Show in the pre-generation confirmation: `answer_id -> required_evidence -> sequence / shot -> product proof -> sound / copy`. In multi-sequence jobs, each sequence carries one primary answer, and all segments share the same product anchor, visual direction and Voice Continuity Lock. The voiceover should express the complete narrative; only confirmed key takeaways go into native stylized lettering, and not every voiceover line becomes a caption.

## Self-Check

After generation, ask item by item:

1. Without seeing the hidden brief, can the audience answer all five questions from the picture, sound and confirmed copy alone?
2. Does the product take part in the causal chain, rather than appearing only at the end?
3. Do the emotional shift, persuasive evidence, voiceover stress, action and stylized lettering all resolve on the same beat?
4. Are there any unverified claims, random identities, fake logos, evidence-free style words or audio breaks across segments?

If any answer cannot be supported by evidence, first write back to the answer table / visual reasoning card, then recompile the affected sequence; do not cover the gap with text overlays or added voiceover in post.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
