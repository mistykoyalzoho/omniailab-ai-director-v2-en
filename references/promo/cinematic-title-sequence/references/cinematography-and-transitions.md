---
name: omniailab-promo-cinematic-title-sequence-cinematography-and-transitions
description: "Camera Movement, Trailer Editing and Continuous Transition Prompt Library" — detailed rules for the film and series opening (title sequence) direction; read when generating the final H3 Prompt.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Camera Movement, Trailer Editing and Continuous Transition Prompt Library

Read when generating the final H3 Prompt. This file skips theory and only turns cinematography and editing methods into executable sentences. Every camera move must reveal character action, relationships, spatial scale, a world rule or exact text; every transition must have a source in the outgoing shot, a cut point, an element inherited by the incoming shot and a new landing.

## 1. Write two internal Scores first

The final Prompt does not keep the field names, but every shot must cover these relationships:

```text
CAMERA SCORE
shot_id | start-end | new_information | size_and_lens | camera_origin | path_axis | foreground_pass | subject_action | endpoint | readable_hold

TRANSITION SCORE
from-to | visible_source | coverage_or_cut_point | inherited_shape_direction_color_speed_sound | next_landing | story_gain
```

Hard rules:

- `new_information` cannot just say "more cinematic"; it must be a new action, new relationship, new obstacle, new scale, new location, new material or new text.
- One primary move per shot; the start and end must differ unless a locked-off shot is chosen.
- A transition cannot just say "seamless transition"; state what covers the frame, when the cut happens, what the next shot keeps and which subject it lands on.
- The same transition mechanism may be used at most twice in a row; the third time must switch to a different physical source or change its narrative function.
- Every major shot must fill all of `camera_origin / size_and_lens / path_axis / foreground_pass / subject_action / endpoint / story_gain / transition_source / cut_point / inherited_item / next_landing`. The final Prompt may render them as natural prose, but no field may be omitted.
- "Truck or slow push", "push-in or crane, pick one", "can use", "optional", "suggested", "for example" and "and similar methods" are all undecided plans. If any undecided wording appears, make one single choice first; until then `camera_plan_complete=false` and the prompt must not be generated.
- The whole piece must cover at least three camera functions out of establishing reveal, action follow, evidence approach and scale release; pick 2–3 types from match on action, shape match, foreground wipe and sound bridge and actually write them into the shots, not just list technique names.
- Write the `TRANSITION SCORE` together with the per-shot camera moves in one pass, without adding questions, tool calls or a second review round. At least two cross-shot transitions must fully fill `visible_source / coverage_or_cut_point / inherited_item / next_landing / story_gain`, and `next_landing` must enter a new location, new action condition, new subject or the final title space; staying on the same background while only changing shot size, continuing to walk or continuing to look at each other does not count. Only when all of this holds, set `transition_plan_complete=true`.

## 2. Choose camera moves by narrative purpose

### Locked frame / locked-off shot

Use: let a character's decision, complex layering, the biggest anomaly or the final title carry its own power.

Prompt pattern:

```text
The camera is locked at [specific height/position], using [shot size/lens feel], with no push, pull or orbit; the foreground [door frame/glass/paper edge], midground [character action] and background [world/architecture] each move on their own. At [time] the character completes [decision/action], and the title holds fully stable in [negative space] for [duration], with only natural environmental motion remaining.
```

Limit: in a trailer, locked segments usually run 0.7–1.8 seconds; outside the final title, do not substitute "film breathing" for content.

### Push-in

Use: emphasize a character realizing a change, approaching a key object, or entering a text/photo/model portal.

```text
From [extreme wide/medium-wide start], push along [road/tabletop/eyeline/architectural axis] toward [subject], first passing [foreground layer] to create parallax, then bring [action/anomalous evidence] into clear focus; on reaching [medium endpoint], settle immediately for [0.6–1.2 seconds] so [character reaction/exact text] is fully readable.
```

Do not default to "slow push-in" in trailers; trigger, chase and AE segments can be fast yet stable, and only the cast-card segment of an opening may be more leisurely.

### Pull-out

Use: reveal an ensemble, a city, a megastructure, a miniature world or an unnoticed cost, starting from a character or object.

