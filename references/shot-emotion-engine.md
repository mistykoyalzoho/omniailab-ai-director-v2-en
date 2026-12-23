---
name: omniailab-shot-emotion-engine
description: Single-Shot Emotion Engine — from psychological event to playable process, for single-shot emotion design in P4 / P5.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Single-Shot Emotion Engine: From Psychological Event to Playable Process

> **Scope: single shot / shot by shot.** This file is used for P4 shot-by-shot emotion design and for the emotion layer when compiling video prompts in P5.
> It is not the same layer as this skill's `emotion_curve.md`; do not mix them up:
> - `emotion_curve.md` = the **P0A whole-film** emotion curve (8–14 nodes, the audience tension curve)
> - `shot-emotion-engine.md` (this file) = the **single-shot** emotion engine (the emotional proposition and the inner/outer dual track within one shot)

## Contents

1. Core Model
2. Eight-Beat Algorithm
3. Five Keys to Naturalism
4. Duration Scaling
5. Common Emotional Mechanisms

## 1. Core Model

Emotion is not "what the face looks like"; it is the process by which a character, within a relationship, takes in information, protects themselves and makes a choice.

### Emotional Proposition

```text
What the character wants (desire)
+ What they fear losing (stakes)
+ How they must appear right now (social mask)
+ Which stimulus changes their understanding (trigger)
+ What the body leaks first (involuntary reaction)
+ How the character regains control (strategy)
+ What they ultimately do (decision)
+ What remains after control (aftertaste)
```

For example, "heartbreak" is not a mechanism. A mechanism could be: she wants to accept the rejection with dignity and fears looking pitiful; after hearing the definitive answer, her smile fades half a beat late; she nods politely first, but her voice thins; finally she says "I understand," her gaze resting beside the other person's shoulder instead of meeting their eyes.

### Inner/Outer Dual-Track Table

| Beat | Inner event | Dominant outer signal | Supporting signal | Relationship/environment echo |
|---|---|---|---|---|
| Stimulus | Hears/sees new information | Gaze freezes | Unfinished inhale | Hand stops on a prop |
| Processing | Doesn't believe it yet | Focus briefly drifts | Corners of the mouth hold the old expression | Ambient sound heightened by the silence |
| Control | Maintains composure | Re-establishes eye contact | Lip line tightens | Sits up straighter |
| Leak | Control becomes strained | Lower eyelids moisten | Thumb rubs the cup rim | Cup clinks softly |
| Decision | Accept/refuse/strike back | Shifts gaze to a new target | Voice settles | Pushes back or takes the prop |
| Aftertaste | Emotion hasn't faded | Gaze turns cold/soft | Breathing still uneven | Action stops halfway |

## 2. Eight-Beat Algorithm

Select according to the scene; not all beats need to appear.

1. **Baseline/mask**: establish the character's original rhythm and the state they want others to see.
2. **Stimulus**: a line, a person, an object or an action changes the situation.
3. **Cognitive delay**: the old expression lingers briefly; the eyes pause or lose focus while the mind is still processing.
4. **Body reacts first**: breathing, swallowing, fingers, weight shift and so on happen before the full expression.
5. **Control**: the character steadies their breath, re-establishes eye contact, straightens a prop or forces a polite reaction.
6. **Micro-leak**: one corner of the mouth, the lower eyelid, the tail of a line or a habitual hand gesture exposes the true emotion.
7. **Choice/action**: says a line, lowers a weapon, takes the bowl, steps back, stays or leaves.
8. **Emotional residue**: the expression does not return to neutral; it retains the changed focus, breathing, glistening eyes or distance.

## 3. Five Keys to Naturalism

### A. Delay

Information arrives first, understanding follows, and emotion takes shape last. After bad news, a smile can linger first; after betrayal, a brief blankness; after danger, a held breath before avoidance. Do not write the trigger and the final expression in the same instant.

### B. Misalignment

Different channels need not be in sync: the mouth keeps a polite smile while the eyes darken first; the words say "I'm fine" while the line trails off softly; the hands keep performing everyday actions, but more slowly. Misalignment reveals concealment and relationship pressure.

### C. Asymmetry

Real faces often show slight left–right differences: one corner of the mouth moves first, one eyebrow tail lifts slightly, the gaze moves from the other person's eyes to beside their shoulder. One slight asymmetry is enough; don't specify it for every beat.

### D. Sparsity

Highlight only 1 primary signal per beat. A single pause in the gaze is more believable than "brows, eyes, nose, mouth and throat all changing." Details must serve the cognitive shift, not show off.

### E. Residue

Pulling emotion back is not a reset to zero. After control succeeds, there can still be faintly moist eyes, a slightly tight lip line, breathing that recovers a beat late, a grip that hasn't loosened, a gaze that no longer returns to the other person.

## 4. Duration Scaling

- **3-5 seconds**: stimulus → body reacts first → one decision or aftertaste. Only one turn.
- **6-10 seconds**: baseline → stimulus/delay → control or leak → aftertaste.
- **11-15 seconds**: baseline → stimulus → delay → control → leak → decision → aftertaste.
- **Over 15 seconds**: split into groups by changes in relationship or power; do not stretch the details of the same face indefinitely.

Time segments are rhythm containers, not a requirement to change expression every second. Holds, pauses and blank space are allowed.

## 5. Common Emotional Mechanisms

### Grief/Bad News

Old state lingers → understands → focus loosens → breathing turns shallow → maintains composure → leak through moist eyes/swallowing → accepts or denies → an empty or softened aftertaste. Don't default to tears.

### Anger

Humiliated/boundary crossed → confirms the other's intent → body goes still, gaze locks → voice lowers → one precise action or stressed word → decides to attack/withdraw. Dangerous anger is often quieter; there's no need to shout first.

### Fear

Senses something wrong → holds breath to listen/look → eyes search for an exit or the threat → weight prepares to move → suppresses the voice → chooses to flee, hide or act as if nothing is wrong. Avoid sustained wide-eyed staring and random trembling.

### Love/Attraction

Notices the other → wants to get closer but fears exposure → makes eye contact then looks away → small gestures tidying oneself or a prop → voice softens slightly → re-establishes eye contact → leaves an unspoken aftertaste. Avoid a constant sweet smile.

### Disappointment/Rejection

Expectation still present → the answer lands → expression retracts a beat late → forces politeness → eyes and words diverge → nods/withdraws the gesture → dignified but more distant.

### Joy/Relief

First confirms safety or the answer → releases with an exhale → face loosens starting around the eyes → smile gradually spreads → a movement of approaching or taking something → smile recedes but the body is looser. Avoid an instant full-face laugh.

### Shame/Guilt

Being seen or admitting a mistake → gaze can't rest on the other person → body shrinks or movements become overly neat → words skirt the key point → forced to state the fact → brief eye contact → takes responsibility for the consequences. Don't equate shame with keeping one's head down the whole time.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
