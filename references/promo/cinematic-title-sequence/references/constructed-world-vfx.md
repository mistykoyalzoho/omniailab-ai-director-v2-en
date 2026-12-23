---
name: omniailab-promo-cinematic-title-sequence-constructed-world-vfx
description: "Constructed-World VFX Title Sequences and Single-Clip Trailers" — Film and series opening titles (title sequences) direction notes: read only when an impossible world, a colossal anomaly, a practical miniature, a space/abstract stage, particle physics or spatial deformation is itself the main visual event.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Constructed-World VFX Title Sequences and Single-Clip Trailers

Read only when an impossible world, a colossal anomaly, a practical miniature, a space/abstract stage, particle physics or spatial deformation is itself the main visual event. Sci-fi epics, magical-realist spectacle, miniature fantasy worlds, cosmic archive spaces and constructed stages use this route. If a character's continuous action matters more than the laws of the world, switch to cinematic narrative; if pages, photographs and print layouts occupy the main frame throughout, switch to editorial collage.

"Photoreal VFX" means believable materials, scale, light, contact and motion; it does not mean removing sci-fi, particles, megastructures or supernatural phenomena. The spectacle must be bold, and the physical feedback must be specific.

## 1. Pick exactly one of three chassis

### V1 Photoreal Impossible World | Photoreal Colossal Anomaly

A single impossible law appears in a real city/natural environment with real people and natural light, such as an inverted medium, anti-gravity water flow, a colossal celestial body, folded space or matter running in reverse. Buildings, skin, fabric, liquids, shadows and media keep real weight; the anomaly may be grand but does not default to disaster, war or a monster attack.

### V2 Miniature Crafted World | Practical Miniature World

Every space looks like an exquisite handmade model shot through a real 35/50/70mm macro cinema lens: paper, wood, stone, metal, glue edges, dust, contact shadows, out-of-focus areas and material wear are visible. The models are assembled out of maps, book pages, tabletops or a mechanical stage; this is not animated game CG, and it does not replicate any existing fantasy IP.

### V3 Abstract Spatial Archive | Retro Hard Sci-Fi / Abstract Space

In deep-space black or on a constructed stage, a cinematic 3D space is built from real mechanical objects, astronomical photographs, engineering lines, a small amount of archival material, human silhouettes, particle orbits and geometric passages. Objects have contact shadows, depth and scale; this is not flat assets piled on a desk, not a fake-UI data wall, not holographic people lining up to speak.

Route boundary: in V3, if the camera enters a photograph, an orbit, a black hole or a geometric passage and creates real depth, stay on this route; if it remains pages, magazine spreads and photo layouts being flipped, switch to `editorial_collage`.

## 2. One physical law and one dramatic law

Write these out internally first; do not paste the fields verbatim into the final prompt:

```text
PHYSICAL LAW: where the phenomenon comes from → along what path it acts → which objects/media it changes → what stays normal → where it ultimately converges / is reclaimed / comes to rest.
DRAMATIC LAW: who is affected first → what he/she is trying to accomplish → what obstacle or cost the law creates → what action they take → the law's second escalation → the choice that must ultimately be made.
```

An Opening Title may play down the dramatic law, but still needs character/object/space causality. A Trailer must carry both laws; it cannot be just ordinary people looking up, particles gathering and a final big title.

Forbidden: a new law in every shot, particles appearing randomly out of the air, boundless fluid spilling everywhere, magic explosions, random object morphing and "everything floating". When the same law appears a second time, it must expand the affected objects, scale or cost, not repeat with a different color.

### SINGLE_FRAME_SPECTACLE_GATE

In V1, at least three freeze-frames roughly 2 seconds apart must make "what is impossible" readable without dialogue; the anomaly must change at least three classes of objects, e.g. buildings/ground, liquid/light, fabric/dust/crowd reactions. Every full reveal simultaneously contains a foreground character/building, a midground action of the law and a background colossal scale anchor.

Anomalies that occur only in a mirror, a memory, an action a few seconds ahead or a psychological suggestion lean toward narrative suspense and should go to cinematic narrative instead.

## 3. Validated visual language

### V1 Photoreal Colossal Anomaly

```text
70mm large-format cinematic texture, real people and real city sets, with the feel of traditional optical compositing and high-end practical VFX. The image must not look like a game cutscene or AI fantasy wallpaper; buildings, people, clothing, liquids, shadows and light carry real weight. The anomalous world uses deep-sea blue, silver-white medium light and natural golden sunlight, not neon tech light; the medium produces real caustics, refraction, shadows, reflections, airflow and tactile feedback on the city, people and object surfaces. The spectacle is grand with clear scale, and ordinary people respond through observable actions, not just standing and staring.
```

