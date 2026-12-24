---
name: omniailab-promo-cinematic-title-sequence-live-action-graphics
description: "Real shot motion graphics composite title and single trailer"—— Movie and TV series openings (title sequences) Directional fine print: only where real people, cities, buildings, and action are still legible, but multiple windows, dynamic fonts, spatial subtitles, masks, refractions, particles, and AE Level multi-layered synthesis takes on the main rhythm when read.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Real-life motion graphic composite title and single trailer

Only where real people, cities, buildings and action are still legible, but with multiple windows, dynamic fonts, spatial subtitles, masks, refractions, particles and AE Level multi-layered synthesis takes on the main rhythm when read. It is not an ordinary live-action subtitle, nor is it an environmental subtitle with words posted on the wall, nor is it a pure paper collage; at least half of the screen time retains the space, characters and real light of real photography.

## 1. Goals and non-demotable items

Compile real shots and dynamic graphics into the same high-density film visual identity: foreground graphics, mid-ground characters, background city/Architecture, accurate text, and optical effects share camera, perspective, occlusion, depth of field, and direction of motion.

No matter how the theme is adjusted, the following five items must be retained:

1. At least 5 quasi-real place/plate, daylight, indoor or projection, night scene/There are at least three states of special light color.
2. each major status 5–8 visible layer; a Hero The effect is promoted,2–4 A support layer provides continuous feedback.
3. At least three really different dynamic lettering processes, three spatial relationships, three layers of lettering characters.
4. reality plate Camera tracking, perspective, occlusion, contact shadow/Reflections, depth of field, and motion blur are fully unfolded at least twice.
5. The final title is merged from previously established axes, glyphs, windows, reflections or particle trajectories, and does not suddenly cut into ordinary Logo Page.

When the user corrects an effect, only the source or form of that effect is replaced, and the entire route of multiple windows, dynamic fonts, multi-layer compositions, and space binding cannot be deleted.

## 2. Motion Spine: One main axis governs high-density effects

First choose a movement motif that runs throughout the film: the architectural vertical grid./Road vanishing point, character relationship line, glass and window frame cutting, warm gold or cold silver beam, circle/chamfered panels/A film frame or a character or stroke of a film title.

All windows, lines, glyphs, particles, reflections and transitions grow, touch, slice and recycle from this main axis. High density does not equal a patchwork of effects; adjacent states must inherit one of the main axis's direction, shape, spot color, speed, or sound, while swapping in new people, new locations, and new information.

## 3. verified AE visual language

The following are not abstract labels, but general descriptions that produce corresponding effects in proven cases. final Prompt Must be expanded into a visible process:

```text
movie grade Synthetic motion Film and television packaging and dynamic visual design combine real-life movie scenes and complex dynamic graphic packaging into the same three-dimensional space. Foreground graphics, mid-ground figures and background city/The building forms multiple layers of depth; names, selling points, and film titles are not simply revealed, but are gradually constructed from lines, light spots, geometric blocks, controlled fragments, or the strokes of the title itself along the exact glyphs, forming a complete word group that is stable and readable.

Spatial synthesis of text and real environment: shared camera tracking, perspective and parallax of buildings, glass, streets, indoors or independent depth layers; real occlusions by people, window frames, vehicles and foreground objects. Multi-window cutting, relationship connection, translucent grid, coordinate sense and non-text Marks, mask animation, local particle flow, ray scanning, lens flare, film exposure, glass refraction, prism surface and source liquid mask in order of priority. There is one main effect for each state, plus 2–4 low speed/Medium-speed support layer; the picture always has information density but does not allow all layers to move at high speed at the same time.

The picture retains advanced film color grading, real skin and photography texture, fashion magazine-style hierarchy and controllable white space. Romantic and mature, technologically cool, campus vitality or high-energy action are determined by the subject matter; no ordinary short video filters, cheap template animations,PowerPoint subtitles, floating bold black text and pseudo HUD number.
```

`cinematic motion graphics package / premium AE title sequence / kinetic typography / compositing / layered animation` It can only be used as an internal understanding. In the end, it is necessary to write how the text is constructed, at what depth, by whom, how to inherit the lens, when it is fully readable, and how to move to the next scene.

## 4. Two kinds OUTPUT_MODE

### `opening_title`

use 5–8 main composition status and 0–3 short plate. Priority is given to the film world, character portraits, cast and visual identity; accurate text must be strictly followed `TEXT_CONTENT_MODE`, you can establish a relationship with the character card through location, but do not impose commercial trailer copy.

