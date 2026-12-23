---
name: omniailab-generation-guardrails
description: Generate fail-safe rules —— Camera Lock, Character Permission Isolation, Action Contact Boundaries, and Visual Vocabulary Purification.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Seedance Fail-safe Rules Generation

## Table of Contents

1. Camera Lock
2. Character Permission Isolation
3. Action and Contact Boundaries
4. Visual Vocabulary Purification
5. Audio Continuity
6. Glitch Fix Table

## 1. Camera Lock

Use the following full positive constraints by default; do not replace with a single phrase like "no camera movement":

```text
Static shot, long take, camera mounted on a stable support and remains completely still. Use the same focal length, same shot size, same camera height, same shooting direction, and same composition throughout; do not change the subject's screen ratio. No dolly in/out, no pan/tilt, no crane/orbit, no handheld shake, no zoom, no rack focus, no cuts, no transitions. Only characters and environmental elements move naturally within the fixed frame.
```

If it is an over-the-shoulder composition, lock further: the foreground character is located on a fixed side, the degree of blur remains unchanged, and does not block the protagonist's eyes; the protagonist is always the sharp focus.

When the user explicitly requests camera movement, unlock only the corresponding item and keep other locks. Arrange only one movement intention per shot.

## 2. Character Permission Isolation

Establish a permission table for multi-person scenes first:

| Character | Facial Changes | Gaze/Blinking | Breathing/Voice | Active Actions | Appearance Changes |
|---|---|---|---|---|---|
| Main Performer | Per Timeline | Per Timeline | Per Timeline | Per Timeline | As Needed |
| Supporting Character | Minimal or Fixed | Explicitly Allowed Items | Explicitly Allowed Items | Listed Actions Only | Constant |

Prohibit the use of group emotion descriptions like "everyone is immersed in sadness." Bind each effect to a character name: `Only the female lead...`, `The male lead always...`.

Use positive constant states for static, unconscious, or deceased characters:

```text
The character's eyes are naturally closed, the face is dry and matte, and the appearance remains consistent from beginning to end; no breathing, swallowing, blinking, vocalization, or active muscle response. The body only undergoes passive displacement due to gravity or being supported by others.
```

Do not repeat words like crying, moist, or trembling from the main performer's paragraph in this character's section.

## 3. Action and Contact Boundaries

Open-ended words easily trigger model completion: approach, get close, lean over, hug tightly, press against, move to the face. Change to four elements:

```text
Starting Point + Path + Allowed Contact Area/End Point + Stop State
```

Example:

```text
The female lead's right hand moves from the male lead's shoulder side to the wrist, fingertips stopping at the wrist to check the pulse; the other hand only supports the shoulder and back. The lips, nose tips, and foreheads of both people always maintain a clearly visible gap, with no facial contact.
```

When intimacy is not the plot goal, avoid writing face-to-face proximity. Checking breath can be changed to observing the chest or checking the wrist; a grieving hug can be changed to tightening the arms and lowering the head toward one's own chest.

## 4. Visual Vocabulary Purification

Video models may ignore negative words but retain the negated nouns. The more a glitch concept appears in the prompt, the higher the probability of it being generated.

Execute two steps:

1. Search for nouns and synonyms you do not want to appear, especially liquids, intimate acts, wounds, smoke, text, and camera movements.
2. Delete relevant words from positive paragraphs and negative constraints, and rewrite them as mutually exclusive visible states.

Replacement Examples:

| High-Risk Phrasing | Safe Phrasing |
|---|---|
| Moist but no tears | Stable small catchlights, eye area appearance remains consistent |
| Prohibit kissing | Faces maintain a clear gap, only hands allowed to touch shoulders/back |
| Corpse should not cry | Face is dry and matte, appearance is constant |
| No messy camera movement | Use full Camera Lock |
| No screaming or audio clipping | Unified recording distance and gain, volume is continuous, peaks are controlled |

Only allow the use of corresponding words when the plot truly requires a certain effect; limit it to the designated character, start only from a designated time, and describe the formation process.

## 5. Audio Continuity

Draw the audio envelope first, then write the dialogue:

```text
Base Volume + Relative Change per Sentence + Peak Ceiling + Gain/Recording Continuity
```

Default:

```text
Maintain the same recording distance, same base gain, and natural dynamic range throughout the segment; volume changes between adjacent lines are only small and continuous, no automatic gain jumps, no clipping distortion. Emotion is mainly presented through changes in breath, pauses, speech rate, emphasis, and trailing tones.
```

Avoid letting a line of dialogue suddenly jump from a whisper to a shout. If the plot requires increasing intensity:

1. First make the breathing shallower or sentences shorter;
2. The next line's voice tightens but the volume only increases slightly;
3. Then enter the controlled peak;
4. Retain breath aftershocks after the peak, do not instantly return to normal.

Adjacent repeated lines are easily made into a second sudden surge by the model. Prioritize changing the text function, for example, use "Look at me" after "Wake up..." instead of writing "Wake up!" again with an added sudden volume boost.

## 6. Glitch Fix Table

### Character Crying Unexpectedly

Cause: High frequency of semantic terms like tear film, moist, and teardrops in positive and negative paragraphs. Fix: Delete the entire semantic family in tasks that do not require crying, and rewrite as catchlights, focus, and eyelid rhythm.

### Dead Eyes

Cause: Only "staring straight, bright eyes" without object or focus changes. Fix: Give 2-4 causal landing points; eyes move first, head follows; use natural blinking and stable catchlights, do not frequently control pupils.

### Supporting Character Inheriting Protagonist's Expression

Cause: Group emotion words, two faces in the same frame without permission isolation. Fix: Declare a unique main performer; write positive constant states for supporting characters; bind each effect to a character and time period.

### Unexpected Kissing or Face-Touching

Cause: Open-ended intimate semantics like near breath, foreheads touching, faces close. Fix: Switch to wrist/chest observation; write allowed contact areas and facial gaps; delete intimate actions that might be auto-completed.

### Sudden Audio Clipping on a Line

Cause: Sudden volume boost, screaming, shouting out abruptly, or repeated lines being automatically upgraded by the model. Fix: Unify gain, limit adjacent volume changes, upgrade using breath and trailing tones; rewrite the function of the second sentence.

### Immediate Recovery After Outburst

Cause: Isolated peak, no vocal breath or physical aftershocks in the next beat. Fix: Arrange two levels of continuous elevation before the peak, and retain intermittent breathing, slumped posture, or stalled movement after the peak.

### AI Self-Initiated Dolly, Pan, or Cut

Cause: Only writing "fixed shot" or simultaneously using words like approach, focus, and close-up that can be interpreted as camera actions. Fix: Use full Camera Lock; explicitly change "approach/focus" to character movement or gaze focus; delete conflicting words like camera slowly approaching, turning, or following.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