Validated master chain:

```text
Normal city/natural environment and everyday action established → a colossal shadow, caustics, reflection or airflow first sweeps across three classes of surface: road, wall, skin/fabric → the camera tilts up/tracks along a character's eyeline or an environmental axis, first full reveal of the colossal medium/celestial body/creature in proportion to the city → hollow/solid giant type spans the anomaly, with buildings and the colossus passing in front of and behind the letters → the law acts on a second medium/location, continuous liquid, floating objects, fabric and human touch give joint feedback → a character takes action and exposes the cost → the camera passes/cranes steadily along the law's path into maximum depth → through the medium surface, a building cavity or the colossus's occlusion, the final title, the character's decision and the spectacle all land together.
```

### V2 Handcrafted Miniature Fantasy

```text
Miniature model photography × fantasy-film Opening Title × real cinematic macro photography; every scene looks like an exquisite handmade world shot by a real camera, not animation, not a CG game. Use deep antique bronze, old-parchment beige, grey stone, deep green glass and warm gold light; night sky, moonlight and fog are blue-grey cool light, while candles, sconces and firelight are warm, forming a natural warm/cool separation. Models show signs of use — worn stone walls, wood grain, dust, old books, brass fittings and glue edges — but are not dilapidated or horrific. Particles rise only from maps, book pages or material textures, assemble roads, buildings, tracks, figure models and symbols, and then return to visible material.
```

Validated master chain:

```text
Top-down view of a real tabletop/map/book page → paper grain, ink lines, wood shavings or metal powder rise from visible material → 60–160 distinguishable particles gather along the grain into roads, books, buildings, tracks and figure models → the camera descends into the model, shallow focus racks from foreground parts to background buildings → a page turn, a quill stroke, a model turntable, a cutting light beam or sourced smoke completes a hard transition → cool night sky and warm candle/mechanical light establish a second location → the protagonist model moves along a clear path, a patch of local darkness/energy changes the mission and is reclaimed → a larger scale/cost appears inside the model, forest, bridge or building → all materials recombine into a complete model poster, and an ultra-condensed heavy face or classical serif develops out of the model's shadow and locks.
```

Every shot shows at least three of: model edges, contact shadows, dust, shallow depth of field, glue/wear, real lighting. Forbidden: full holographic live-action people, slick game characters and materialless digital castles.

### V3 Retro Hard Sci-Fi Space

```text
1970s space-agency minimalist archival posters, photoreal hard sci-fi title sequences, retro engineering blueprint printing, modern minimalist negative-space motion graphics, cosmic particle streams and low-noise film-scan texture. Built on large areas of pure black deep-space negative space, with ice-blue cool accents and a thin, light beige yellowed kraft-paper texture; astronomical observation photos, engineering drawings, hand-drawn gravitational orbits, a small amount of mission archive material, astronaut silhouettes and real mechanical objects appear in layers. The mood is grand, hardcore, vast, still and restrained, keeping a touch of the human warmth of space documentary; no space music video, disco, horror, fake control panels or frame-filling data walls.
```

Validated master chain:

```text
Pure black deep space with around 60% negative space → a real mechanical object/record/observation device enters, rotating or opening to form a circular/geometric portal → a few engineering drawings, astronomical photos and kraft archives slide in, casting real inter-layer shadows → ice-blue particles pull photos and star charts only along existing orbits → the paper folds along its centerline, photo edges particlize, or the camera pushes into an astronomical photo to enter deeper space → a geometric passage, archive pod, gravity grid or multidimensional structure opens, with a human silhouette as scale anchor taking action → a straight line of particles, an instrument iris or a real title stroke cuts through the space → the celestial body, passage, figure, archives and wide engineering type lock together in vast depth.
```

V3 figures are mainly real silhouettes, spacesuit details, helmet reflections or a single complete live-action person; forbidden: batches of transparent holographic people standing in a row; avoid game CG and launch-event big-screen feel.

## 4. Arrange the 15 seconds by OUTPUT_MODE

### `opening_title`

Use 5–8 main states and 0–3 short inserts; text strictly follows the user-confirmed `TEXT_CONTENT_MODE`.

```text
Material/normal world established → omen of the law → first full reveal with first character/theme card → second space and second card → text-free maximum traversal/assembly → law reclaimed or world reassembled → final title poster
```

Cast/credits may drive the structure, but each group of text must still be paired with a new scale, material and visible action.