Recommended status: Real-shot panorama and main axis appear → first person Hero Font building → through glass/The window expands into the second character → Multiple location relationship layout → Third character or theme card upgrade → Optics/Geometry merge → Final title poster.

### `single_clip_trailer`

use 8–11 main status and 1–3 short plate;Accurate text strictly according to `TEXT_CONTENT_MODE`. Motion graphics must amplify confirmed story information, not replace it:

```text
figure/The normal urban state of the group portrait → Triggered by a real event or relationship change → Protagonist card → companion/opponent/hindrance card → Character takes action → Graph connections reveal hidden relationships/world law → The incident escalated at the second and third locations → price or choice → The largest synthetic wonder → Title
```

Each character card must answer both "who" and "what they are doing in this matter"; each selling point card must correspond to the conflict, law, price or choice that has appeared or is occurring in the picture. You can't use window cutouts and large letters to hide that a character is just walking, standing, drinking coffee, or looking at the camera.

Recommended density:

- `0.0–1.2s` City/The space and character status are established immediately, and the main axis begins to divide the screen.
- `1.2–2.6s` Trigger event; the first sentence proposition text is completely readable.
- `2.6–4.1s` main character Hero Card, text process one.
- `4.1–5.6s` Second role/Obstacle card, change location and light color, text process two.
- `5.6–7.2s` Character actions lead to changes in panels, connections or real planes.
- `7.2–8.7s` 1–3 short plate and provide evidence in new locations without repeating the same cutting action.
- `8.7–10.4s` world/Relationship upgrade, selling point cards use the third font process.
- `10.4–11.9s` Cost, choice or maximum composition state.
- `11.9–13.3s` final action/In suspense, the graphics begin to recycle rather than remain static.
- `13.3–15.0s` The final film title has been completely finalized 1.4–1.7 Second.

## 5. Two proven effects chains

### G1 Real shots of the city AE

When there is no identity material, it is proposed at the text plan stage. 3–5 Original adult character and confirmed by the user; final use 5–7 a reality plate, covering at least the external city panorama, street movements, public transportation, life/studio, culture/social space, roof/in the open landscape 5 kind. No new characters, relationships or events will be temporarily added after confirmation.

Complete parent chain:

```text
Urban aerial photography or rapid decline of building axis,2–3 Geometric windows are cut from the main axis and reveal different figures at the same time/Place → The first set of wide-body or high-contrast character names is constructed from lines, light spots, geometric blocks, and controlled fragments along the outline and filled into glass/light metal/Stable after printing entity → A window expands, the camera passes through real glass into a second location, and characters appear in reflections or independent depth layers and are obscured by the characters → Architectural lines, roads or action trajectories connect characters, while grids and whitelist text form relationship layouts → Coffee steam, footsteps, traffic light shadows, exhibition hall projections, curtains, mirror parts or vehicles are added 1–3 short plate → Complete word blocks are split into semantics 2–3 block and relock, ray scan, lens flare and one film exposure occur after readability → chamfered panels, large prism faces, localized particle flow and glass/rainwater/drinks/Real liquid surface driven mask continuously swaps front, middle and back scenes → Multi-location characters, optical layers, accurate selling points and final title combined into a complete movie poster.
```

This chain is not a fixed "urban love". Sci-fi, action, drama, fashion or school only replaces character events, color palettes, font schemes and materials, but does not delete their multi-location, multi-window, space type, reflection, occlusion and hierarchical configuration.

### G2 Campus group portrait AE

```text
Sunshine campus aerial photography quickly established → Posters, notes, polaroids or real-shot windows cut out different groups and characters → Names through blackboard/textbook/bulletin board/Screen/Perspective or independent depth layer access to the course without degenerating into static words printed on a sign → Highlight strokes, stickers, graffiti, film frames, dust particles, light leaks and lens flares form layers around the character card → Photo tearing, page expansion, film switching, and motion matching connect classrooms, libraries, rehearsal rooms, workshops, ballparks, and twilight parties at least 6 indivual plate → Character relationship line disconnected/Reconnect, the selling point card corresponds to friendship, competition or choice → Multiple character photo walls, real-life sports shots and movie titles are merged.
```

only promise 2–4 group accurate names, and the rest of the characters create group portraits using actions, clothing, associations, and locations; prohibiting the generation of unreadable "complete 20 Renkasi small print."

## 6. Scenarios and Synthetic Loads

Each major state uses 5–8 visible layers:

```text
Foreground: Real obstruction, glass edge, complete Hero word or a geometric mask.
Midground: Mainly real people and movements, faces and hands are always clear, no mistakes copied.
Background:City/architecture/room or a secondary real window.
Graphic carriers: 1–3 panels, lines, frames, grids, optical surfaces or controlled particle layers.
Type: a set of accurate characters/selling point/Title and necessary Utility, do not add text outside the whitelist.
Atmosphere: Dust particles, reflections, exposure, fog, particles or projections consistent with the actual light source are only used for support.
```

- Multiple windows at most 3 main windows; each must show a different person, place, action, or evidence of a relationship.
- Real shot AE Preview at least 6 indivual plate/location status;Opening Title At least 5 indivual.
- At least three of the processes of changing location, main scene, light color, panel structure, and font in two consecutive states.
- It is not necessary to clear all graphics after the complex state, but it must be given to the character/A moment of clear recognition in space; it cannot be seen in three consecutive paragraphs only the figure but not the real subject.

## 7. Hero effects and support effect

Full movie selection 4–6 The audience can clearly see Hero effects, sort by establishment, upgrade, climax; then select 8–14 This support effect continues across the mirror. Don't use "5–7 class template,18–26 "Items that make up the numbers" replace real visible emphasis.

Optional Hero effects:

1. **Multi-window space cutting and expansion**: 2–3 different plate Cut open in three-dimensional parallax, one piece expands into the next space.
2. **Accurate glyph outline construction**: Lines, points, geometric blocks, and controlled fragments are aggregated and filled along the real contour.
3. **main body/Font depth swap**: Characters, text and reflection layers are successively clear at different depths, and finally stabilize together.
4. **through glass/Large prism surface**: The camera passes through real glass, refracts the large surface and reorganizes the real shot without creating a debris storm.
5. **source particle trajectories**: from lights, metallic highlights, shadows or motion paths, only along Motion Spine gather/Diversion.
6. **Semantic reorganization of word blocks**: Complete readable phrases are divided into 2–3 semantic block, slip/rotate/Restore new layout after compression.
7. **Title stroke transition**: a real stroke/The character cavity is enlarged into a window, road, ring or mask, and restored after entering a new scene.
8. **volume characters Hero**: Only the most important group of characters becomes a spatial entity with thickness, with contact shadow, environmental reflection, correct off-axis perspective and scale.
9. **Sourced Liquid Mask**: Only expands from rain, glass condensation, drinks, water surfaces or reflective edges,0.2–0.45 Clear boundaries are restored after seconds.
10. **film exposure/projection hinge**: Projection light, film burning edge or page optical layer switching location, retaining the real shot material.

Optional support effects: grid growth, stroke wandering, frame assembly, light point trajectory, scanning highlights, low-contrast repeating matrix, lens flare, film grain, local light leakage, reflection displacement, slight chromatic aberration, glass stains, projection flicker, paper fragments/Panel shadow. A state only allows one or two layers to move at high speed, and the remaining layers respond at low speed.

## 8. PLATE COMPOSITE LOCK

Every live-action status that carries character cards, selling points, or film titles is completed internally and finalized. Write the prompt in natural English:

```text
PLATE=[Character movement, environment, original camera direction, lens movement, real light source]
ATTACH_PLANE=[wall/land/Glass/object/Independent depth layers and angles]
CAMERA_TRACK=[Position, rotation, proportion; only write three-dimensional characters X/Y/Z]
PERSPECTIVE=[Baseline, vertical line, disappearing direction, off-axis shortening]
PARALLAX=[forward/middle/relative velocity of background]
OCCLUSION=[Who passes in front of the word, occlusion ratio, and when to recover]
CONTACT=[contact shadow/projection/reflection/reflection inside glass]
LIGHT_MATCH=[Light color, black level, highlight direction, edge wrapping]
LENS_MATCH=[Depth of field, focus, motion blur, distortion, camera shake, grain]
READABLE_HOLD=[Complete moment, stable duration, camera deceleration point]
```

The composite layer must inherit real photography: when the background is out of focus, the text at the depth is out of focus simultaneously; when traversing, the direction and motion blur are shared; the character's occlusion edge follows the outline; the camera and high-speed graphics slow down when reading completely. "Floating words" with no evidence of projection, reflection, or flat surface are disqualified.

## 9. Font must be the main visual event

according to `typography-and-credits.md` Choose only one theme scheme from the following: Urban/love/fashion, science fiction/technology, action/High energy, campus group portrait. Each set must contain clearly different Display A, Display B, Utility;Cannot use the same ultra-wide thick black font for the entire film.

There are at least three dynamic font processes, the latter more complex than the previous:

- Character Card 1: Silhouette Construction/Fill in the wireframe.
- Character Card 2: Exchange of subject and text depth of field/Reflection reveals.
- Selling point card: complete word blocks are split and reorganized according to semantics, or strokes are expanded into transitions.
- Final title: absorb the existing window, connection, light point and glyph materials and lock them.

Each set of text must be experienced `trigger → Build/reveal → complete word group → Readable stay → once space/Material response → Stable or exit`. Wall signs, floor stickers, street signs, and screen text can only be one of the spatial relationships, and cannot bear the entire font effect of the entire film.

## 10. Cinematography, Transitions and Rhythm

- For real photography, you can use urban aerial photography to descend, rapid movement of building axes, horizontal follow-up photography, push-through glass, mid-shot of people, panoramic group portraits and 0.25–0.65 Second action insertion.
- Camera movement alternating with graphics movement: camera at high speedwen-zi/The panel is relatively stable; the camera slows down as fonts are built or reorganized.
- The transition lasts approx. 0.18–0.45 Seconds, priority: real action/foreground occlusion → architecture/Glyph similarity matching → window expansion → Glass/reflection → Controlled pattern cutting.
- The preview opening does not exceed approx. 1.2–1.5 seconds; normal state is about 0.8–1.8 seconds, the maximum synthesis state can reach approximately 2.2 seconds; the final film title is about 1.4–2.0 Second.
- All quick cuts cannot be in 9–10 After the end seconds ago, only the still poster remained; finally 5 Seconds still require at least one character action and one location/Upscaling and final merging.
- There is no need to continuously fly virtually, endlessly travel through layers, and circle the camera to demonstrate your technical sense.

## 11. Complete music and sounds

Follow the "concise but directional" music writing method of the verification case, without locking the songs:

```text
Music direction:Original 15 Seconds premium movie titles/Trailer soundtrack, by theme from mature urban neo-jazz, cinematic electronic, indie popChoose a main temperament from , fashionable movie rhythm or cold technological pulse; only for 2–4 timbral anchors and full energy curves, not specified BPM, time signature, key, chord or second-by-second arrangement. Recognizable immediately after the openingjie-zou/The melody motivation, the middle section advances with the addition of character cards and graphic assembly,8–12 The second creates contrast through variations, layers or short breaks, and finally completes a short climax at the title of the film and ends with a clear cadence or complete harmony. The specific melody, drum beats, harmony and orchestration are provided by H3 Independent and original.
```

Only bind 2–3 Important synchronization points, such as trigger events, maximum font reorganization, and final titles. Panels, letters, and particles are not assigned one by one whoosh;City/Indoor ambient sounds and motion sounds are only highlighted during contact,BGM Always discernible.

## 12. minimum check

- Whether to retain real people, at least 5 Similar to real scenes, three light colors and one penetration Motion Spine?
- Is there a notice 8–11 status and visible story cause and effect, and whether there is a title 5–8 status; whether the text strictly matches `TEXT_CONTENT_MODE`?
- Whether to choose 4–6 Memorable Hero effects, 8–14 A supporting effect and a build-upgrade-climax, rather than a small effect that adds up?
- Are there at least three dynamic lettering processes, three spatial relationships, and three levels of glyph roles; not a set of thick black typefaces recurring?
- Does each important text have plane/depth, camera tracking, perspective, parallax, occlusion, contact, light and lens matching?
- Does each window provide different location, action, or relationship information; are there no duplicates of the same characters and repeated cuts?
- When the user corrects a single particle, liquid or volume word, does it only replace the mechanism without deleting the entire word? AE Synthetic chain?
- at last 5 Whether there are still actions and upgrades in seconds; whether the final title is merged with existing mechanics and only stable for approx. 1.4–2.0 Second?
- Is the music a complete short piece with a motive, progression, climax, and ending, rather than a scattershot of sound effects or an endless bed of atmosphere?

## 13. Practical source translation

- [Adobe 3D Camera Tracker](https://helpx.adobe.com/after-effects/desktop/work-with-3d-composition/3d-camera-tracker-effect/tracking-3d-camera-movement.html): Translated into a traceable plane,X/Y/Z, perspective, parallax and shadow/contact relation.
- [Adobe Motion Tracking](https://www.adobe.com/products/aftereffects/motion-tracking.html): Translates to position, rotation, scale, depth and lens matching, not just "seamless composition".
- [Art of the Title — Panic Room](https://www.artofthetitle.com/title/panic-room/):Translated into the word space and city plate Perspective, occlusion, shadow and reflection relationships.
- [Art of the Title — Moon](https://www.artofthetitle.com/title/moon/): Vanishing line translated into environment text,backplate Highlights/Black level, camera shake and grain matching.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
