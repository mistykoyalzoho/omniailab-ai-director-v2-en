---
name: omniailab-case-a
description: Case Study A - Realistic Crime Short Film, Night Scenes and Optics, including 16 finished prompts and 11 problem solutions.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# CASE-A · Realistic Crime Short Film (Night Scenes and Optics)

**In a Nutshell**: A fully generated realistic crime short film featuring two unrelated timelines (urban rainy night / desert daytime). Characters exist solely as reference assets, and every single shot is generated using "reference asset + text."

**The Hardest Nuts to Crack**: 90% of the night scenes are pitch black with almost no detail; performance lives entirely in a single eye, an edge light on a shoulder, or a hand pressing a light switch. Yet, video models naturally work against you—they lift black levels, conjure up a sunset sky out of nowhere, "helpfully" illuminate unlit faces, and redraw printed text frame by frame. **More than half the craft in this film is dedicated to solving just this problem.**

---

## 1. Global Style Lock Prefix (Example, Paste Shot by Shot)

One prefix per timeline. Once P1 is finalized, **never rewrite it**, and keep it verbatim at the start of every prompt.

**Timeline A · Urban Rainy Night**

```text
Style: 1990s urban rainy night crime film aesthetic, shot using 1990s live-action cinematography.
35mm anamorphic widescreen, shallow depth of field, extremely deep shadows, crushed black levels with no clean white points.
Primary colors are teal-dark shadows and sodium-lamp amber practical light sources, with reflections on rain-soaked pavement.
The brightest thing in the frame can only be the practical light source itself.
```

**Timeline B · Desert Daytime**

```text
Style: Desert daytime war film aesthetic, shot using live-action cinematography.
35mm, low contrast, gray-lifted black levels, soft blown highlights.
Primary colors are honey and sand tones, creamy golden sunlight, dust and khaki.
```

> Key Writing Tip: **The style prefix is the "sole source of truth for the entire film."** If any shot requires an exceptional look, go back to P1 to handle it; do not modify it within single-shot prompts.

---

## 2. Put Difficult Elements into Still Frames (Core Solution of This Case)

### 2.1 Optical Block — Paste Entirely at the **End of the Scene Plate Prompt**

Do not ask for lens personality in the video prompt; bake it into the plate so that the plate itself becomes that lens.

```text
Strong anamorphic lens personality: horizontal squeeze and compression, oval bokeh,
highlights stretched horizontally, cat-eye distortion at frame edges, slight chromatic aberration increasing toward the edges.
No lens flare, no horizontal light streaks, no floating bokeh circles.
```

**Note**: This entire block appears **only in the plate generation prompt**. None of these words appear in the **video prompt**—not even negative phrases like "no lens flare," because **naming the flare summons the flare**.

### 2.2 Night Scene Sentences (Exposure and Sky)

```text
(Write during plate generation)
Exposure two to three stops lower than target, black levels crushed to zero detail, retaining only a single cool-toned edge light.
```

```text
(Write during framing)
The frame is filled to the edges by the opposite brick wall—no skyline, no ridge line, no clouds.
```

- **Principle 1**: Video exposure follows the **exposure of the first frame**, not adjectives in text. If you write "very dark," the model will still give you twilight.
- **Principle 2**: As long as there is a sky in the frame, it will inevitably drift toward the blue hour. **Crop the sky out of the composition**, and the night will stop fighting you.

---

## 3. Complete Video Prompt Skeleton (Compared Against 13 Block Sequences)

```text
[Scene Context] This scene is the moment the protagonist confirms his old identity; this shot is the exact moment of discovery, static throughout.
[References (by priority)] Character A Reference > Scene Master Plate > Key Prop > Staging Diagram
[Lock] [Paste the verbatim global style lock P1 for Timeline A]
[Geography / Staging] He enters from the right side of the frame, stops one meter to the left of the window, facing the window directly; body oriented at a 3/4 angle to the camera.
[First Frame State] Consistent with the finalized first frame: hand on switch, dark inside the window, three lit windows outside.
[Timeline] Seconds 0–1: Static; Seconds 1–2: Head lifts by about 5 degrees; Seconds 2–3: Turns around, starts moving.
[Dialogue] (No dialogue in this shot)
[Performance Task] [Paste this shot's performance task block, see Section 4]
[Physics] When turning, center of gravity shifts to the right foot first, coat hem lags by half a beat; the first step of movement lands with the heel first.
[Lighting] The only indoor light source is the cool streetlamp light from outside the window, coming from the left, with the right side in shadow; no fill light.
[Color Grade / Lens / Aspect Ratio] Timeline A recipe; lens personality comes from plate; widescreen horizontal frame.
[Sound] Rain sound continuous, indoor extremely quiet; no need for re-recording for this shot.
[Forbidden Items] (Fill in only specific terms that failed during actual testing)
```