```text
From [character/object medium close-up], dolly back steadily along the same axis, revealing in turn [foreground frame—midground relationship—background world]; each added layer brings new [character/obstacle/scale evidence], finally stopping on [extreme wide] so the title lands in the newly revealed negative space.
```

Limit: the character cannot simply get smaller; reveal at least two layers of previously unseen information.

### Lateral tracking / truck / side tracking

Use: compare characters, establish space along architecture, roads or models, and use pillars and foreground occlusion to segment naturally.

```text
The camera trucks sideways alongside [character/vehicle/building] at matched speed; foreground [pillars/window frames/trees/mechanical parts] sweep past in turn, the midground character keeps performing [action], and background vanishing lines support [exact text]; on the [Nth] occlusion that fills the frame, cut to a new location with the same direction.
```

### Follow / leading tracking

Use: bring the audience into the action and make visible "why the character is moving."

```text
The camera follows or leads [character/vehicle] from [low angle/shoulder height/behind], holding [medium/wide] and the direction of travel; the subject performs [search/hand-off/start-up/chase/protect] while moving, and background parallax proves the speed. On reaching [door/corner/target object], the result of the action triggers the next shot.
```

Limit: walking alone is not action; state the goal, the action and the result.

### Tilt reveal

Use: from a character or ground-level evidence, reveal a building, aircraft, giant anomaly, vertical water flow or model tower.

```text
Start on [ground change/character's hands/upward-glance reaction] and tilt up along [building edge/water flow/light shaft/model tower], keeping [caustics/shadows/structure/particle path] continuously visible on the way; stop when the full spectacle and the negative space both read, with a foreground character still kept as a scale anchor.
```

A downward tilt is used in reverse, pressing down from a celestial body/title/map to the character's action; never sweep up and down without reason.

### Boom / crane

Use: clear an obstruction, rise from an individual to an ensemble, enter a model from a tabletop, or reveal a city anomaly from the street.

```text
The camera rises smoothly from [low start] with [character/medium/building edge] to [high endpoint], revealing [second space/ensemble/scale] only after clearing [a real obstruction]; it decelerates at the end of the move so [new relationship/selling-point text] holds steady.
```

### Controlled arc

Use: reveal character relationships, the depth of dimensional type, or new information behind an object.

```text
Arc only about [15–35 degrees] around [character/object/dimensional type], from straight profile to three-quarter, with [a second character/projection/rear entrance] appearing on the way; stop once the new information is visible, never completing a heroic full 360 orbit.
```

### Pass-through

Use: enter a new space behind glass, a door, a paper slit, a letter counter, a model, a photo, a liquid surface or a mechanical iris.

```text
The camera pushes along the axis of [visible entrance], the entrance edge gradually filling the foreground; on the exact frame where the edge fully occludes/refracts the image, cut into the next space, with the next shot inheriting the same direction and speed, landing first on [specific subject] before moving on.
```

Limit: one pass-through crosses only one entrance layer; endless flights through multiple worlds to show off technique are forbidden.

### Stabilized handheld

Use: get close to professional action, conflict scenes and a character's split-second decision while keeping cinematic realism.

```text
The camera follows [specific action] in restrained handheld at the character's shoulder height, with only breathing-level micro-shake and no trailer shake; focus racks between [character—prop—result] as events happen, and the cut lands on an action acceleration or a foreground wipe.
```

### Restricted special moves

- `whip pan`: use once, only when both shots have fast motion in the same direction; the pan blur covers roughly 3–8 frames, and the next shot holds the same speed before settling quickly.
- `dolly zoom`: use once, only when world scale or perception suddenly changes; the character's size stays roughly constant while background perspective shifts noticeably; not a routine flourish.
- `roll`: use only when a physical rule clearly involves rotation, weightlessness or crossing an interface; usually no more than about 90–180 degrees, with orientation clearly restored.
- `drone descent`: descend from a city/building extreme wide to a specific character or entrance, finding the subject within 1–1.5 seconds; no empty travelogue aerials.

## 3. Shot size, focal length and eye trace

