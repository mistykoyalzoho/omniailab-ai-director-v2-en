---
name: omniailab-performance-palette
description: Performance signals and fixes table — natural versus high-risk phrasing for each performance channel.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Performance Signals and Fixes Table

## Choosing Signals

| Channel | Best for | Natural phrasing | High-risk phrasing |
|---|---|---|---|
| Eyeline/focus | Realization, relationship, wariness, avoidance | Look at a specific object; hold; shift to beside the shoulder; pull back | Constant "complicated look"; randomly darting eyes |
| Eyelids/catchlight | Attention, fatigue, suppression, delight | Clear focus; steady small catchlight; natural full blinks; eyelids shift with attention | Blinking every second; sustained wide stare; frequent pupil control |
| Brows | Confusion, pain, concentration | Brows briefly draw together then release; one brow tail lifts slightly | Long, deep frown; piling up names of corrugator muscles |
| Lips/jaw | Control, hesitating to speak, anger | Lip line tightens; parts slightly then closes; jaw briefly clenches | Constant trembling; repeated lip biting; exaggerated distortion |
| Breath/throat | Emotion entering the body | Inhale and hold; exhale lengthens; swallow once | Unmotivated constant panting; swallowing on every beat |
| Hands/props | Pressure, memory, decision | Thumb rubs the cup rim, then stops; grip tightens, then releases | Aimless hand-wringing; complex finger choreography |
| Posture/weight | Defense, approach, withdrawal | Body straightens slightly; leans in, then stops; weight shifts ready to leave | Large swaying; kneeling unrelated to the scene |
| Voice | Mask cracking, power shift | Line ending thins; stress lands on one word; one less breath before the line | Shouting throughout; only writing "says sadly" |

## Intensity Gradient

Use levels rather than precise numbers:

- **Latent**: the audience senses something is off before the character admits it; move only focus, breath or one small action.
- **Readable**: one main signal and one supporting signal are enough to read it.
- **Breach**: the mask briefly fails; voice, tears or action cross the line for the first time.
- **Peak**: use only when the story truly needs it; body, voice and decision form cause and effect.
- **Aftershock**: things go quiet after the peak, keeping traces that cannot be immediately recovered from.

## Diagnosing the Puppet Effect

### Emotional jumps

Cause: the stimulus and the final expression land on the same beat. Fix: insert a lingering prior expression, an eyeline pause or an unfinished inhale.

### Overacting

Cause: every facial feature is being directed, with too many intensity words. Fix: keep only a main and a supporting signal per beat, and delay the peak or change it to "almost happens."

### Mechanically symmetrical expressions

Cause: both brows, both eyes and both mouth corners move in perfect sync. Fix: add one slight one-sided onset, then let the whole face catch up.

### Character seems to be waiting for instructions

Cause: only a face, with no goal or action. Fix: add a task or prop action in progress, let the stimulus interrupt it, then decide whether to continue, stop or change.

### Only a sad face, no story

Cause: no target, cost or social mask. Fix: make clear whom the character doesn't want to be seen by, why they can't cry, and what they finally choose to say or do.

### Dialogue and face performing separately

Cause: the timeline does not tie key words to reactions. Fix: write pauses, stress, breath and eyeline before/after specific lines; if the mismatch is a deliberate facade, say so explicitly.

### Ending feels like a power cut

Cause: the ending returns to neutral or immediately cuts to black. Fix: hold one changed look, breath or prop state so the final image lingers.

### Prompt too dense, losing control

Cause: every second is crammed with actions, anatomical terms and image-quality words. Fix: merge into emotional beats; remove fine lines, nostril flares and multi-muscle control that the model can't execute stably; keep eyeline, breath, mouth and hands.

### Negative words reinforcing the opposite

Cause: after "don't/forbidden," the unwanted visual object is described again. Fix: delete that semantic family and rewrite it as a mutually exclusive positive boundary on appearance or action.

### Effects bleeding across multiple characters

Cause: no single main performer is designated, or multiple characters share a vague emotional description. Fix: build a character permission table and bind each change to a specific character; supporting characters use a constant-appearance state.

### Sudden jumps in line intensity

Cause: using "suddenly rises, erupts, screams," or repeated lines getting auto-escalated. Fix: lock mic distance and base gain, escalate continuously through breath, pauses and line endings, and limit volume changes between adjacent lines.

### Erratic AI camera moves

Cause: only writing "fixed camera," or the body text contains camera-ambiguous phrases like slowly approaching, focusing on the character, or following. Fix: use the full camera lock and delete all conflicting camera-move words.

## Quick Self-Test Example

User: `She hears they're breaking up and says it's fine. 15 seconds.`

Emotional proposition: she wants to keep her dignity and also wants the other person to regret it; after hearing the final decision, the old smile lingers for a moment, she responds politely first, her voice thins after "fine," and in the end she no longer looks at the other person, her hand still holding the ticket she never handed over.

Reasonable beats: baseline anticipation → the answer lands → smile lingers/focus pauses → gathers her breath and says "It's fine" → one mouth corner tries to lift but fails → takes back the ticket → eyeline rests beside the other person's shoulder, a thin wetness that doesn't fall.

Avoid: crying immediately upon hearing the answer; continuous frowning, lip biting, swallowing, trembling; returning to a calm smile at the end.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
