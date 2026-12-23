---
name: omniailab-blocking
description: Blocking and mise-en-scène layer — locks a cross-shot blocking baseline; includes Appendix C (staging diagram method) and Appendix D (first-frame occupancy and format modes).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# BLOCKING — Blocking and Mise-en-Scène Layer (Cross-Shot Blocking Lock)

Upgrades "where a character stands, which way they face, how they move" from prose description to **reusable, verifiable coordinate data**, so blocking within one scene stays consistent across every shot and eliminates the "still on their mark in the last shot, drifted in the next" problem.

---

> **Relationship to the film-art knowledge layer**: this layer owns **coordinates and cross-shot consistency** (where a person is, which way they face, how they move; verifiable and inheritable). **Why they move that way** (movement must be motivated, depth and layering, ensemble scenes handled in groups, distance and dead space) comes from `FILM-ART SKILL.md`; see `film-art/05-staging-and-camera.md`. **Lines of action and axis-crossing decisions** are in `film-art/04-visual-language.md`. **This layer is authoritative for coordinates and protocol; the film-art layer is authoritative for staging design and axis decisions.** Design the staging first, then use this layer to lock it into coordinates. Doing it the other way round (patching blocking with camera setups) will not make the scene better.

## 1. Position and Boundaries in This Pipeline

This file is the **blocking / mise-en-scène layer** of the OmniAiLab AI Director skill. It sits under the CINEDANCE (video prompt) system and works alongside ACTING (performance), EMOTION, LIRA (image), STYLE (art style) and COMBAT (fight choreography). **It does not count as a separate sub-skill.**

It is responsible only for "where exactly people and objects stand in space, which way they face, how they move, and how that holds across shots": coordinates, facing, pose, movement paths, camera coordinates, spacing and clipping, and cross-shot continuity.

Seven boundary rules (important; they override the defaults inside this file):

1. **Space only, no copy.** This layer outputs "Blocking Summary + Blocking Data + Scene Data". **It does not output image or video prompt text.** Prompts are written by LIRA (image) and CINEDANCE (video) from this layer's data.
2. **Shot conventions defer to the main pipeline.** Blocking data describes "where the camera is and where it points", but shot size, camera movement and cutting structure always follow the storyboard design confirmed in P4 and the cinematography baseline from P1. This layer does not change a confirmed shot design.
3. **Pose conventions defer to ACTING / EMOTION.** This layer only provides the **spatial posture of the body** (standing / sitting / lying / kneeling / fighting...) and joint angles. Why a character takes that pose (objective, obstacle, tactic, beat, emotional premise) is decided by `ACTING SKILL.md` and `EMOTION SKILL.md`. This layer does not write performance motivation.
4. **Fight conventions defer to COMBAT.** When close-quarters fighting is involved, the action content (action spine, action chain, shot contract, observation axis) is choreographed by `COMBAT SKILL.md`. This layer only **lands COMBAT's action onto coordinates and poses** and standardizes weapon IDs.
5. **Parameters stay out of prompt text.** Fields in this layer's data such as `aspectRatio`, `fov` and duration are **structured fields for the director's console and the platform**. They may appear only in scene data files or the platform UI and **must never be written into image / video prompt text** (in prompt text, use contextual descriptions such as "wide landscape frame" or "this shot's actual duration").
6. **Tool conventions.** Scene data is structured input for the **OmniAiLab Director's Console**. Field names follow the fields actually shipped in the OmniAiLab Director's Console. If the actual fields are named differently from this file's schema, map them by **semantic equivalence** (position → coordinates, facing → angle, pose → preset...) without deleting or altering meaning.
7. **Locked story only.** Do not use this layer to add characters, change character relationships, or add or remove scene objects.

Platform convention: this layer uses only the director's console and canvas features of **OmniAiLab** (https://www.omniailabx.com/). Attribution is always `OmniAiLab`.

---

## 2. Root Cause and Remedy

### Root cause of drift

Every shot **re-describes the space in words**. The AI reads sentences such as "the heroine is in the middle of the classroom, several boys are on the floor", **worded differently every time and with no coordinate system**, so each shot re-infers the layout independently → position, facing, screen left/right and distance are all re-rolled.