> The 13th block "Forbidden Items" is **appended item by item only after actual test failures**, without pre-stacking—stacking negative formulations itself summons those very elements.

---

## 4. Performance Task Block (Example)

```text
Performance Task — [Character Name] (fully engaged in his tactical mindset; work happens in the eyes):
Scene Direction (Shared, unspoken): Make this moment feel like a routine inspection.
Motivation (His fuel): He must confirm he isn't seeing things before he allows himself to be afraid.
Goal: Figure out what is behind that window across the street.
Obstacle: He already knows the answer, and admitting the answer means admitting he is still the same man he was back then.
Tactic: He is merely measuring a distance he has known all along—the measurement itself is his resistance.
Beat by Beat:
— (No dialogue) — Gaze lifts to position in one motion, no scanning back and forth; breath held halfway.
— (No dialogue) — Pupils stop moving, eyes complete the action of "confirmation."
— Breakpoint: The exact moment breathing resumes, his body is already turning.
(Safety: Gaze remains committed to the task, never glazed or vacant; natural blinking rhythm.)
```

> Self-Check: **Nobody plays emotions; everyone plays direction.** Facial expressions are not choreographed; emotion leaks out from under the pressure. See `references/ACTING SKILL.md` appendix for details.

---

## 5. Staging Diagram · Connector Block (Example)

**Step 1 (Diagram Generation Prompt)** — Use the target frame as a **composition-specific reference**: take only framing, camera angle, crop, character position, posture, and proportions, but not photographic quality; **do not add anything not in the frame**; **bodies cut off by the frame boundary must not be completed**. Output: A diagram with a white background, extremely faint grid, and **thin-line outlines without fills**.

**Step 2 (Paste into Video Prompt Reference Area)**

```text
@staging_[code]_[scene]_[version] —— Reference for positioning only
This reference is used solely to read the position, posture, and orientation of each shape within @loc_[code]_[scene name]_[scene]_[version].
All visual qualities of this shot—style, lighting, color grading, face, costume, environment, props—
come entirely and exclusively from @loc_[code]_[scene name]_[scene]_[version] and character references. This shot is a completely realistic live-action footage.

Letter Mapping (Letters exist only in this text block, not on the reference image)
@A = [Blue] shape on image = [Character Asset Tag] → Left side of window, facing window directly, right hand on switch
@B = [Orange] shape on image = [Character Asset Tag] → Left side of frame, back to camera

Rendering Rules: Place realistic, live-action characters (using their respective references) into scene @loc_...
at the positions defined by this reference, taking nothing else from this reference whatsoever.

Lock: All styles, lighting, and textures come solely from @loc_... and character references; @staging_... defines position only.
Everyone maintains locked staging until the action specified by the script occurs.
```

**Attachment Order: Scene reference and character reference first, diagram last.**

**Supplementary Variant of This Case (Geometry/Camera Lock Type)**: When the diagram is **used solely to lock composition and camera angle**, and all styling comes from the scene reference, a **top-down floor plan** can also be used, with **letters replacing characters** on the image—though the risks of color bleeding and letter rendering increase accordingly. Use only when "strictly necessary and the scene reference is strong enough." See `references/BLOCKING SKILL.md` Appendix C.

---

## 6. Sound Lock Block (Example)

Finalized and saved once, **pasted verbatim into every generation, without changing a single synonym**.

