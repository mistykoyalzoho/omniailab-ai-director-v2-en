---
name: omniailab-prompt-doctrine
description: Prompt doctrine layer: the fixed 16-block order, the eleven iron rules, putting the hard parts into the still, and how to write physics and continuity down.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Prompt Doctrine (Fixed Block Order · Eleven Iron Rules · Stills First · Physics and Light)

This layer turns "how to write prompts that don't fall apart" into executable rules. It comes from post-mortems on live-action-grade AI short films: **every rule was paid for by getting it wrong first and then fixing it**. None of it is theory.

## Position and Boundaries in This Pipeline

- **It governs only how prompts are written and ordered.** What goes into them is decided by the relevant layer: image look belongs to `STYLE SKILL.md`/`LIRA SKILL.md`, performance to `ACTING SKILL.md`, emotion to `EMOTION SKILL.md`, space to `BLOCKING SKILL.md`, action to `COMBAT SKILL.md`, video compositing to `CINEDANCE SKILL.md`. This layer defines **how each of their outputs is queued in the final prompt, and which phrasings are forbidden**.
- **It governs image and video prompts only, not platform parameters.** Aspect ratio, resolution, duration and model name all go in the platform UI, never in the prompt body (consistent with the existing pipeline convention).
- **Write image prompts and video prompts in two separate conversations.** The rules of each poison the other: **images need flat light and anti-CG wording; video needs field-of-view degrees and motivated light**. Mix them in one conversation and each side gets corrupted by the other's rules.
- **The iron rules override personal phrasing habits.** Wherever this layer conflicts with another layer's writing habits (for example, someone's habit of writing "don't show..."), this layer wins.
- **It is not counted as a separate sub-skill**; it is a standards layer plugged in stage by stage.

## When to Invoke · How to Invoke

| Timing | How to use |
|---|---|
| **P1 Set the baseline** | Read "3. Put the Hard Things into the Still" and move optics, exposure and in-frame text **forward to the plate stage**, writing them into the "Film-Wide Style Lock"; lock one grading recipe per timeline |
| **P4 First frames** | Plates and first frames must first clear the three gates of section 3 (optical character, exposure and sky, in-frame text); first-frame sign-off adds the checklist in section 6 |
| **P5 Write video prompts** | Every prompt is written in the fixed block order of section 1 and self-checked against each of the eleven iron rules in section 2; all constraints are written as **positive locks** (block 16), with no pre-stacked negatives |
| **Choosing camera setups and lighting** | Get combinations from `references/CAMERA-LIGHT SKILL.md`: first check the **blocking lookup table** `examples/camera-light/blocking-reverse-lookup.md` (genre → scene → characters → story beat), then set values from the intent lookup tables (the other two indexes in `examples/camera-light/`); **block 9 holds the camera setup, block 13 the lighting, block 8 the optical result** |
| **Setting the film-wide directorial style** | Use `references/DIRECTOR-VISION SKILL.md` to set the lead director and the "Director's Statement" (frozen dimensions / variable dimensions / banned list); recommend or load the matching preset from `examples/director-presets/` by genre. **Every item on the statement's banned list must land in block 16's positive lock** (not just said aloud as "no handheld") |
| **Want ready-made blocks** | Take finished pieces from `examples/case-studies/` (style prefix / optics block / color constitution sentence / positive lock block / eyeline block / audio identity block / physics sentence), then adjust them to this layer's standards |

## 1. The Fixed Block Order for Video Prompts

The model sees only the text you hand it; it cannot see "what the previous one said." So **every shot's prompt is an island**: position, pose, wardrobe, props, optics and lighting must be written out in full from scratch every time. "Same as the previous shot" is not an instruction to a model that has no previous shot.

**Every shot uses the same blocks in the same order**, with no improvisation:

| # | Block | What to write |
|---|---|---|
| 1 | Scene context | Where this scene sits in the narrative and what this shot does within it. **Open with a header line "exactly N characters, no duplicates"** (the model loves adding people and duplicating furniture) |
| 2 | Active references | The reference assets this shot actually uses, ordered **character > location > prop > blocking diagram**; **each tag appears only once, in this block** (repeating tags at the end is the most common cause of "generation refuses to start"); **label each item's role** ("@someone as character reference", "@somewhere as location reference"); **location references must explicitly forbid inheriting framing**; mark each item "exactly matching the reference" |
| 3 | Film-wide lock | The P1 "Film-Wide Style Lock" text (**verbatim**) + the grading recipe for this world / timeline |
| 4 | Location map (GEO spatial map) | **Location only, no people, no action**: landmarks, what is frame left / right, which side the camera stands on, **which line it never crosses (the 180° axis)**. Write it once per scene and paste it unchanged into every shot of that scene (see `FEATURE-PRODUCTION SKILL.md` section 2) |
| 5 | Gaze and eyelines | **A block of its own**: where each character looks, who they are locked on, who has their back to camera. Write gaze and body orientation **separately**; unless requested, **never look into the lens** |
| 6 | First-frame state and space occupancy | The picture state of this shot's first frame: **required characters are already in place on frame one** (no empty establishing frames); matches the approved first-frame image |
| 7 | Format mode | **Single continuous shot / controlled multi-shot**; total duration; real-time speed; allowed cut types (see `BLOCKING SKILL.md` Appendix D) |
| 8 | Lens (optics) | Field-of-view anchor + **observable lens result** (optical character comes from the plate; choosing it is covered in `OPTICS SKILL.md`). **One lens per shot** |
| 9 | Camera | Camera height · distance · angle · **which side** · movement · focus behavior · depth of field · handheld texture; write it as "operator behavior," and state what it **never does** |
| 10 | Action timing | A beat-by-beat stopwatch (what happens from second X to second Y); **at most three sentences per beat**; overload a beat and the model smears it |
| 11 | Performance task | The "performance passage / task block" that ACTING rewrote for this shot, verbatim (including inner monologue, phased blinks, micro-event rhythm) |
| 12 | Physics | **Physics lock checklist** + this shot's **physics beat chain** (see iron rule 6 and section 5) |
| 13 | Lighting | **Seven required definitions**: key source · direction · which side the camera is on · whether the subject is shadow or rim · background brightness · exposure priority · allowed highlights (see section 5) |
| 14 | Sound and dialogue | **Dialogue is written only in this block; not one word of it in the action blocks**. Includes: voice identity (VOICE LOCK text) + verbatim lines + timecodes + ambience / SFX + mix (voice close and clean, ambience beneath it, ducked while someone speaks) + **"sound effects only, no music"** (mandatory) |
| 15 | Style and image quality | The grading recipe for this world / timeline + aspect ratio + **quality suffix** (detail and stability: pore-level skin, no jitter, no flicker, face matches the reference at every distance) + **technical closing tags** (photoreal · non-IP · aspect ratio · duration · SFX only · no CG · cinematic) |
| 16 | **Positive lock** | Restate every constraint of this shot **positively** (who is where, looking at whom, saying what, what stays unchanged, **every count**). **No negative phrasing** (see iron rule 1) |

## 2. The Eleven Iron Rules