### `single_clip_trailer`

Use 7–9 main shots and 1–3 short inserts; text strictly follows the user-confirmed `TEXT_CONTENT_MODE`:

1. `0.0–1.3s | Normal rules`: a specific character/object is completing a task; do not shoot only an empty world.
2. `1.3–2.7s | Omen of the anomaly`: the law first affects three classes of surfaces/objects; the premise line enters.
3. `2.7–4.4s | First reveal`: the full spectacle shares the frame with the lead's card, establishing scale.
4. `4.4–6.0s | Obstacle/ally`: the character's action is blocked; a second character or role card enters.
5. `6.0–7.8s | Law's second action`: change location/medium/model area; the impact expands and a cost appears.
6. `7.8–9.5s | Action`: the protagonist enters, activates, follows, repairs, seals, releases or protects something; not more watching.
7. `9.5–11.5s | Maximum traversal`: enter the medium's interior, the model's depths or multidimensional space; use 1–3 short evidence inserts to raise the pace.
8. `11.5–13.2s | Choice/suspense`: the spectacle produces a consequence that forces a choice; the title mechanism starts to converge but action continues.
9. `13.2–15.0s | Final title`: the title holds steady for about 1.4–1.8 seconds while characters, law and world keep moving naturally.

Basic cast uses the title, a director card and 2–3 character name + role main/subtitle cards; only `basic_cast_plus_hook` adds one confirmed hook that corresponds directly to the anomalous law. Do not pad with fake coordinates, fake mission numbers or improvised epic taglines.

## 5. Scenes, scale and material evidence

- At least 5 instantly distinct scale/medium zones: normal world, first reveal, second action location, character action zone, medium/model/passage interior and final poster space can be combined per project.
- Adjacent zones change at least three of: scale, light color, medium, camera height, foreground anchor, character action.
- V1 keeps a foreground character/building, a midground action of the law and a background scale anchor simultaneously; shadows, caustics, airflow, reflections, dust or contact prove the impact.
- V2 proves scale with model edges, tabletop/pages, shallow depth of field, contact shadows and real lighting; not every layer can be equally sharp.
- V3 keeps one real-sized object or person as scale anchor; negative space is usually no less than 35%, but key trailer states may briefly raise information density for conflict.
- Use only one primary material set and one VFX medium, e.g. stone + water light, parchment + gold particles, deep space + ice-blue orbits; do not mix in unrelated neon HUD, candy colors or dreamy filters.

## 6. Hero effects and world feedback

The whole piece uses 4–6 main effects the audience clearly perceives and 8–14 supporting feedbacks; all must obey the same physical law.

Available main effects:

- A colossal shadow/caustics arrive first, followed by the reveal of an impossible medium or celestial body.
- Continuous liquid or matter converges against gravity while people and buildings keep normal rules.
- Real material particles assemble model roads/buildings/characters along the grain, then partially disintegrate and are reclaimed.
- The camera passes through a water surface, a letter counter on a page, a building cavity, a photo's event horizon, an iris or a black-hole entrance into a new scale.
- A colossal creature/celestial body/mechanical structure moves with real mass, producing occlusion, shadow, airflow and environmental response.
- A model stage/archive pod/multidimensional passage opens mechanically, revealing an interior larger than its exterior.
- Hollow/solid giant type forms foreground/background with the world, and the phenomenon passes through the letter counters.
- Local darkness, energy, light beams or particle paths trigger a character's action and are reclaimed after the result.

Supporting feedback: medium caustics, refraction edges, airborne dust motes, fabric/paper under force, contact shadows, tabletop vibration, metallic highlights, focus racks, stardust trails, sweeping lights, mechanical linkages, distant crowd/model reactions, reflection changes, real motion blur.

Grain, grading, ordinary shadows and "epic feel" do not count as main effects. Each main shot specifies one main effect and 2–3 supporting feedbacks in contact with it.

## 7. Camera and transitions

- V1: low-angle up-shots, wide-angle tracking, following characters/media, controlled crane moves and grand aerials; movement must reveal a new scale or a character action.
- V2: 35/50/70mm macro feel, top-down descents, ground-level follows, passing through bookshelves/models, focus racks from foreground parts to distant buildings.
- V3: tracking along particle orbits, passing through circular machinery/photos/black holes/archive pods, entering 3D passages from 2D engineering planes; no continuous spinning or endless virtual flying.
- Ordinary trailer states run about 0.8–2.0 seconds, short inserts 0.25–0.65 seconds; Opening Titles may relax slightly for reading, but no continuous slow push-ins.
- Transitions prefer the world's laws: water-drop wipes, page turns, a closing mechanical iris, colossus occlusion, passing through a photo's horizon, straight particle cuts, expanding title strokes and shape matches.
- Each transition specifies the source, the wipe/cut point, the direction/shape/color/speed/sound the next shot inherits, and the new landing point; forbidden: all-purpose particle screen wipes.