Prose anchors ("within 1 meter", "back against the wall") fix accuracy **within a single shot**, but not consistency **across shots**: when the next shot is rewritten, those anchors get recombined.

### Remedy: one blocking baseline per scene, shared by the whole film

- Each scene (space) has **exactly one** "blocking baseline": the coordinates, facing, pose and held weapon of every character present, plus prop positions and the camera reference, hard-coded in a data structure.
- **Each shot pulls from the baseline** and changes only the fields that actually change in that shot (who moved, who turned, who fell).
- **Characters that do not need to change are all frozen** (`locked`). Shot data keeps their baseline values; they are not rewritten or re-described.
- On a cut you must state explicitly "who, from where, to where, via what, over how long". **Anyone not written = did not move.**

> Core discipline: **no evidence of a coordinate change, no change to blocking.**

---

## 3. Workflow

1. Extract from the script / storyboard: scene, characters and relationships, key actions, weapons, props, point of view, lighting, story focus.
2. **Set character positions and facing first → then supports and set dressing → finally camera, lighting and continuity.** The order cannot be reversed.
3. Choose a `posePreset` for each character; add `poseControls` (per-joint angles) only for precise actions the presets cannot cover.
4. Pick one stable `weapon` ID from the weapon library based on the action's meaning (see `blocking-weapon-library.md`). If the user explicitly specifies one, the user's choice wins. **With no weapon semantics, omit `weapon`**; never auto-assign weapons to everyday characters or minors.
5. Validate: grounding / seated support, clipping, occlusion, spacing between characters, action lanes, weapon grip, frame safe area.
6. Output in the fixed four-part format and complete the cross-shot continuity self-check shot by shot.

---

## 4. Space and Facing Rules

- The ground is `y=0`, `+Y` is up; the main action area is near `[0,0,0]`.
- When a character faces target point `[tx,tz]`, the facing angle is `facing = atan2(-(tx-x), -(tz-z))`.
- Facing angle convention:

| `facing` | Front faces |
|---|---|
| `0` | Toward `-Z` |
| `1.5708` | Toward `-X` |
| `-1.5708` | Toward `+X` |
| `3.1416` | Toward `+Z` |

- Units are always **meters**; coordinates are scene world coordinates. Within one scene, across shots, **never convert units and never move the origin**.

---

## 5. Pose Presets and Joint Controls

Supported `posePreset` values (21):

`stand`, `t-pose`, `walk`, `run`, `sit`, `lie`, `crouch`, `kneel-one`, `kneel-two`, `hands-on-hips`, `lean`, `bow`, `think`, `fight`, `kick`, `throw`, `push`, `wave`, `reach`, `cross-arms`, `phone`

- **Seated** poses must match the actual position and height of the chair or bench; **downed** characters sit close to the ground; **standing and running** characters have at least one foot firmly planted.
- For precise actions a preset cannot express, override with `poseControls`: angles for body, torso, head, shoulders, elbows, hands, hips, knees and feet.
- Prefer presets; use joint controls only for the degrees of freedom you truly need, and do not rewrite an entire pose with joint angles.
- When a character keeps the same pose meaning across shots, **reuse the same preset and freeze it**. Do not swap in a near-synonym preset to re-describe it (that is a common entry point for drift).

---

## 6. Multi-Character Spacing, Lanes and Occlusion

- Keep at least **0.35 m** of clearance between characters and solid props as a rule.
- **Action lanes** (movement routes, swing arcs, thrust directions) must not pass through walls or major props.
- Occlusion must be intentional: foreground occlusion must state "who covers whom, and by how much". No accidental clipping.
- Frame safe area: for characters at the edge of frame, keep their range of motion such that camera movement does not push them out of frame.

## 7. Height and Support Checks

- Every character must have a clear **support**: the ground, a seat, a wall, a tabletop, or another character.
- Airborne states (jumping, flying, being knocked back) must state the **takeoff point, apex and landing point**, plus the support at the landing point.
- Within one scene, support state must not change without reason; rebuild the baseline when the scene changes.

---