```text
[Character Name] — Voice: Low, dry baritone, weathered, unhurried,
slight hoarseness at the bottom, extremely narrow dynamic range; speaking volume lower than room requirements,
very close up, speaking one short phrase at a time with true gaps between sentences; maintains comms discipline even when off the radio.
No theatrical coloring, sentence endings do not rise. American accent.
```

**The Correct Approach to Cross-Shot Audio Consistency**: Picture first, followed by a **dedicated re-recording using a single voice reference** — modifying audio only while keeping the picture untouched, matching lip-sync frame by frame to what is already on screen.

---

## 7. Problem → Solution (Post-Mortem of This Case)

| Problem | Why the Model Does This | Solution |
|---|---|---|
| Night scene won't get dark enough no matter what, always gives a twilight feel | Exposure follows the first frame, not adjectives; any sky in frame drifts to blue hour | **Bake darkness into the plate** (2–3 stops lower, crushed blacks) + **Crop sky out of composition** |
| Lens quality drifts shot by shot (some shots have anamorphic feel, others don't) | Optical terminology in video prompts is unstable | Build optical personality into the **plate**; banish optical terms entirely from video prompts |
| Model "helpfully" illuminates unlit faces | Model defaults to treating faces as the subject | Fix exposure and lighting ratios during the plate stage; the first frame dictates the rest |
| Printed text (signs, packaging, screens) scrambles frame by frame | Text-to-video cannot maintain identical lines of text | **Finalize on-screen text in still frames**; all Chinese text frames take priority with `image2.5` |
| Writing "no flags" causes flags to appear | Words written inside "do not" are also summoned | Change to positive phrasing ("plain, unbranded fabric") |
| Writing "left side of the gun," ammunition belt appears on both sides | "Left side" is read as **left side of the frame** | Bind geometry strictly to the frame: "the side facing the camera" |
| A beat contains "reaction—glance away—re-reaction" | This is the model's default action | Specify only **one** reaction, then go straight to action |
| Writing height as "three meters" does nothing | Numerical meters are meaningless to the model | Use clues: looking down at car roofs, tops of stairs, perspective-compressed humanoid shapes |
| A single rocket strike fires nine rounds | Quantity lacks visual evidence | One flash = one rocket, and **empty tubes must be visible** |
| Falling from a gunshot looks like "posing" | A string of state adjectives was written | Write as a **physical beat chain**: head drops first → asymmetrical shoulders → single knee folds inward → gloved hand drags on ground |
| All shots are centered and at the same height | Default model framing | Every shot **must** vary scale and angle |

---

## 8. Cross-References to This Skill

- Block Sequence and Iron Laws → `references/PROMPT-DOCTRINE SKILL.md`
- Asset Naming and Sound Locking → `references/ASSET-SYSTEM SKILL.md`
- Performance Task Block → `references/ACTING SKILL.md` Appendix
- Staging Diagram → `references/BLOCKING SKILL.md` Appendix C
- Combat → See `CASE-B_hong-kong-neo-noir_color-and-combat.md` and `references/COMBAT SKILL.md`

## Illustrations (Visual References)

**Hard Rule**: Whenever referencing a specific rule from this case in an answer, **you must simultaneously show the corresponding image to the user** and state "Compare with this image"—these concepts are most easily misunderstood through text alone. Full library index and keyword lookup table see `../images/INDEX.md`.

| Image | What it Illustrates |
|---|---|
| `../images/TRG-01_final-film-style-reference.jpg` | Final Film Style: The coldness and darkness of night scenes |
| `../images/TRG-02_character-state-composition_negative-does-not-pass-model.jpg` | Character "Film Negative" and State Relationship: New states are composited point-by-point via masks, **the negative never passes through the model again** |
| `../images/TRG-03_character-state-version-comparison.jpg` | Multiple state versions of the same character side-by-side |
| `../images/TRG-04_anamorphic-lenses-written-into-location-assets.jpg` | Lens personality **baked into location assets**, term completely absent from video prompts |
| `../images/TRG-05_location-asset-entry-diagram.jpg` | Field format of location asset entries (text + image pairs) |
| `../images/TRG-06_blocking-diagram_must-render-from-3d.jpg` | Staging Diagram; **must be newly rendered from 3D each time, reuse of previous images is prohibited** |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
