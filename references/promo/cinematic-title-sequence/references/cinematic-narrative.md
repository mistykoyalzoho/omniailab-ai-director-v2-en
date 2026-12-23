---
name: omniailab-promo-cinematic-title-sequence-cinematic-narrative
description: "Cinematic narrative title sequences and single-clip trailers" — direction notes for film and series openings (title sequences): read only when a continuous live-action/photoreal film world, character action and real space carry the main narrative.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Cinematic Narrative Title Sequences and Single-Clip Trailers

Read only when a continuous live-action/photoreal film world, character action and real space carry the main narrative. Youth road movies, period professional dramas, urban ensembles, realism, adventure, drama, or magical realism carried by ordinary people's reactions can use this route. If motion graphics, paper collage or invented spaces matter more than character action, choose the corresponding route instead.

This route has two different outputs: `opening_title` is a cast title sequence in which "the film has already begun"; `single_clip_trailer` is a 15-second trailer whose cause and effect, character choices and unresolved suspense are legible. Never write the two as the same slow-motion template.

## 1. The Fixed Cinematic Foundation

- Characters, period, space and relationships must be believable first; on-screen actions must actually be completed. No heroic cast poses, no lining up to look into the lens.
- Text shares the frame with sky, walls, roads, doors and windows, glass, vehicles and natural negative space; it must not degrade into lower-third subtitles.
- Cinematography, performance, lighting, weather, props and ambient sound tell the story together; film grain, grading and halation are only texture and do not count as primary effects.
- Complexity comes from continuous change in location, action, relationships and real optical layering, not from unsourced particles, glitches, template transitions or commercial-style orbits.

## 2. Build the Structure by OUTPUT_MODE

### `opening_title`

No fixed number of main shots. First ensure complete character actions, readable cast credits and continuous spatial relationships, then decide the cuts. The following is a chain of narrative functions, not six shots:

```text
Establish the space, shared goal or direction of the journey without text → The first character is introduced through a concrete task and their name card appears → The second/third characters form a relationship with the first through action → Complete a shared piece of work or a true departure without text → An established motif of light, door, glass, dust or movement reveals the title
```

Adjacent functions may be completed in a single continuous tracking shot, follow shot, locked-off frame or controlled crane move; cut only when a character completes an action, the foreground forms a natural wipe, a relationship changes, or the story enters a genuinely new space. The final title holds complete and stable for about 1.8–2.4 seconds while the world keeps moving.

Text follows the user-confirmed `TEXT_CONTENT_MODE` strictly: basic mode uses the title, the director card and 2–3 name title/subtitle pairs; add the corresponding whitelist only when the user chose a hook or custom text. Keep the necessary text-free cinematic passages.

### `single_clip_trailer`

No fixed number of main shots. Write the causal chain first, then merge adjacent events into the fewest shots needed for complete performances; use evidence inserts only when a key object, action result or character reaction must be seen clearly:

```text
The subject's normal state → A visible inciting event breaks it → The obstacle/antagonist/cost first appears → The subject takes action → The action triggers a bigger escalation → A choice or unresolved question → Title
```

Open with one complete action that establishes subject, location and goal at once, and let the inciting event actually happen within the same continuous performance or at a natural cut point. Character cards do not create cuts of their own: the camera slows when the character's action reaches a readable composition, lets the name and role settle, then continues the action. Push obstacles, choices and escalation forward preferably through characters changing route, passing objects, starting up, protecting, delivering, hiding or resisting; do not cut away from an unfinished action for the sake of pacing. The biggest event and the character's decision may happen in the same continuous shot, followed by a real action or optical wipe that delivers the final title; the title holds stable for about 1.4–2.0 seconds.

Text still follows `TEXT_CONTENT_MODE` strictly: the basic cast uses character name title/subtitle pairs, the director card and the title to help identify characters; add one line only when the user confirmed a story hook. The images must deliver the trigger, obstacle, action, escalation and suspense on their own, never relying on ad-hoc short lines to explain.

## 3. Four Validated Film Languages

The final Prompt picks the best-matching set as its primary calibration and fully inherits its medium, palette, camera discipline, spatial typography and sound character; replace the case-specific characters, roads, aircraft, ocean, names and props. Do not mix the periods and palettes of different sets in one film.

### N1 Bright Youth Road Movie

```text
Real 35mm film texture, light film grain, natural skin tones, soft sunlight, wide environmental compositions; sky blue, sunshine yellow, brick orange, cream white and a touch of cobalt blue, colors clear but not oversaturated. Favor medium-wide and wide shots, avoid consecutive character close-ups; characters never look into the lens and reveal their relationships by driving, wiping glass, taking photos, running, passing objects and responding to each other. Text enters the real space along eaves, the road's vanishing point, wall baselines or car-window reflections, staying flat, crisp and elegant, with no exaggerated 3D lettering, glitches or fast fly-ins.
```