- `24–35mm`: space, ensembles, cities, megastructures and foreground/midground/background; when a character sits near the frame edge, avoid exaggerated facial distortion.
- `40–50mm`: the most stable for character action, professional spaces and in-environment cast shots.
- `65–85mm`: compressed layers, observing through windows, details/reactions and model depth of field; avoid several face-only close-ups in a row.
- Miniature worlds use "35/50/70mm macro feel + shallow depth of field + a real focal plane," not uniform sharpness across the frame.

A trailer must form at least once: `extreme wide for orientation → medium for action → detail for evidence → reverse/relationship shot → larger scale or different location`. Adjacent shots must change at least two of shot size, camera height, direction or lens feel.

Maintain eye trace: if the audience's attention in the outgoing shot rests at left/center/right, place the important character, object or text of the next shot in a similar area; a deliberate jump to the opposite side must serve conflict or surprise. This keeps fast cutting readable.

Maintain screen direction: if a character/vehicle moves right, the next shot after a match on action continues right; to reverse direction, first establish it with a frontal, static or clearly turning shot.

## 4. Continuous transition library

### Graphic match

Match at least two of shape, compositional position, color or negative space, ideally also matching the direction of motion.

```text
In the outgoing shot, a [circle/rectangle/diagonal/void] sits at [position] and fills [proportion] of the frame; at the moment its outline is most complete, hard cut to a [celestial body/wheel/record/lens/window/letter counter] at the same position and size; the new object inherits the rotation/movement direction, then reveals the new space.
```

Executable pairs: wheel → celestial body, cup rim → lens, window frame → magazine spread, sun → projector beam spot, road line → relationship line/particle orbit, eye → black hole, the counter of the title's letter O → circular portal.

### Match on action

```text
The character in the outgoing shot begins to [raise a hand/close a door/turn a page/land a running stride/turn the head/hand over an object/pull a lever]; cut on the middle frame where the action is fastest or an object occludes the subject; the next shot completes the action with the same screen direction and similar speed, and the result lands in a new location/time.
```

The action must be completed in the next shot; do not let H3 generate the start of the action twice.

### Foreground wipe / invisible cut

```text
A [vehicle/pillar/character's back/door frame/giant object/page] approaches the lens from [direction] and covers 80%–100% of the frame; cut into the next shot when the texture is fullest and the motion clearest; in the next shot a foreground element of the same color/direction moves away, revealing [new subject].
```

Avoid using pure black wipes for every transition; vary the material and direction, and make them serve the scene.

### Eyeline match / eyeline reveal

```text
First show the character at [position] looking off-screen toward [direction], with the gaze or head movement complete; hard cut to the [anomaly/target/character/text] in that direction, keeping height and left-right relationships consistent; the next shot immediately delivers the new information being looked at.
```

Do not show three characters in a row looking up before cutting to the same spectacle; the second time must add action or cost.

### Cause-and-effect cut

```text
In the outgoing shot, a [button/door/light beam/water drop/line/mechanism] completes a visible trigger; cut to its direct result in a different location [lights go out/road changes/medium rises/photo cracks/character stops]; sound may lead or lag to connect them, but the result cannot just be the same flash of light.
```

### Light-color bridge

```text
In the outgoing shot, a motivated [sunlight/camera flash/projection/headlights/film exposure] covers the frame from [direction]; cut to the next shot on a frame of near-identical brightness and spot color; the next shot recovers from the same light color and reveals the new location within 0.2–0.5 seconds.
```

White flashes usually appear no more than once in the whole piece; use shadows, spot color or material occlusion for the rest.

### Medium match

```text
In the outgoing shot, a [water drop/glass reflection/dust/steam/smoke/paper fiber/particles] from a real source covers the lens; at the point of clearest texture, cut to a [sea surface/glass/cloud/paper surface/stardust] of similar nature in a different location, keep the flow direction, then land quickly on a specific subject.
```

Liquid is not particles and smoke is not light; the next shot inherits the same physical property.

### Plane/portal connection

```text
The camera approaches [glass/screen/photo/book page/wall/title letter counter] until its edges become full-frame; on the exact frame of crossing the plane, cut to the world inside/behind it; the next shot first keeps the same grid or vanishing point, then opens into the new space.
```

### Contrast cut

Used to intensify story escalation: quiet → motion, warm → cold, close-up → extreme wide, crowded → empty, normal → anomalous. Keep at least one continuous element among sound, compositional position or direction of motion, so it does not feel like a random clip change.