1. **Say what is there, not what isn't.** The words you write are what you summon, **including the word inside "no."** "No flags" calls the flags back; rewrite it positively as "plain unmarked fabric" and they disappear.
2. **Bind geometry to the frame, not to objects.** "The left side of the gun" will be read as **frame left**. Rewrite it in frame coordinates, for example "the side facing the camera."
3. **One reaction per beat.** "React, glance away, react again" is the model's default, and it kills the moment. Give **one** reaction explicitly, then go straight to the action.
4. **Use cues for scale, not meters, but pin prop scale with "number + relationship."** A sense of height comes from cues: looking down on a car roof, the top of a staircase, a figure compressed by perspective; an isolated "three meters tall" does nothing for the model. **The specific size of a prop**, by contrast, must be fixed, for example "[prop] is 110 cm tall; on a 185 cm man, its top sits just above his belt." Write only "the railing is tall" and it drifts up to chest height.
5. **Countable events need evidence.** One flash equals one rocket, and the launch tube must be visibly empty; otherwise the model fires nine rockets from four tubes. Wherever quantity matters, give countable visual evidence.
6. **Physics as beat chains, not state lists.** For a shot man to read as "dead," the head must drop first, the shoulders go asymmetric, one knee fold inward, a glove drag on the ground; a string of state adjectives just reads as a robot. Write action as an ordered sequence of physical events.
7. **Change shot size and angle every shot.** Left alone, the model centers everything and shoots it all from the same three-quarter height forever. Adjacent shots in the same scene must differ in shot size and camera position.
8. **Count-check countable body parts.** The model doesn't count; it will grow a third hand in a close-up. In any shot where hands, feet or heads appear in close-up, add a count check: "There are only two hands in frame, both belonging to the same person, coming out of the same sleeve."
9. **Switch off unwanted things in the reference; don't crop them and don't write "no."** That glowing window or warm lamp in the reference image will be treated as a real light source and **amplified**; writing "no lamp" only makes it worse. The fix is one sentence stating its **state in this film**: "The glowing window in the reference image is closed in our film."
10. **Never write an age (in any language).** The moment the content filter reads "minor," it gets much stricter. Use **role, wardrobe and action** instead of age.
11. **Keep a banned-word dictionary and replace consistently.** The model penalizes certain words. Confirmed substitutions: **"dark" → "low-key"**, **"bumpy / shaky" → "fast movement"**. Whenever a version keeps failing because of a word, record the substitution in the dictionary and use it across the whole project from then on.

## 3. Put the Hard Things into the Still

**The principle**: anything that "is bound to drift in motion generation" must be solved **one stage earlier**, at the still (plate / first frame) stage. The video model reads those attributes straight from the asset and holds them.

### 3.1 Optics (Lens Character)

