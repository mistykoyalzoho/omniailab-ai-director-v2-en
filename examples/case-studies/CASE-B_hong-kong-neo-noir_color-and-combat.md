---
name: omniailab-case-b
description: Practical Case B - Hong Kong Neo-Noir Short, Color Shift Battle and Combat Frame-Chains.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CASE-B · Hong Kong Neo-Noir Short (Color and Combat)

**Logline**: A roughly two-minute realistic AI short film featuring 1990s Hong Kong neo-noir aesthetics, taking place entirely in the same apartment on a rainy night, with dialect dialogue and minimal lines.

**The two tough nuts to crack were determined by the script itself**:
1. **Stably pressing the 1990s noir look onto every single shot**—the model repeatedly pulls the cool palette back toward warm tones;
2. **Making a realistic three-move grappling combat sequence work**—AI video models default to breaking it up, slowing it down, and scattering it elsewhere.

The rest of the space is spent handling the "intermediate geometry": doors, stairs, corridors, a beaded curtain—**they must stay right where they are**.

---

## 1. Full-Film Style Locking Prefix (Example)

```text
Style: 1990s Hong Kong neon neo-noir cinema, shot in the manner of 1990s live-action filmmaking.
ARRI 35mm camera body, Zeiss high-speed prime spherical lenses, 1.85:1 spherical aspect ratio.
FUJIFILM ETERNA 500T cold process—coarse organic grain noise, halation on practical light sources,
shallow depth of field. Low-light night scene, crushed shadows, moody and depressed atmosphere.
```

> **The criteria for choosing a film stock model: look at which color its shadows shift toward.** This project first tested Kodak VISION3 500T, and finally switched to ETERNA 500T—for one reason only: **its shadows shift toward green, and this film lives in green**. Stock selection is not about choosing "more expensive," but about choosing "shadows that shift toward the primary color of your entire piece."

---

## 2. Color Shift Battle (The Most Practical Section in This Case Study)

**Symptom**: The model repeatedly flips the originally cool cyan-green corridor into a warm yellow. **The root cause is not in the prompt, but in the reference image**—the reference contains a glowing window and warm spherical sconces, and the model **amplifies** these warm sources. **The negative list ("no yellow") is completely ineffective.**

**The Correct Solution: Switch to a positive color constitutional sentence.**

```text
The dominant color of the frame must be cool cyan-green. Yellow only exists inside the light bulbs
and in a palm-sized halo beneath the light bulbs.
If the frame turns yellow, this frame is wrong.
```

**There are things in the reference image that you cannot crop out and do not want** (for example, an glowing red window in a reference photo)—**do not crop them, and do not write "do not," simply "turn them off"**:

```text
The glowing window in the reference image is turned off in our film.
```

> A single sentence makes the model believe it. This is the highest-ROI sentence in this case study.

---

## 3. Division of Labor and Ordering of Reference Images (Determining "What the Frame Looks Like")

**Key realization**: Once scene photos are attached, the model treats them as **references for composition and camera angles**. Therefore, characters and elements must be separated:

| Reference | Responsible Only For |
|---|---|
| **2D Outline Diagram** (frontal perspective, using letters/colors instead of people) | **Composition and camera angles** (who is where, what angle, what shot size) |
| **Scene Photos** | **Surface and light** (materials, furnishings, direction and color temperature of light), **not responsible for composition** |

**And this must be stated explicitly in the prompt**:

```text
Composition and camera angles = Based on the diagram, not on the scene photos.
```

**Attach the diagram last** (ranked after the scene and character references), allowing live-action references to dominate the style vote.

**The most ruthless trick: fewer anchors beat better explanations.** When the model still grabs the wrong reference, **simply delete that reference from the shot**.

### 3.1 Nailing the World Down with Anchors (Solving "Actions Flying into Other Rooms")

The hero shots in this project repeatedly **teleport**—the protagonist suddenly flies into the corridor or out of the window—**wide shots are locked onto the perspective of the scene reference, dragging the action into its geography.**

Three-step solution:
1. **Downgrade** the scene to "location, furnishings, and light" (no longer serving as the basis for camera angles);
2. **Prohibit** the camera from landing on the axis of the scene reference;
3. **Nail the world down with anchors**:

```text
The camera looks only at the kitchen; the red beaded curtain is in the foreground; his head faces forward passing through the beaded curtain.
```

---

## 4. Physics and Continuity Must Be Written Down

### 4.1 Doors Are the Most Troublesome "Actors"

Which side the hinges are on, whether it opens inward or outward, the tiger pattern painted only on the exterior side of the door—**repeat the complete geometry of the door in every single shot**, because the model reinvents it from scratch every time.

### 4.2 Scale Must Be Expressed Using "Numerical Value + Relationship to Human Body or Known Objects"

```text
The railing is 110 cm high; against a person 185 cm tall, the top handrail falls slightly above his belt.
```

Without writing this, the handrail will drift up to his chest. (Note: writing meters alone is useless for the "sense of height"—that relies on clues; but **the specific dimensions of props** must be nailed down using "numerical value + relationship".)

### 4.3 Quantity Audit

After a "third hand opening the lock" appears once, all close-up shots carry this sentence:

```text
There are only two hands in the frame, both belonging to the same person, extending from the same sleeve.
```

### 4.4 When Continuity Conflicts, Build Another State Asset

An open window repeatedly "closes by itself": **the model believes the reference image, not the story**—the window is closed in the asset, so it treats the window as closed.
**The correct solution is not to negotiate with the model, but to build a separate independent asset for "window open."** Afterward, such continuity errors basically disappear.

> This rule corresponds to two application facets of "New State = New Asset" from `references/ASSET-SYSTEM SKILL.md`.

---

## 5. Walking Is the Hardest Stunt Work

### 5.1 Rising from the Stairwell

Two women must **slowly rise from the stairwell**—head first, then shoulders, then legs, lifted step by step up unseen stairs by the audience. The model's behavior is: either jump up all at once, or delete the stairwell and build a solid wall.

Two repair rules:
```text
Lifted into the frame, one unseen step at a time, taking two to three seconds.
```
```text
The stairwell is a named object that must exist.
```

### 5.2 Normal Walking Must Also Be Locked Down

```text
Heels touch the ground first, left and right strictly alternating, with one foot always on the ground.
```

Without writing this, you get: sliding, both feet leaving the ground simultaneously, stepping twice with the same foot.

### 5.3 Walking Side by Side

```text
Shoulder to shoulder, on the same depth axis, both heads of equal size.
```

Without writing this, the older one will walk ahead.

### 5.4 Consistent Camera Speed (The Most Hidden Rule in Cross-Shot Continuity)

Two tracking shots of the same walk come out with different speeds ("fast feet, slow back view"). Fix: **explicitly write in the prompt "The camera speed of shot 9 is identical to that of shot 10"**.

---

## 6. Combat Cannot Be Saved by Editing

**Symptom**: When a three-move grappling sequence is generated in independent segments, it **inevitably stutters**—each segment re-guesses poses and pacing, and pauses seep into every cut. **Editing cannot save it.**

Four-part fix:

1. **Frame-Chains**: The **last frame** of video segment $N$ serves as the **first frame** of segment $N+1$, with action **handing off mid-way across the cut point**.
2. **One-Shot-For-Hero-Shots**: Write the entire choreographed combination into a **single multi-second timeline**, **real-time speed**, and **explicitly forbid slow motion**—video models love to slow down combat on their own.
3. **Write Action as Stunt Coordinator Notes, Not Emotion**:
   - **Style is character**: Her movement is soft, circular, leading and guiding through grappling, pushing hands—the master uses minimal force; his movement is direct, heavy, half a beat behind.
   - **Name every action and give it vectors**, otherwise the model reinvents the physics every time:
   ```text
   She sweeps him over herself with her leg; when he lands, his face faces her, and his head is oriented toward the window.
   ```
   (When the original text lacked vectors, his body landing method differed in every single strip.)
4. **Combat keyframes are accompanied by their own positioning diagrams**—stick figure drawings of hands and feet attached as **first-frame geometry**.