Validated visual chain:

```text
Sunrise/natural-light extreme wide shot establishes the journey → A vehicle or person crosses the foreground as a real wipe → The new location reveals a character card against eaves, a building edge or open sky → A side tracking shot lets the road/building vanishing lines carry the next text → A blank road sign, car body or pillar passes the lens to complete the spatial transition → A third location uses a wall/ground baseline to establish characters and relationships → A sourced camera flash or exposure leads into a shared event → Lock off inside the car/doorway/window to build foreground, midground and background → A natural reflection or moving sunlight on glass reveals the final title.
```

`opening_title` may keep this cast chain; `single_clip_trailer` must add "why the journey changes, where the characters are going, what blocks them, and what choice they face at the end." It cannot be just a happy travel montage.

### N2 Weighty Period Professional Drama

```text
Large-format film texture, natural skin texture, light grain, soft highlights and real aerial perspective; plateau sand, old metallic silver, gray-green, worn leather brown, early-morning cold blue and natural golden sunlight. Use the feel of 40, 50 and 75mm focal lengths, alternating dolly tracking, steady handheld, low-angle follow shots and restrained crane moves as the action requires; no unmotivated music-video quick cuts, exaggerated speed ramps or commercial hero orbits. Costumes, tools, machinery and vehicles carry authentic period texture, with no modern devices, brands or legible serial numbers.
```

Validated visual chain:

```text
Silhouettes and work actions in a dim, vast space → A door opens and morning light, dust and the full machine are revealed → Track along the structure's surface, using large components in the foreground to wipe onto a character card → Weighty actions such as inspecting, closing a lid, wiping or loading convey the second character → A toolbox, hatch or window frame closes and match-cuts into an interior → Charts/instruments/the sky outside establish evidence of the mission → A low-angle shot tracks close to the wheels or vehicle → Dust, steam or airflow covers the frame, then clears → A true departure in the vast space lands together with the final title.
```

`single_clip_trailer` must add a change of mission, insufficient resources, limits of time/weather/terrain/institution, a character's decision and an unknown outcome; "preparation, then takeoff/departure" on its own is only enough for an Opening Title and does not automatically make a trailer.

### N3 Photoreal Magical Realism

```text
70mm large-format film texture, real people, real city sets, traditional optical compositing and the feel of high-end practical effects; buildings, people, clothing, liquids, shadows and light have real weight and physicality, never looking like a game cutscene or AI fantasy wallpaper. Use limestone white, terracotta orange, desaturated ochre, deep-sea blue, silvery-white medium light and natural golden sunlight; the anomalous medium casts real caustics, shadows, airflow or reflections onto walls, roads, fabric and skin. Use low-angle shots, wide-angle tracking, controlled crane moves, steady passes through the medium and sweeping aerials to reveal scale, powerful but never showy.
```

Stay on this route only while ordinary characters' actions remain the narrative core; if impossible physics, miniatures or abstract space take up most of the runtime, switch to `constructed_world_vfx`.

### N4 Bright Coastal Romance Cast

```text
Real 35mm romance film texture, natural skin tones, soft highlights, light grain and stable aerial perspective; cream white, sea blue, pale yellow and a touch of coral form a clear but not oversaturated bright palette. Use wide environmental shots, wides and medium-wides to establish the seaside town, living spaces and character relationships; reserve close-ups for the results of pages, bouquets, wheels or hand actions. Romance happens through everyday actions such as tidying objects, handing over a book, placing a bouquet, pushing a bike together and walking side by side, not through continuous gazing or posed shots.
```

Validated visual chain:

```text
A coastal vehicle or foreground object crosses the lens to establish the world and form a wipe → The first character completes an action in a bookshop, café, house doorway or other real living space, with the name card settling against wall, sky or architectural negative space → A foreground of fabric, a door frame or passersby cuts to the second character's harbor, street or workplace, the name card forming a spatial relationship with masts, roads or building lines → Under Gate 3 the reference environment maps by default to only one of these scenes; the other scenes deliberately diverge → Wheels, a bouquet, book pages or a shared direction of movement connect the two as they meet → Complete an object handoff and a change in the relationship without text → Resolve on the open coast, sky or sea with the complete title, without requiring the reference image's blocking to be reproduced.
```

Gate 3 still applies when the reference image is already a finished poster with a title. By default inherit only the characters, key costume features and color tone; the original environment takes up only one scene, and the original blocking and layout are not automatically responsible for the ending; only strict original-scene mode uses the same location for the whole film. `single_clip_trailer` builds the change in relationship through one visible meeting, handoff, missed connection or decision; `opening_title` completes the cast chain with each character introduced separately, a shared event and the final title.