## 8. Camera and Paths (Coordinate Layer)

- Camera and characters are related in **one coordinate system**: `camera.position`, `camera.target`, `camera.fov`. Camera side (who is camera-left / camera-right) is derived from coordinates, not adjectives.
- Character movement uses `movementPath` (at least two `[x,y,z]` points), with duration set at top level by `characterPathDuration`.
- Continuous camera moves use `camera.keyframes` and `camera.pathDuration`; paths should avoid walls and the actors' action areas.
- First-person `bodyView` uses only `hands` or `none`; `handView` can be `left`, `right` or `both`.
- Aspect-ratio candidate values and all field definitions are in `blocking-stage-schema.md`. **These values go only into director's console fields, never into prompt text.**

---

## 9. Cross-Shot Continuity Protocol (Core of This Layer)

### 9.1 Establish the baseline

When a scene is first entered, establish its "blocking baseline", containing: `id` / `name` / `color` / `position` / `facing` / `posePreset` / `poseControls` / `bodyType` / `scale` / `weapon` for every character present, plus scene props and the camera reference.

**Once confirmed, the baseline is the single source of truth for that scene across the whole film.** No later shot may rewrite it from memory.

### 9.2 Pull data shot by shot

- Each shot writes only the character fields that **change in that shot**; unchanged characters inherit the baseline and keep `locked`.
- Characters that **move**: write a `movementPath`, or "start/end coordinates + duration"; one of the two is mandatory. Never write just "walks over".
- Characters that **turn**: write the new `facing` value and the reason for the turn (called back / turns to grab something / turns to respond).
- **Weapon state changes** (drawn / lowered / dropped / switched hands) must be stated explicitly, and later shots inherit the new state.
- **Entrances / exits** must state the entry-point coordinates or exit direction. Nobody appears or vanishes out of thin air.

### 9.3 Twelve items every cut must inherit

1. Current list of characters present (no more, no fewer)
2. Location geography and coordinate origin
3. Screen left/right relationships and side of the axis (unless this shot crosses the line on purpose; crossing must follow the storyboard rules and the "observation axis and re-establishing after crossing the line" section of `COMBAT SKILL.md`)
4. Eyeline targets
5. Lighting direction
6. Wardrobe and accessories
7. Wounds and stains
8. Handheld props and weapons
9. Hand state (what is held, empty or not)
10. Continuity of blood, snow, dust, sweat, water, fire, smoke and similar
11. Object states (door open/closed, lights on/off, chair knocked over or not)
12. Emotional progression (carried over from the previous shot, never reset to zero)

After a cut: **never reset the action**, **never teleport a character**, **never change distance to a landmark without time and movement to support it**, **never introduce new props or new characters**.

### 9.4 Drift troubleshooting order (check in this order when blocking drifts)

1. **Was** a baseline established for this scene? No baseline → add one first; this is the primary cause.
2. Did this shot **rewrite the coordinates / facing / pose of an unchanged character**? If so → revert to inherited + `locked`.
3. Does a moving character only have "walks to" with no coordinates or path? Add a `movementPath` or start/end coordinates + duration.
4. Are camera and characters in the same coordinate system? Camera computed in a separate system → bring it back into the same one.
5. Was a near-synonym pose preset / near-synonym prop name swapped in? Standardize to the single value in the baseline.
6. Check the twelve inherited items one by one and find the first inconsistent item.

---

## 10. Integration with the Main Pipeline

| Pipeline stage | What the blocking layer does |
|---|---|
| P1 Creative baseline | Read-only, no intervention: aspect ratio and lens family follow P1; this layer's `aspectRatio` / `fov` must obey the P1 lock |
| P2 Character master sheets / model sheets | Character consistency anchors (face shape / hairstyle / wardrobe / ID badge) are bound in this layer via `id` / `name` / `color` so they can be called by name across shots |
| P2 Key props / P3 Set assets | Props and sets enter blocking data as **spatial anchors**: props use `kind` / `size`, architectural elements use `box.semanticType` |
| **P4 Storyboard and first frames** | **Main battlefield.** First produce the film-wide blocking baseline and a shot-by-shot blocking table, then generate first frames; spatial descriptions in first-frame prompts must be translated from the blocking data, not freshly worded |
| **P5 Video prompts** | CINEDANCE pulls from blocking data: first-frame state, spatial staging, eyelines and body facing, landmark proximity, movement direction and path |
| P6 Generation / editing | During QC, check each shot against the "twelve items every cut must inherit" |