### Cutaway bridge

```text
Between two phases of the main action, insert 0.25–0.65 seconds of [hands/tool/tire/letter/eyes/gauge/paper edge/environmental reaction]; the insert provides one new piece of evidence; on returning to the main action, go straight into the result phase without repeating the previous action.
```

At most 3 short inserts in a row per major sequence; inserts do not carry long text.

## 5. Sound bridges and music cut points

Sound connects spaces and drives trailer rhythm; do not put a whoosh on every transition.

### Next space's sound enters early (J-cut)

```text
About 0.2–0.6 seconds before the outgoing picture ends, let the next location's [train/waves/machinery/crowd/projection/wind] enter quietly; after the visual cut the sound becomes clear, carrying the audience naturally into the new space.
```

### Previous space's sound exits late (L-cut)

```text
The picture has already cut to [new location/character], while the outgoing shot's [engine/bell/a single breath/paper rustle] continues for about 0.2–0.5 seconds before ending, used to connect cause and effect or leave an emotion, without covering the new key action sound.
```

### Music accents

Pre-plan only 2–3 important sync points for the whole piece: the trigger event, the biggest escalation/typographic reconfiguration, and the final title. The original score organizes the other cuts naturally. Sound bridges cannot replace a complete short cue; the BGM must travel from an opening motif through a mid-section build to a clear ending.

## 6. Pacing by OUTPUT_MODE

### `opening_title`

- Cinematic narrative does not fix a shot count; cuts are decided by complete actions, character relationships, cast-card reading and natural occlusion. Live-action AE, constructed-world VFX and editorial collage keep following the state density of their own style References.
- The opening may spend 1.4–2.0 seconds establishing the film's world; character/cast cards usually run 1.2–2.2 seconds.
- 1–2 text-free cinematic breathing passages are allowed, but each still has action, material or spatial change.
- The final title holds fully stable for about 1.8–2.4 seconds; the transition just before it must deliver the title space naturally.
- Do not force fast cutting on every route: cinematic narrative allows complete actions, AE/collage can be denser, and constructed-world VFX allows longer reading time for the biggest spectacle.

### `single_clip_trailer`

- The subject and its current state appear within about 1.2–1.6 seconds of the open, and the trigger event happens within about 2.5–3 seconds.
- Cinematic narrative does not fix a shot count; merge the normal state, trigger, reaction, action and obstacle into continuous performance. Live-action AE uses 8–11 states, constructed-world VFX 7–9 states, editorial collage 8–12 states.
- Cinematic narrative holds until an action phase completes, a relationship changes or text finishes reading, with no uniform duration. On the other three routes, ordinary states run about 0.8–2.0 seconds, short inserts about 0.25–0.65 seconds, and the biggest spectacle/character decision can approach 2.2–2.6 seconds.
- Confirmed text cards are distributed across the character, action and title segments according to `TEXT_CONTENT_MODE`; do not cram all text at the end, and do not add improvised short lines to fill gaps.
- The last 5 seconds must still contain at least two pieces of new information: one character action/rule escalation/layout reconfiguration, and one choice/suspense beat/biggest spectacle, before entering the title.
- The final title runs about 1.4–2.0 seconds. Forbidden: entering the last shot at 7–8 seconds and holding to 15 seconds, or ending all fast cutting before 10 seconds and leaving only a long title.

### Trailer energy arc

```text
0–20% Hook: subject + trigger, no wandering.
20–45% Identify: character/mission/world rules, with text cards aiding recognition.
45–70% Escalate: obstacles, locations and effects escalate together, adding short evidence shots.
70–88% Turn: cost, choice or biggest spectacle; sound may briefly drop out for contrast.
88–100% Land: the final physical/graphic transition delivers the title and the music's ending.
```

These are information functions, not mechanical percentage cut points; they must not override the valid shot seeds of the selected reference case.

## 7. Cinematography and transition budget for the four routes