**When full-body continuity is too expensive**: **Cut into the body**—quick insertion shots of hands, waist, and feet. Jump cuts can hide transitions, increase impact, and **close-ups of feet are much harder to break than wide shots of two people full-body**.

**A single camera movement does the most work**: **A single shot tilting up from her feet, half-way through which she sweeps him to the ground.**

---

## 7. Problems → Solutions (Case Study Review)

| Problem | Root Cause | Solution |
|---|---|---|
| Cool corridor pulled to warm yellow | Warm light sources in reference images amplified by model; **negative list ineffective** | Positive color constitutional sentence; unwanted glowing objects in reference **written as "turned off in this film"** |
| Model grabs wrong reference | Scene photos shoulder dual roles of "composition" and "surface" | Division of labor: **Geometry & camera = Diagram, Surface & light = Scene photo**; state it in the prompt; attach diagram last |
| Still grabs wrong reference despite instructions | Too many anchors | **Delete the attention-stealing reference**—fewer anchors beat better explanations |
| Action flies into corridor / outside window | Wide shots locked to scene reference perspective, dragged into its geography | Downgrade scene to "location/furnishings/light"; prohibit camera from landing on reference axis; nail down with anchors |
| Doors look different in every shot | Model's default recreation | **Repeat complete door geometry in every shot** (hinge side, opening direction, pattern side) |
| Handrail drifts to chest | Writing words without scale | Write "**Numerical value + relationship to human body or known objects**" |
| Third hand appears | Model doesn't count | Uniformly add **quantity audit sentences** to close-ups |
| Open window closes by itself | Model trusts reference images over story | **Build a separate state asset for "window open"** |
| Staircase rise becomes a jump / stairwell disappears | Not written as physics; opening not a required object | Write "one unseen step at a time, taking 2–3 seconds"; name the opening as a **required object** |
| Walking slides / both feet leave ground | No gait lock | "Heels touch ground first, left/right strictly alternating, one foot always on ground" |
| Side-by-side walkers drift apart | No depth constraint | "Shoulder to shoulder, same depth axis, both heads equal size" |
| Two segments of same walk have different speeds | Camera speed unlocked | Explicitly state "Camera speed of shot 9 and shot 10 are completely identical" |
| Combat stutters, contains pauses | Generated in independent segments per pass, re-guessing rhythm each time | **Frame-chaining** (last frame connects to first) + hero shot **one-shot multi-second timeline** + **explicitly ban slow motion** |
| Combat landing varies each time | Action lacks vectors | **Name and provide vectors** for every action |
| Full-body continuity too expensive | Information density too high | **Cut into the body** (close-ups of hands/waist/feet); foot close-ups are most resilient |

---

## 8. Citation Relationships with This Skill

- Block sequence & iron laws → `references/PROMPT-DOCTRINE SKILL.md`
- Paired assets / state assets / sound locking → `references/ASSET-SYSTEM SKILL.md`
- Combat choreography & QA → `references/COMBAT SKILL.md`
- Positioning diagrams (including geometry/camera-locked variants) → `references/BLOCKING SKILL.md` Appendix C
- Night scenes & optics → See `CASE-A_realistic-crime-film_night-scene-and-optics.md`

## Illustrations (Visual References)

**Hard Rule**: Whenever quoting a specific rule from this case study in an answer, **you must simultaneously show the corresponding image to the user** and state "Compare against this image"—these matters are most easily misunderstood through text alone. For the full library index and keyword reverse-lookup table, see `../images/INDEX.md`.

| Image | What It Illustrates |
|---|---|
| `../images/RF-01_final-film-style-reference.jpg` | Final film tone: pitch black + neon |
| `../images/RF-02_silhouette-lock_recognize-by-back-shadow.jpg` | **Silhouette Lock**: Faceless characters for half the film are recognized by costume silhouettes |
| `../images/RF-03_color-constitution-sentence_cool-cyan-green-pulled-warm.jpg` | **Color Shift Battle**: Cool cyan-green pulled to warm yellow, and how the positive "color constitutional sentence" pulls it back |
| `../images/RF-04_blocking-diagram_geometry-and-camera.jpg` | Diagrams lock geometry and camera; scene photos supply surface and light only |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