## 8. Giant type and character cards

Use Display A, Display B and Utility per `typography-and-credits.md`; giant type is not the only template.

- Hero type may occupy 45%–80%, character/identity cards about 18%–45%, and the final title about 50%–80% depending on composition.
- V1 may contrast high-contrast hollow/solid serifs with narrower character cards; V2 may use an ultra-condensed heavy Hero, classical serif character cards and a restrained small inscription layer; V3 may use a wide engineering Hero, heavy serif/wireframe selling points and monospace Utility.
- Trailers use at least three type processes: development by spatial occlusion/model shadow, sourced particles building along exact outlines, and title strokes/counters entering a new space or swapping hollow/solid material.
- Type is first fully legible; only then may colossi, buildings, water flows, models or celestial bodies briefly pass in front or behind; it must not be largely covered the moment it appears.
- Characters do not touch, look at or manipulate the cast text; the title is not a magic prop. Letters do not scatter randomly, spin one by one or morph.
- Outside the whitelist, do not generate fake incantations, coordinates, mission numbers, archive body text, brands or UI.

## 9. VFX causality sentence pattern

```text
Visible source → countable/distinguishable material, liquid, light or mechanism → single path → contacts the world/character/exact text → one visible result → reclaimed/absorbed/settled.
```

- Give particles an approximate scale such as 60–160, and specify completion of assembly and the stable state; do not make them so dense they read as noise.
- For liquid, specify continuous flow direction, gravity rules, refraction, weight and landing point; liquid is not a "particle stream".
- Smoke, darkness or energy covers only local areas, and at the end the subject, world and text are clear again.
- Colossal creatures/celestial bodies move with mass, proven by occlusion, shadow and airflow; no attacking, teleporting or duplicating.

## 10. Full 15-second music and sound

Keep the timbres validated by the cases; require only a complete short cue, without locking the arrangement:

```text
Music direction: an original 15-second film score; pick only one character and 2–4 timbral anchors, with no prescribed BPM, time signature, key, chords or second-by-second notes. V1 uses low strings, restrained brass, broad harmony and natural medium sounds; V2 uses cello, woodwinds, bells and paper/wood/micro-mechanical textures; V3 uses deep pipe organ, sparse piano, cold strings, a touch of analog synth and stylus/mechanical textures. Establish a recognizable motif immediately at the open; in the middle, build rhythmic momentum with the law's first and second actions; at the maximum traversal, prepare the climax through added layers or a brief drop-out; the final title delivers one clear climax and resolves with a definite final note/full cadence. Specific melody, rhythm, harmony and orchestration are original to H3.
Diegetic layer: choose 2–4 categories from water pressure, wind, stone resonance, page turns, model mechanics, projector/record, or deep-space low noise; foreground them only when the visible action happens, never covering the BGM.
```

Bind only 2–3 sync points: the trigger, the maximum traversal and the title; no continuous trailer booms, and do not leave only a "clean decay" without a closing phrase.

## 11. Minimum checks

- Is exactly one chassis and one physical law chosen; does the trailer also have a clear dramatic law?
- Does the photoreal anomaly pass the three-freeze-frame spectacle gate and affect at least three classes of objects?
- Is the chosen V1/V2/V3 master chain fully inherited, rather than just writing "epic, particles, cinematic"?
- Does the trailer have 7–9 shots, character action, cost and an unresolved choice; does the title sequence have 5–8 states; does the text strictly match `TEXT_CONTENT_MODE`?
- Are there at least 5 scale/medium zones, 4–6 Hero effects and 8–14 supporting feedbacks?
- Do the photoreal requirements strengthen the spectacle's materials and feedback without mistakenly removing sci-fi, megastructures, particles and spatial traversal?
- Does V3 avoid lined-up holograms, fake-UI data walls and game CG; does V2 keep real model evidence?
- Does the giant title share foreground/midground/background with the world; do the character cards use a different type role, not the same giant type throughout?
- Do the last 5 seconds still have law escalation, a character choice and spatial change; does the final title hold only for a reasonable duration?
- Does the music have a motif, build, climax and a definite ending, rather than a patchwork of drones, low end and ambience?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution prohibited.