- `cinematic_narrative`: mainly real occlusion, match on action, eyeline/cause-and-effect cuts, light-color matches and 1 sound bridge; zero unmotivated VFX transitions.
- `live_action_graphics`: alternate live-action camera movement with graphic motion; at least two real plane/perspective inheritances, one character/building occlusion, one glass/optical portal and one title-stroke/window merge; no more than three pure graphic wipes.
- `constructed_world_vfx`: all transitions obey the same physical rule; at least one scale reveal, one medium/model/channel pass-through and two shape/cause-and-effect matches; no all-purpose particle wipes and no continuous virtual flythroughs.
- `editorial_collage`: choose 5–8 from page turns/folds, photo expansion, torn paper, trajectory lines, projection/scanning and title/geometric occlusion; each action has paper edges, contact shadows and a landing in the next layout.

## 8. Text readability and camera coordination

- While text is building, splitting or reconfiguring, the camera slows or locks; while the camera moves fast, complete text stays fixed to an environment/depth layer.
- Character/selling-point cards usually hold about 0.65–1.35 seconds once complete; the final title holds about 1.4–2.4 seconds depending on the mode.
- Character or foreground occlusion of text usually stays under about 35%, and the text is fully restored afterward; do not keep covering type in the name of "layering."
- Exact text in fast-cut states cannot leave only after typing out letter by letter; build it as a group, reveal it as a group, or bring in its complete carrier.
- One shot has only one primary reading focus; Chinese-English bilingual text is one information group, not two competing cards.

## 9. Per-shot natural-language template for the final Prompt

```text
[Shot N | start–end | new information in this shot]
Shot size and camera: use [shot size/lens feel/stabilization], moving from [specific start] along [motion axis] to [specific end]; passing [foreground] creates parallax/occlusion that reveals [new action/relationship/scale/text]; at [time], decelerate or settle.
Character/subject and environment: [the character's continuous action and its result]; foreground [what], midground [what], background [what]; how this shot advances the story/cast/rules.
Visual effects: [motivated primary effect → path → contact → visible result → recovery]; [2–3 supporting reactions].
Text and layout: [exact text, font role, spatial relationship, build, moment of completion, hold, one response]; if there is no text, state explicitly "no text in this shot."
Transition: [source] covers the frame/completes the action at [cut point]; the next shot inherits [shape/direction/color/speed/sound] and lands on [new subject].
Sound: [stage of the music]; [one necessary sync point or sound bridge]; ambient sound does not bury the BGM.
```

After writing all shots, do one deterministic convergence pass: delete every alternative conjunction, reduce each shot to one start, one primary move, one motion axis, one character action result and one endpoint; reduce each transition to one visible source, one cut point, one inherited element and one landing in the next shot. When all camera fields are filled, set `camera_plan_complete=true`; when 2–3 transition types have actually entered the shots and at least two cross-shot transitions land on new information, also set `transition_plan_complete=true`. Both are completed in the same convergence pass.

## 10. Failure boundaries

- Three consecutive shots using only slow push-ins, or three consecutive shots of characters only walking/turning back/staring.
- "Cinematic camera movement" with no start or end; "seamless transitions" with no cut point or landing.
- Leaving multiple camera moves, locations, actions or texts for H3 to decide via "or/can/for example/optional."
- Empty travelogue aerials, commercial-style 360-degree orbits, unmotivated trailer shake, random zooms and endless pass-throughs.
- Every transition being a white flash, particles, liquid or a light sweep.
- Using up all events and effects in the first half, leaving static big type or the same character in slow motion for the second half.
- Fast cuts that only change crop/shot size while location, character action and story information stay the same.
- Piling on sound bridges, whooshes and booms while the music has no melodic/rhythmic motif and no ending.

## 11. Translation of practical sources

- [StudioBinder Camera Movements](https://www.studiobinder.com/camera-movements/): static, push-in, tracking, trucking, tilt, boom, arc, whip pan and others are translated by "narrative purpose" into this file's start—path—end sentence patterns.
- [Adobe 3D Camera Tracker](https://helpx.adobe.com/after-effects/desktop/work-with-3d-composition/3d-camera-tracker-effect/tracking-3d-camera-movement.html): spatial text and graphics inherit the real camera, best-fit plane, perspective and depth, rather than just saying "advanced AE."
- [Art of the Title](https://www.artofthetitle.com/): extract only the method by which titles build a visual system together with cinematography, editing, material and space; do not copy existing works' titles, characters, proprietary graphics or complete shots.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