---

## 11. Output Format

Output strictly in this order:

1. **[Blocking Summary]**: subjects, shot-size layering, action relationships and shot focus (a one-sentence-level explanation for humans).
2. **[Blocking Data]**: character table (ID / name / color / coordinates / facing / pose / weapon / body type) + props and supports table + camera parameters + inherited continuity items.
3. **[Assumptions and Risks]**: key assumptions, plus occlusion, collision, support and out-of-frame risks.
4. **[Scene Data]**: `SCENE_JSON`, valid JSON with no comments (field definitions in `blocking-stage-schema.md`).

> Blocking data and scene data are **internal intermediate artifacts and optional deliverables**, not prompts. If the author uses the OmniAiLab Director's Console, `SCENE_JSON` can be used as its input. Even without the console, **[Blocking Summary] and [Blocking Data] must still be produced**: they are the only basis for cross-shot consistency.

---

## 12. Delivery Checks

- Scene data contains six top-level keys: `scene`, `characters`, `props`, `camera`, `lighting`, `continuity`.
- Generate only pose, weapon and first-person fields supported by the current version.
- Characters are grounded or seated firmly; weapons match the action without clipping; spacing ≥ 0.35 m; action lanes are not blocked by walls or props.
- **Check the twelve inherited items shot by shot**; any character not mentioned keeps their baseline position and facing.
- Blocking summary, blocking data, risk notes and scene data are **all consistent with one another** (Appendix B is the itemized checklist).

---

## 13. Naming Boundaries

This layer sits at a different level from neighboring files; they must not substitute for one another:

| File | Level | Owns | Stage |
|---|---|---|---|
| `storyboard.md` | Shot layer | How shots are cut and ordered, duration and rhythm | P4 |
| **`BLOCKING SKILL.md` (this file)** | **Spatial layer** | Where people and objects stand in coordinates, which way they face, how they move, how it holds across shots | Produced in P4, used in P5 |
| `COMBAT SKILL.md` | Action layer | How these ten seconds of fighting play out (action spine, action chain, shot contract) | Fight shots |
| `CINEDANCE SKILL.md` | Prompt layer | Writes space and action into executable video prompts | P5 |
| `emotion_curve.md` | Film-wide layer | Film-wide emotion curve | P0A |
| `shot-emotion-engine.md` | Single-shot layer | Per-shot emotion engine | P4 / P5 |

Division of labor in one line: **BLOCKING decides "who is where", COMBAT decides "how they fight", CINEDANCE decides "how it becomes a prompt".**

---

## Appendix A: Blocking Examples (Five)

These show how to translate a rough idea into coordinate-based blocking. The examples reuse five typical multi-character setups from the source material, rewritten to this pipeline's conventions (live-action photoreal, coordinate-based, [parameters stay out of prompt text]).

### A1 · Classroom brawl (one vs. many downed)

- **Input idea**: Japanese classroom; the heroine (a girl in a Japanese high-school uniform) in a fighting stance, several villains knocked down in varied poses, the classroom in chaos; live action.
- **Blocking points**:
  - Heroine `char_heroine` stands near the origin `[0,0,0]`, `facing` toward the nearest downed villain, `posePreset: fight`.
  - 4–5 downed villains fan out around the heroine at 1.0–2.2 m, `posePreset: lie`, each with a different `facing` value to produce "varied poses".
  - Supports and environment: overturned desks use `box.semanticType: step` as foreground occluders; scattered paper is a ground layer and does not count toward character spacing.
  - Camera: slightly high-angle medium shot above the crowd; `camera.position` covers the heroine and the two nearest downed villains.
- **Key constraints**: spacing between the heroine and each downed villain ≥ 0.35 m; all downed villains flat on the ground and not overlapping; foreground desks must not cover the heroine's face.