- **Don't ask for a lens look in the video prompt**: it will drift shot by shot.
- The right way: **build the lens character into the location plate**, so the plate itself becomes "that lens."
- End the plate prompt with a fixed optics block that states the lens character **positively** (for example anamorphic widescreen horizontal squeeze and compression, oval bokeh, horizontally stretched highlights, cat's-eye distortion at the frame edges, slight chromatic aberration increasing toward the edges), with explicit exclusions (no lens flare, no horizontal streaks, no floating bokeh rings).
- **None of these words appear in the video prompt, not even as prohibitions**: naming flare summons flare. The video prompt describes only "clean glass and controlled specular highlights"; the asset carries the lens character in.
- **Grade the intensity**: use words like "slight / soft / moderate" or "strong / extreme" to **dial** the amount of lens character, rather than knowing only one strength.

### 3.2 Exposure and "Dark"

- **Video exposure follows the first frame's exposure, not the adjectives in the text.** Write "very dark" and the model still gives you dusk.
- Solve both at the asset stage:
  1. **Bake the darkness into the plate**: make the plate 2–3 stops under target, with crushed blacks and only a single cool edge light; later shots inherit it.
  2. **Frame the sky out of the composition**: any sky in frame will drift toward blue hour. Frame the window so it is filled to the frame edge by the brick wall opposite: no skyline, no roofline, no clouds. Then the brightest things in frame are only the practicals.
- Night-scene texture comes from "the brightest thing in frame is a practical light source," not from adjectives.

### 3.3 In-Frame Text (Signs, Packaging, Posters, Screens, Street Signs)

- **Printed text must be finalized at the still stage**; never expect the video model to redraw the same line frame after frame.
- When the frame contains Chinese text, or the deliverable itself is a cover / poster / storyboard, image generation prefers `image2.5` per the existing hard constraint.

### 3.4 Lock the Grade per Timeline

- If the film has two or more timelines whose textures must not bleed into each other (e.g. present/past, reality/memory), **each timeline locks its own recipe at P1**: palette, exposure and contrast, grain, and camera-movement character, all four locked together.
- Grading differences between adjacent shots are unified in the edit, but **the baseline must be fixed at P1**, not left to improvisation in post.

### 3.5 Color: Set It in the Prompt, Not in Post

**Paste the film-wide style prefix into every shot**; it contains four things: palette, exposure and contrast, grain, and camera-movement character. When choosing a film / print stock, **the criterion is "which color the shadows lean toward"**: pick the stock whose shadows lean toward your film's dominant color, not the "more expensive" one.

**The color-cast war**: the model pulls cool images toward warm, and **the root cause is often in the reference image**: bright windows and warm sconces in the reference get **amplified**. **Negative lists ("no yellow") are completely ineffective.**

The fix is a **positive "color constitution sentence"** written into the prompt:

```text
The dominant color of the frame must be [your dominant color]. [Warm color] exists only inside [the single legitimate source],
and in a palm-sized glow beneath it. If the frame turns [the wrong color], this frame is wrong.
```

### 3.6 Division of Labor and Ordering of References

**Key insight**: once you attach a location photo, the model treats it as **a reference for framing and camera position**. So the references must be given separate authority:

| Reference | Responsible only for |
|---|---|
| Plan-outline diagram (see `BLOCKING SKILL.md` Appendix C) | **Composition and camera position** |
| Location photo / location master plate | **Surfaces and light** (materials, set dressing, light direction and color temperature) |

And **state the division of labor in the prompt**: `Composition and camera position = follow the diagram, not the location photo.`

**Attachment order: location and character references first, diagram last.**

Two hard-won lessons:

- **Fewer anchors beat better explanations.** When the model grabs the wrong reference, **simply delete that reference from this shot**; it works better than writing more explanation.
- **Pin the world with anchors.** Wide shots tend to lock onto the location reference's angle and drag the action into its geography (the character flies into the next room). The fix: **demote** the location to "place, set dressing and light," **forbid the camera from sitting on the reference image's axis**, and pin it with one spatial anchor sentence ("The camera looks only at the kitchen, [foreground object] in the foreground, he passes through the middle of [foreground object]").

## 4. Physics and Continuity Must Be Written Down

The model **reinvents, shot by shot,** everything you don't fix in the text. The following five categories must be written out explicitly in the prompt.

### 4.1 Structural Objects (Doors, Windows, Gates): Repeat the Geometry Every Shot

Which side the hinges are on, whether it opens in or out, the pattern painted only on the outer face: **repeat the full door geometry in every shot**, or the door looks different in each one. Likewise, a window the story needs "open" or a stairwell that needs to "exist" must be **named in the text as an object that must exist**, or the model will brick the opening up into solid wall.

### 4.2 Prop Scale as "Number + Relationship"

Meters alone do nothing for a sense of height (that is the cue problem of iron rule 4); but **the specific size of a prop** must be fixed: `[prop] is 110 cm tall; on a 185 cm man, its top sits just above his belt.` Write only "the railing is tall" and it drifts up to chest height.

### 4.3 Count-Check Countable Body Parts

The model doesn't count; it will grow a third hand in a close-up. In any shot where hands, feet or heads appear in close-up, add a count check (see iron rule 8).

### 4.4 State Continuity: Build a Separate Asset for the State

When the story's required state doesn't match the asset (the window is open in the story, closed in the asset), **the model believes the reference image, not the story**, so the window "closes by itself" in the next shot. **The fix is not negotiating with the model but building a separate "window open" asset**; continuity errors of this kind then largely disappear. See `ASSET-SYSTEM SKILL.md` for details.

### 4.5 Walking and Stairs

- **Write rising / descending as physics**: "lifted into frame, one unseen step at a time, over two to three seconds"; otherwise it jumps up in one go.
- **Gait lock**: "heel strikes first, strictly alternating left and right, always one foot on the ground"; otherwise it glides, both feet leave the ground at once, or the same foot steps twice in a row.
- **Two people side by side**: "shoulder to shoulder, on the same depth line, both heads the same size"; otherwise one of them walks ahead.
- **Matching camera speed**: two tracking shots of the same walk come out at different speeds ("fast feet, slow back"). State in the prompt: "Shot N's camera speed is exactly the same as shot M's."

### 4.6 Fights: Frame Chains and a Single Timeline

A fight **can't be rescued by editing**; split into independent clips, it always stutters. It requires: **frame chains** (last frame of segment N = first frame of segment N+1, with the action handed over mid-motion across the cut) + the money shot **done as a oner, written as a single second-by-second timeline, real-time speed, with slow motion explicitly banned**. See `COMBAT SKILL.md` for details.

## 5. Physics Lock and Lighting Priority

### 5.1 Physics Lock (Per-Shot Self-Check Checklist)

Every object and body has physical properties. Ensure, shot by shot: gravity · mass · inertia · friction · contact · weight shift · ground pressure · collision · follow-through · cloth lag · hair lag · liquid flow · blood viscosity · snow accumulation · fire heat shimmer · vehicle mass · door hinge resistance · weapon weight.

Motion must have cause and effect: no floating bodies, no weightless weapons, no frictionless feet, no teleporting, no impossible object motion.

- **Walking**: heel contact → weight shift → hip offset → toe push-off → body mass settles.
- **Running**: real ground contact · knee lift · counter arm swing · torso lean · stride variation · none of that floaty CG running feel.
- **Weapons / props**: the arm visibly carries the weight · wrist angle reacts to mass · objects have inertia · motion accelerates and decelerates · no teleporting between poses.
- **Liquids**: blood clings, drips, smears, pools and stains, and obeys gravity; droplets travel in parabolas; wet contact leaves visible residue.
- **Snow / smoke / fire / dust / particles**: move with the wind direction; when atmosphere is key, present in foreground, midground and background; objects accumulate particles over time; hot air meeting cold produces heat-shimmer distortion.

### 5.2 Lighting Is a Priority Constraint, Not Style Decoration

**Backlight priority lock**, for when the shot calls for silhouette and edge light:

```text
The subject always stays between the camera and the brighter background. The camera always stays on the subject's shadow side.
Unless explicitly lit, the face always stays in deep shadow.
Only rim light, edge light, wet reflections, catchlights and ambient bounce reveal detail.
No frontal key. No flat exposure. No beauty fill. No studio lighting unless requested.
```

If earlier generations came out flat, strengthen it:

```text
Expose the whole shot for the backlight, not for the face. Let the face fall into crushed shadow.
Silhouette and edge outline carry the image.
```

### 5.2·B Animation / Mixed Media: One Lighting Phrase for the Whole Film (Hard Rule)

The live-action track allows per-shot lighting adjustments; **the animation and mixed-media tracks do not**.

**Key finding**: midday light makes hand-drawn / stylized environments **flat, dull and volumeless**. Same assets, same brushwork, **change only the light to late afternoon**, and the image immediately warms up, with layering and volume coming out. **For establishing visual identity, light matters more than surface treatment.**

**The locked formula**: `hand-drawn location + golden-hour side-backlight + long, crisp cast shadows`

**Hard rule**: once a test works, **reuse the same lighting phrase in every shot of the film**, and **do not re-describe the lighting shot by shot**. Repeating one stable lighting formula is the cheapest, most reliable way to make different shots "look like they belong to the same film."

```text
[Lighting formula] Late-afternoon golden hour, low-angle warm sun raking across, long and well-defined cast shadows, warm highlights,
strong volume and layering, hand-drawn brushwork detail preserved in the environment's shadows.
```

(Full guidance in `references/ANIMATION SKILL.md` section 3; finished block in `examples/case-studies/CASE-F_animated-short_3d-previs-and-hand-drawn-backgrounds.md` 1.2.)

### 5.3 The Seven Required Lighting Definitions

Every shot must define: **key source · light direction · which side of the light the camera is on · whether the subject's camera side is shadow or rim light · background brightness · exposure priority · allowed highlights**.

```text
The camera always stays on @protagonist's shadow side. Morning light comes from frame right, behind him and off to the side,
forming a golden rim on his shoulders and the top of his head, while the side facing camera stays dark.
No flat frontal light, no beauty fill.
```

### 5.4 Dialogue Rules

- **Speak only the line the script wrote**: no added words, no improvising, no subtitles, no narration (unless requested); don't say character names unless they are in the line; no voice-over unless explicitly specified.
- **Mouths that aren't speaking stay still.**
- Ambience **drops back** under dialogue; voices are close, clean and emotionally controlled.
- When you need a silence frame: **at least 1 second of silence before and after each line**. When speech must start immediately: **the line starts within 0.3 seconds of the main shot beginning**.
- When citing the previous shot's audio context, carry only emotional continuity: `Audio context from the previous shot only, not picture content: "that line."` **Never** let someone or something appear in this shot just because it was in the previous shot's audio.

### 5.5 Reference Control Hierarchy (Who Controls What; No Overreach)

| Reference | Controls only |
|---|---|
| Identity reference | Face, body, age, proportions, wardrobe, distinctive anchors |
| Location reference | Architecture, materials, geography, atmosphere, landmarks, (when needed) light direction |
| Prop reference | Shape, scale, material, hand contact, state |
| Vehicle reference | Model, decals, chassis, doors, position, motion, damage, reflections |

**Never let a location reference override the camera angle this shot requires** (unless the creator asks); **never let a style reference override identity, blocking, action, optics or lighting**.

### 5.6 Where Style Language Goes

**Style must serve control, not replace it.** Style goes after **space, optics, action and lighting** (block 12 in the block order).
Good example: `Kodak VISION3 500T, natural low-key backlit silhouette, real grain, solid physical cinematic texture.`
Avoid: purely poetic mood language · vague cinematic adjectives with no physical direction · style references that contradict the camera or lighting · stacked cinematographer names.

## 6. Pre-Delivery QC Checklist

**When writing prompts (P5, per shot)**:

1. Are all 13 blocks present and in order? Has any block been dropped or merged?
2. Is there any negative phrasing anywhere? (Search every sentence for "don't," "no," "avoid," "remove")
3. Is geometry bound to an object's anatomy instead of the frame? ("the left/right side of X")
4. Does a single beat get more than one reaction?
5. Where height/scale is involved, are you using cues or meters?
6. Where quantity is involved, is there countable visual evidence?
7. Is the action a beat chain or a state list?
8. Does this prompt contain any lens-character vocabulary? (Yes → move it to the plate and delete it all from the body)
9. Do this prompt and the adjacent shots in the same scene differ in shot size and angle?
10. Is the color sentence written as a positive "color constitution sentence"? Are unwanted glowing objects in the reference handled with "closed in this film" rather than negatives?
11. Is the division of labor among references clear (geometry and camera position to the diagram, surfaces and light to the location photo)? Is the diagram **attached last**? Is there a scene-stealing reference that should be deleted?
12. Is the geometry of structural objects (doors/windows/openings) written in full every shot? Is prop scale given as "number + relationship"? Do countable body parts carry a count check?
13. For shots with walking/stairs, are the gait lock, side-by-side constraint and cross-shot camera-speed match written in?

**When producing first frames (P4, per shot)**:

1. Is the plate/first-frame exposure already the final desired exposure? (Don't count on darkening it at the video stage)
2. Is there sky in the composition? Yes → reframe.
3. Has in-frame text been finalized in the still?
4. Is the optical character already present in the plate/first frame?
5. Has color been set in the style prefix (including the stock-selection criterion)? Have warm sources/glowing objects in the reference been handled?
6. Has the first frame written every opening that "must exist," every open window, and the door geometry into the picture state?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution or redistribution is prohibited.