## 4. Characters, Action and Scene Density

- When there is no identity material, propose 2–4 original adult characters at the text-plan stage and get user confirmation; lock each one's face, age, hairstyle, main costume color, visible props, role and behavioral temperament. After confirmation, do not add characters or relationships on the fly.
- Characters never change face, hairstyle or clothing across shots; multiple characters build relationships by passing objects, exchanging confirming looks, working together, clashing, protecting each other or advancing toward the same goal.
- Each character has at least one "action, environmental feedback, result": for example, tightening a strap steadies the machine, pushing a door lets light and dust in, handing over an object makes another person change course.
- Default reference-image mode carries character identity, key costume features and color tone through the whole film, but the original environment serves only as one designated scene; at least two other locations diverge through character action, object exchange and meeting actions, without repeated walking, looking back, exchanging glances and stopping against the same background.
- No mandatory shot count. `multi_scene` establishes at least 3 different locations/action conditions shown in the confirmed draft; change scenes only when a new location brings new action conditions, obstacles or results, never fragmenting cuts to hit a number. Use `single_scene_locked_reference` only when the user chose strict original scene at Gate 3, and build at least 3 action/scale/lighting states with growing information in that same location.
- A single protagonist gains variety through different action results, viewpoints and environmental feedback; do not switch rooms just to add scenes, and do not repeat walking, looking back and gazing out the window in one space.
- Period subjects lock architecture, vehicles, machinery, paper, lamps and costumes; magical realism allows only one impossible law, and character reactions may show awe but cannot be just looking up for the whole film.

## 5. Cinematic Effects and Layering

The cinematic narrative route should also be rich, but every effect needs a source. Choose 4–6 primary effects the audience can perceive directly for the whole film, and arrange 8–14 supporting feedbacks around them.

Available primary effects: a large door/shutter opening into a volumetric light reveal, a vehicle or large machine crossing the lens as a wipe, real glass reflections revealing text, dust/steam/water curtain cover-and-match, a camera flash into a memory/new location, a sudden release from an interior frame into a vast space, caustics/shadows of a natural anomaly sweeping across, match-on-action across locations, weather or light color changing abruptly during an event.

Supporting feedback: airborne dust, fabric and hair in the wind, tire dust, ground reflections, secondary window reflections, metallic highlights, focus pulls, real motion blur, foreground brushes, paper/tool vibration, mechanical vibration, liquid clinging, distant crowd reactions, localized optical flares.

For each shot write one main action or main effect, then 2–3 feedbacks physically related to it. Grain, grading, ordinary shadows, depth of field and "cinematic feel" do not count toward the effect total on their own.

## 6. Camera and Editing Discipline

- Use the feel of 35/40/50/75mm focal lengths for consistent cinematography; favor extreme wides, medium-wides and action mediums, using close-ups only when a prop, expression or decision genuinely adds information.
- Each passage has only one main move: lateral dolly, follow/lead, low-angle tracking, tilt reveal, crane, controlled push/pull, locked-off in-car or steady handheld.
- Bring in the subject and an action in progress as early as possible; the inciting event may develop within the same shot. Hold ordinary shots until the action result, character reaction or character card is fully readable before cutting, and avoid consecutive 0.8–1.2-second choppy cuts. A continuous shot that keeps adding action, relationship, foreground/midground/background or lighting information can run noticeably longer than the state shots of packaging routes.
- Both Opening Title and Trailer allow longer complete performances and reading windows; but long takes must have action stages, compositional changes or spatial reveals, and cannot just slowly push in and gaze in the name of "restraint."
- Shot sizes form contrast: `extreme wide for orientation → medium for action → detail for evidence → reverse/relationship shot → new scale`. Never use the same medium blocking in two consecutive shots.
- Light must come from the sun, doors and windows, streetlights, headlights, projections, the sea surface, clouds or real fixtures; no constant teal-and-orange, unsourced neon or film-wide blown-out glow.

## 7. Text Entering the Real Environment

Set up Display A, Display B and Utility according to `typography-and-credits.md`. Cinematic narrative may keep motion restrained, but cannot use the same typeface for the whole film.