### A2 · First-person POV (subject off camera)

- **Input idea**: first person; Japanese classroom; the protagonist is an ordinary boy (off camera, face never seen) who sees the heroine surrounded, clenches his fists nervously and wants to step in and help.
- **Blocking points**:
  - `bodyView: hands`, `handView: both`; the protagonist's body is not in frame and exists only through hands and point of view.
  - The heroine and her attackers are 3–5 m directly ahead of the protagonist, forming depth layers: the heroine in the mid-ground, the attackers ringed around her.
  - Camera = the protagonist's POV coordinates, with `facing` matching the protagonist's facing.
- **Key constraints**: in first person, guard against distorted hand proportions; attackers must not cover the heroine's face; the protagonist's body must not accidentally enter frame.

### A3 · Street standoff (high angle, armed)

- **Input idea**: Japanese street; hero and heroine in school uniforms in fighting stances, villains of varied builds holding different weapons; camera high and behind the villains, shooting down.
- **Blocking points**:
  - Hero and heroine side by side or back to back at center, supported by the street surface.
  - 3–4 villains form an outer encirclement that leaves **a single gap** (the protagonists' breakout direction).
  - Weapons use stable IDs from `blocking-weapon-library.md` (e.g. `baseball-bat` / `knife` / `parang`).
  - Camera placed high behind the villains, its `facing` at a clearly defined angle to the gap direction.
- **Key constraints**: before entering `fight` choreography, set the A/B screen positions and the gap direction (choreography goes to COMBAT); leave ≥ 0.8 m on each weapon's swing side.

### A4 · Aerial chase (airborne support)

- **Input idea**: medium shot; a superpowered girl (Japanese high-school uniform) flies Superman-style out of an encirclement while mutant villains behind her fire energy waves in midair; realistic style.
- **Blocking points**:
  - Heroine high up at `y≈2.5`, `facing` toward her escape direction; villains fan out behind her at `y≈1.8–2.2`.
  - Flight = **airborne support**: you must state takeoff point, apex and landing point (the landing point for this scene comes in a later shot).
  - Energy-wave directions match each villain's `facing`; no contradictory directions.
- **Key constraints**: airborne characters spaced ≥ 0.35 m, with no overlap of beat points / wing surfaces; **height values must be written explicitly**, never just "in the air".

### A5 · City street battle damage (crowd fleeing)

- **Input idea**: Akihabara, Japan; the environment wrecked by fighting; the protagonist is a humanoid monster throwing a kick while crowds scatter; realistic cinema.
- **Blocking points**:
  - Monster at center, slightly in the foreground, `posePreset: kick`, `bodyType: giant`.
  - The fleeing crowd scatters in layers in the background, `facing` always away from the monster; ≥ 0.35 m between people.
  - Architectural elements (signs, fences, vehicles) are tagged with `box.semanticType` as `wall` / `vehicle` etc., serving as spatial anchors that fix the street's orientation.
- **Key constraints**: the fleeing crowd must not run against the flow; debris must not land in any character's action lane; the monster's range of motion must fit the frame safe area.

---

## Appendix B: Pre-Delivery Blocking QC Checklist

- [ ] Scene data contains six top-level keys: `scene` / `characters` / `props` / `camera` / `lighting` / `continuity`
- [ ] Every character present has `id` / `name` / `color` / `position` / `facing`
- [ ] Every character has a `posePreset`; precise actions are supplemented with `poseControls`
- [ ] Every character has a clear support (ground / seat / wall / tabletop / airborne three points)
- [ ] Character spacing ≥ 0.35 m, no clipping, no accidental overlap
- [ ] Action lanes (movement, swings, thrusts) are not blocked by walls or major props
- [ ] Weapon IDs come from `blocking-weapon-library.md`, with grip direction matching the action
- [ ] Camera and characters share one coordinate system; screen left/right can be derived from coordinates
- [ ] Every moving character has a `movementPath` or "start/end coordinates + duration"
- [ ] Every unchanged character inherits the baseline and is marked `locked`
- [ ] The twelve inherited items are checked shot by shot, and the first inconsistency is fixed
- [ ] The coordinate origin and units have not changed within a scene
- [ ] Aspect ratio, resolution, duration and model names do not appear in any prompt text
- [ ] Blocking summary, blocking data, risk notes and scene data are all consistent
- [ ] No characters added, no props added, no change to who wins or the ending

---

## Appendix C: Staging Diagram Method (`@staging_` — control blocking directly with one image)

The **coordinate baseline** in the main body solves internal consistency: who is where, and whether it drifts across shots. When a shot needs **precise multi-point blocking of characters** (who is where in frame, in what pose, facing which way) and no amount of wording makes it clear, use the diagram method: **draw** the blocking and hand it to the model.

### C.1 Principle

Make the model read this image as **a spatial data system** (lines, colors, positions, directions), **not as a picture to copy**. (When referring to it, **deliberately avoid the words "image" and "reference image"**; call it a "position map / staging diagram".)

### C.2 Three-layer anti-bleed architecture (all three must hold)

If the diagram's drawing style bleeds into the final footage, it is a disaster. Bleed has three entry points, and all must be sealed:

1. **Image layer**: characters are **thin line outlines only, no fill**. Lines read as "a technical drawing"; large flat fills read as "an aesthetic". Keep grid lines extremely faint; they are for the creator, not a signal to the model.
2. **Text layer**: the connector block uses **positive phrasing only**. Models handle negation poorly: "no flat illustration / no vector graphics / no grid" injects the words *flat / vector / grid* into the video prompt and ignites exactly the style you want to ban. So the connector **never describes the diagram's graphic style**; it only declares where the style comes from. Graphic vocabulary is allowed only in **the diagram's generation prompt**, which never enters the video context.
3. **Structural layer**: the diagram is **attached last**, after the location and character references, so the live-action references dominate the style vote.

### C.3 Two-step process (strictly in order)

**Step 1: deliver the diagram's generation prompt.**

- Use the target frame as a **composition-only reference**: take only its framing, camera position, cropping, and each person's position, pose and scale; **take none of its photographic quality**.
- State two guardrails explicitly: **add nothing that is not in the frame**; **do not complete bodies cut off by the frame edge**.
- Also provide naming: name the result `@staging_codename_scene_version`; name the source frame `@loc_codename_locationname_scene_version` (see `ASSET-SYSTEM SKILL.md`).
- Add a one-line **color key**: who each color corresponds to in the source frame.
- **This step delivers only "generation prompt + naming + color key".**

**Step 2: when asked, deliver the connector block** (pasted into the reference section of the video prompt).

```text
@staging_[codename]_[scene]_[version] — position reference only
This reference is used only to read each figure's position, pose and facing within @loc_[codename]_[locationname]_[scene]_[version].
Every visual quality of this shot (style, lighting, color grade, faces, wardrobe, environment, props)
comes entirely and only from @loc_[codename]_[locationname]_[scene]_[version] and the character references. This shot is fully photoreal live-action footage.

Letter key (letters exist only in this text, never on the reference)
@A = the [blue] figure on the map = [character asset tag] → [position: mark, pose, facing]
@B = the [orange] figure on the map = [character asset tag] → [position]
(one line per figure)

Render rule: place the real, photoreal characters (using their own references) into
@loc_[codename]_[locationname]_[scene]_[version] at the positions defined by this reference, and take nothing else from this reference.

Lock: all style, lighting and texture come only from @loc_[...] and the character references;
@staging_[...] defines positions only. Colors on the map only identify who is who within this map;
wardrobe and grade come from the character and location references. Everyone holds their locked mark until the scripted action occurs.
```

**Attachment order: location and character references first, staging diagram last.**

### C.4 Everyday use: with a diagram, coverage becomes a conversation

Once a scene has a staging diagram, getting the next shot does not require rewriting the whole spatial description. Just say **"give the blue one a medium close-up"** or **"now give me the green one's POV"**, and you get **a diagram re-laid-out for the new shot size or camera position**. The same convention extends to:

- **Trajectories**: a colored dashed line shows a thrown object or a character's lateral move (state the start, path, end, and the beat that triggers it).
- **Camera movement**: arrows show dolly / pan direction, and the legend states "arrows indicate the camera path only".

### C.5 Two disciplines for revising a diagram

1. **Name every element by its assigned color, never by object or person name**: "move **blue** to the left edge of the sofa", not "move so-and-so over". Color is the diagram's language; names belong to the video prompt.
2. **When redrawing a revision, always feed the image model "the original source frame", never the previous diagram.** Diagrams are always drawn from the real shot; feed a drawing into the model and it starts copying that drawing's defects instead of the frame's geometry.

### C.6 Rules

- **Letters live in prompt space; colors live in image space.** No letters or text appear on the map (rendered letters bleed into the footage).
- **One color per person, low saturation, hues as far apart as possible**; color indicates identity only, **never wardrobe**; outline only, no fill.
- **Use a front view from the camera's side** (variant below), never a top-down floor plan; video models think in frames, not in architectural drawings.
- **Pose is geometry**, and **cropping is geometry too** (a figure cut off by the frame is drawn cut off).
- **The grid is for the creator, not the model**; keep it extremely faint and never mention it in the connector.
- **Never sacrifice signal for the sake of "hiding it cleanly"**: what you reduce is **style weight** (outlines, low saturation, faint grid), not **signal contrast**.
- **Relationship to the coordinate baseline**: the diagram method solves "how to make the model understand this shot's blocking"; the coordinate baseline solves "blocking does not drift across shots". **Both apply at once**: first build the baseline in the main body and pull data shot by shot, then draw this shot's blocking as a diagram; positions on the map must be **taken from the baseline coordinates**.

**Variant (geometry / camera-lock type)**: when the diagram is **used only to lock composition and camera position** and all style comes from the location reference, you may use a **top-down floor plan** and **letters instead of figures** on the map. This raises the risk of both bleed and letter rendering, so use it only when "truly necessary and the location reference is strong enough".

### C.7 Known failures and fixes

| Failure | Cause | Fix |
|---|---|---|
| Bleed (the diagram's style enters the footage) | Fills on the map / graphic vocabulary in the video prompt (**including in negated form**) / the diagram came before or replaced the live-action references | Fix all three layers at once: keep reducing style weight on the map; delete all graphic words from the video prompt; reorder attachments so the diagram is last; if it still bleeds, write the shot's motion language in plain physical terms; as a last resort, drop the diagram from that shot |
| Color bleeds into wardrobe (blue figure → blue coat) | Fills, and color meaning was not routed away | Outline only, no fill; bind color to identity only; the lock line explicitly routes wardrobe to the character references |
| Model adds things not in the frame (completes cropped bodies, puts a helmet on a headless torso, invents furniture) | No guardrails given | Add the two guardrails "add nothing not in the frame" and "do not complete bodies cut off by the frame"; state cropping per figure; put previously failed elements into a positive lock |
| Wrong prop height (knife drifts from throat to chest) | Position not anchored to anatomy | Anchor with **positive + contrast** phrasing: "against the **throat**, under the chin, not the chest" |
| Blocking ghosts | Multiple diagram versions for one scene, with an old one referenced | Each shot references only the current valid version; reshoots increment `_v2` / `_v3` |

### C.8 QC checklist

**Generated diagram (before tagging)**: thin outlines only, no fill, no shading; no letters or text on the map; cropped bodies stay cropped (no invented heads / helmets / furniture / extra people); prop heights exactly match the source frame; poses (head angle, eyeline, mouth, unusual postures) match the source frame; framing and aspect ratio match the source frame.

**After using the connector**: footage fully photoreal, with no flat / drawn feel; no white background or grid remnants, no drawn-line edges; no diagram colors in wardrobe / armor / grade; no letters or typographic text in frame; every character at their locked position, facing their locked direction, until the scripted action occurs. Any failure → go back to "the layer that fed it" to fix (image layer → keep reducing style weight; text layer → delete graphic words from the video prompt; structural layer → reorder the diagram to last), and increment the version number.

---

## Appendix D: First-Frame Occupancy · Weak-Word Ban · Format Modes and Cut Types

### D.1 First-frame occupancy lock

If the shot must open with "characters already in frame", say so directly:

```text
The first visible frame already contains all required characters, each in the correct position.
No empty establishing frame. No delayed character entrance. The opening is missing no required subject.
Spatial relationships are immediately readable from the first frame.
```

An empty opening is allowed only when the creator explicitly asks for it. When a flash cut or very short establishing shot is requested, it **must still immediately contain the required subject or location information**: no empty flash cuts, no abstract filler, no random scenery inserts.

### D.2 Blocking uses measurable physical language, not weak words

**Replace all weak words**: near · nearby · beside · around there · that area · surroundings.

Use measurable phrasing instead: **within one meter · touching · both feet inside the root circle · hand on the handle · standing directly under the sign · back against the wall · in front of the rear car door · on the edge of the south curb**.

Every important subject must specify: **screen position · world position · distance to a landmark or other characters · body facing · eyeline · direction of movement · foreground / mid-ground / background**.

```text
@CharacterA stands within one meter of the car wreck, one hand resting on the scorched hood.
@CharacterB and @CharacterC stand side by side in the foreground, facing @CharacterA.
B is screen right of the pair, C is screen left. Both bodies face @CharacterA.
Both eyelines are locked on @CharacterA. @CharacterA faces them head-on from the car.
```

**Landmark anchoring**: weak phrasing is "near the tree", "by the taxi", "around that spot"; strong phrasing is "@CharacterA stands within one meter of the car wreck, one hand pressed on the scorched hood".

### D.3 Body facing and eyeline are two separate things; write both

`torso faces X` · `eyes stay locked on X` · `head turns toward X` · `back to camera` · `profile toward frame left` · `looks past camera toward X` · `characters do not look away unless stated`.

For dialogue scenes, add: **the speaking character's lips move only for scripted lines**; other characters **listen quietly** unless they are explicitly speaking; no voice-over unless explicitly specified.

### D.4 Format mode decision: single continuous shot vs. controlled multi-shot

Pick one internally first:

- **The default is "single continuous shot".**
- Use "controlled multi-shot" only when: the creator explicitly asks for cuts / flash cuts / montage / inserts / reverse shots / hard cuts; the action cannot be staged clearly from one camera position; a key detail needs an insert close-up; two simultaneous emotional reactions need different angles; the scene needs "geography + reaction + detail"; or the creator asks for trailer-style, fragmented, memory, dream, chaos, impact or music-video-style editing.

**If you choose multi-shot, every cut must be written out**: shot A duration · camera · subjects visible in the first frame · spatial blocking · action → cut type → shot B the same. **Never let the model invent unspecified cuts, never accept random montage, never cut to a character / object / asset tag not active in this shot.** Every internal cut must maintain spatial continuity, screen direction, eyelines, lighting direction and character positions.

### D.5 Cut type whitelist

Use only named cut types: **hard cut · smash cut · match cut · insert cut · reverse-shot cut · whip-pan cut**.

No fades, cross-fades or transition effects. Unless the creator explicitly asks for them:

```text
No fade to black. No cross-fade. No dissolve. No transition effects. Hard cuts only.
```

### D.6 Write camera and composition as "operator behavior"

Define: lens character · camera height · camera distance · camera angle · which side the camera is on · subject size · screen position · camera movement · focus behavior · depth of field · handheld texture · framing priorities.

Preferred phrasing: `camera locked at X` · `camera moves from X to Y` · `lens at hip height` · `lens at snow level` · `operator stands on the shadow side` · `subject fills the left third of frame` · `landmark holds the left third` · `negative space on frame right` · `favor profile` · `favor three-quarter angle` · `frontal only when emotionally necessary`.

If compositional freedom is allowed, still maintain: subject position · eyelines · landmark proximity · lighting direction · active references · action timing · lens character.

### D.7 Handheld rules

When handheld is requested, **describe it in physical language**: the operator's breathing · small self-stabilizations · weight shifts · organic, imperfect corrections · the weight of a shoulder rig · subtle pulsing · human corrections. Avoid: digital shake · random wobble · gimbal-smooth glide unless requested · floating drone feel unless requested · mechanical dolly feel unless requested.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