- Every character card and director card uses a restrained title/subtitle pairing: the name is the Display B main layer, and the character role, English name, `STARRING` or `DIRECTED BY` is the Utility sublayer; the main and sublayers differ in at least two of size, letterform, weight, width and tracking, never just one typeface large and small.
- Choose one main layout from `small-above-large-below / stepped on a shared edge / side-signature` and use it throughout; in the Prompt, state the in-group visual weight of about 70%–80% for the name and 20%–30% for Utility, the shared alignment axis, the line spacing and one restrained rule/dot mark. Different character cards adjust only left/right position to suit the environment's negative space, without changing the type scheme per card.
- Character cards span about 18%–35% of frame width; selling-point text about 24%–50%; the final title about 32%–60%, and up to 55%–75% for giant spectacle.
- Place text on sky, walls, roads, hangar doors, window views, glass, the sea surface or architectural negative space, never over faces, hands or key actions.
- Use 2–4 of negative space, real perspective lock, foreground occlusion, reflection reveal and focus pull; not all text may simply fade in.
- Utility may set the layout anchor 0.08–0.18 seconds ahead of the name, or be revealed by occlusion together with the name; once the whole group is complete, allow only one subtle tracking expansion, focus pull or natural passage of light and shadow, never adding continuous flying letters, glitch splits or exaggerated 3D type for the sake of "richness."
- Type may foreshorten slightly toward the vanishing direction and return to exact proportions when the camera settles; after people, vehicles, door frames, machinery, dust or light pass in front of the text, it must return to fully readable.
- In `single_clip_trailer`, character cards, selling-point cards and the title use at least two clearly distinct letterform roles and three reveal mechanisms; `opening_title` uses at least two letterform roles and two spatial relationships.
- The final title forms a cinematic image together with the characters/subject and does not cut to a black logo page by default; the trailer title holds about 1.4–2.0 seconds, the opening title about 1.8–2.4 seconds.

## 8. Continuous Transitions

Write every transition as "source, cover/cut point, what the next shot inherits, new information":

- A vehicle, person, propeller, pillar or door frame crosses the foreground, and the cut hides inside the wipe to a new space with consistent direction.
- Closing a door, latching a case, turning a page, raising a hand, turning the head, running or a spinning wheel carries its speed and direction into the next location.
- Similar shapes connect wheel/moon, window frame/screen, cup rim/lens, propeller/clock face, map line/road; align position and size first, then hard cut.
- A camera flash, sunlight, highlight, dust, steam, water drops or fabric covers the frame only when it has a real source, and the next shot recovers from the same brightness, color or direction of movement.
- A stretch of ambient sound may enter the next space 0.2–0.6 seconds early to form a sound bridge; do not add a whoosh to every cut.

No unsourced liquid morphs, repeated white flashes, trailer shake, all-purpose particle wipes, unmotivated speed ramps or commercial hero orbits.

## 9. A Complete 15-Second Score and Sound

Keep the music description like the validated cases, "lock the character, not the arrangement," but require a complete short piece with a clear beginning and ending:

```text
Music direction: An original 15-second film score that locks only the genre character, 2–4 timbre anchors and a complete energy arc, without specifying BPM, time signature, key, chords or note-by-note timing. Bright coming-of-age can use crisp guitar, warm drums, light strings and natural wind; period professional drama can use low strings, woodwinds, restrained brass and mechanical textures; awe-inspiring spectacle can use broad harmonies, low strings and natural medium sounds. Establish a recognizable motif immediately at the open, add a clear build in the middle, form a variation or brief drop-out at the escalation, reach the emotional climax at the title and resolve with a definite final note/full cadence; a short tail is allowed, but not just a long note fading out. The specific melody, rhythm, harmony and orchestration are composed independently by H3.
Diegetic layer: Choose 2–4 kinds of real ambient/action sound, emphasized only at visible contact points, with the BGM always clearly audible.
```

Bind only 2–3 key sync points for the whole film: the inciting event, the biggest escalation and the final title. Not every character card needs a hit, which avoids a template feel.

## 10. Minimum Checks

- Is OUTPUT_MODE correct: is the opening title a cast world, and does the trailer truly have a trigger, obstacle, action, escalation and suspense?
- Are shots determined by complete actions, relationship changes and natural cut points, rather than chopped up to hit a fixed number? Does the text strictly match `TEXT_CONTENT_MODE`?
- Watched without sound, is it clear who is doing what, what changes, what the cost is and what question remains at the end?
- Does every scene change bring new action conditions, obstacles or results; are characters introduced through complete action results, rather than just swapping faces and names?
- Does it inherit the complete visual chain of the chosen N1/N2/N3/N4, rather than only copying the "35mm/large-format/cinematic" labels?
- Is the reference image handled per Gate 3: by default occupying only one scene and diverging into at least two new locations, and in strict original-scene mode still having three action/scale/lighting states, rather than turning a still image into fifteen seconds of slight motion?
- Are there 4–6 sourced primary effects and 8–14 physical supporting feedbacks, with every effect serving the action?
- Are at least two type roles, spatial relationships and reveal mechanisms clear; does the trailer text go beyond just the director and the title?
- Does it avoid finishing all the quick cuts in the first half and then lingering on a long title in the second; does the final title take only a reasonable closing duration?
- Does the music have a motif at the open, a build in the middle, a climax at the end and a definite ending, rather than an ambient bed or a long note with no beginning or end?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
