---
name: omniailab-promo-h3-visual-design-subject-packaging-system
description: "Universal Subject Packaging System" — Motion Visual Design (Typography Packaging / Tracking Visuals / Hand-Drawn Fusion) direction detail: This file is the shared source of truth for product, person, logo, sce
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Universal Subject Packaging System

This file is the shared source of truth for product, person, logo, scene, mixed, original-footage, and talking-head packaging. Use it to decide what must stay fixed, what can be rebuilt, and which stage mode the prompt should use.

## 1. One Shared Object

Use one compact object first:

```text
PACKAGING_SUBJECT = {
  subject_type: product | person | logo | scene | mixed | unknown,
  logo_layout_type: pure_logo | logo_with_cover_anchor | not_logo | unknown,
  identity_lock: [the real features that must survive],
  source_background_policy: preserve | remove | rebuild | partial,
  space_mode: preserve_source_space | rebuild_editorial_space | hybrid_local_set,
  stage_mode: product_hero_stage | person_editorial_stage | logo_motion_stage | scene_rebuild_stage | preserve_original_packaging,
  camera_anchor: [what the camera should orbit, hold, or rebuild around],
  lighting_anchor: [what the light should reveal or follow],
  typography_relation_set: [at least two of front / mid / back / occlude / attach / surround / mirror / floor / wall / frame / portal],
  effect_source: [where the motion/effect starts],
  effect_destination: [where it settles, returns, or becomes the next composition state],
  composition_states: [1–5 states based on duration]
}
```

If the subject is mixed, choose one primary subject and one supporting subject. The primary subject sets the stage; the supporting subject can only assist.

When `subject_type=product`, build this source-grounded object before choosing any effect:

```text
PRODUCT_PROTECTED_LAYER = {
  silhouette: [complete visible outer contour],
  component_inventory: [all visible components and their count],
  assembly_relationships: [how visible components connect, overlap, hinge, or align],
  material_map: [source-visible material per region],
  transparency_map: [source-visible transparent / translucent / opaque regions],
  controls_logo_geometry: [visible controls, openings, marks, and Logo geometry]
}
```

Treat this as an independent protected render layer and an internal quality check in every space mode and style. It is not a story topic, screen-copy source or visible label. Source-visible values are the only truth: do not remove, duplicate, detach, dissolve, fold, slice, hollow out, or reconnect product components. A product region may be transparent only when that same region is visibly transparent in the source. Refraction, frosted glass, fracture, scan, 3D type, portal, collage, and glitch belong to added packaging layers, background/foreground carriers, light, shadow, or reflection—not to the product body.

## 2. Universal Route

IDENTIFY -> CHOOSE SPACE MODE -> PRESERVE / HYBRID / REBUILD -> RELATE -> RESOLVE

- IDENTIFY: decide subject type and lock the identity facts.
- CHOOSE SPACE MODE: confirm whether the source environment stays, changes locally, or becomes a new editorial world. Subject type never decides this automatically.
- PRESERVE / HYBRID / REBUILD: keep the original frame, rebuild one local surface, or build a coherent world/editorial space.
- RELATE: place the coordinated type cast, graphic carrier, camera, light, and effects in at least two visible relationships to the subject.
- RESOLVE: return the text/effect to a readable end state, back to the source, or transform one carrier into the next composition state.

## 3. Space Route First

| space_mode | source environment | camera/subject permission | packaging power |
|---|---|---|---|
| preserve_source_space | keep the environment, composition and spatial skeleton | video camera/cuts stay fixed; image does not gain new subject angles | type-camera motion, perspective type, occlusion, frames, panels, repetition fields, color accents, localized light/effects |
| rebuild_editorial_space | source background may be removed or rebuilt | robotic-arm moves, orbit, turntable, push, rise, macro and portal pass-through are available | subject, camera, light, stage, type and music form one high-impact sequence |
| hybrid_local_set | keep the main environment; rebuild one local plane/zone | limited local camera change that preserves scene continuity | one wall/floor/glass/paper/light/type portal bridges the real scene and the graphic system |

All three routes use the same TYPE CAST, COLOR SCRIPT, GRAPHIC KIT, SPACE BINDING and composition-state system. Preserve is a permission boundary, not a simpler visual tier.

## 4. Subject Mode Map

| subject_type | rebuild-stage mode | keep fixed | packaging relation |
|---|---|---|---|
| product | product_hero_stage | protected silhouette, component inventory, assembly relationships, material map, transparency map, controls/Logo geometry | rebuild a showcase stage and show source-consistent angles |
| person | person_editorial_stage | face, hair, body shape, clothes, gesture, lip movement, gaze | build an editorial space around the person |
| logo | logo_motion_stage | glyph structure, proportions, spacing, color, legibility; optional cover anchor identity | keep the logo readable, then animate or materialize it around a clear cover anchor when present |
| scene | scene_rebuild_stage | spatial skeleton, ground, back plane, vanishing direction, key objects | rebuild the world and let text live inside it |
| mixed | mixed_stage | primary identity first, supporting identity second | keep one clear owner of the frame |
| unknown | ask one question | none yet | do not guess the subject |

When `space_mode=preserve_source_space`, use `preserve_original_packaging` for every subject type and keep the subject-specific identity lock. When `space_mode=hybrid_local_set`, use the subject recipe only inside the confirmed local zone.

## 5. Stage Recipes

### product_hero_stage

- Preserve the complete `PRODUCT_PROTECTED_LAYER`; product motion and camera motion may reveal source-consistent views but may not rebuild the product itself.
- Remove ordinary source clutter.
- Build one coherent stage with a floor, a back plane, a negative-space zone, and a transition surface.
- Use product motion, camera motion, light sweep, micro detail, turntable, orbit, macro push, or controlled rise.
- Build 3–5 composition states for a 15-second result: full product identity, 3/4 or side angle, material/detail macro, full-frame type takeover, final product/type coexistence.
- Make type, frames, panels and light share the same trigger as the product or camera. Use at least two relations: background wall/floor type, an independent foreground frame, an external typographic portal, or one brief depth exchange at a non-critical outer contour. Keep product and type on separate depth layers with clear spacing; for mascot/product covers, let the subject sit in the midground, the main title live on the back wall or a distant plane, and foreground cards/marks carry the smaller support text. After any brief edge occlusion, restore both as complete readable forms.

### person_editorial_stage

- Preserve face, hair, body, clothes, hands, gesture, mouth, and emotional tempo.
- Choose an editorial space: studio block, paper plane, mirror plane, gallery, color field, or architectural void.
- Text can follow the shoulder line, hand direction, body contour, gaze direction, floor/wall perspective or camera path. Include one background pass and one foreground/frame relationship; do not reduce the design to side labels.
- Keep lip movement and important gestures readable before any text expansion or occlusion.

### logo_motion_stage

- Preserve the logo as a logo.
- First infer `logo_layout_type` from the reference; do not ask the user. Use `pure_logo` when the source is only a Logo/wordmark/symbol plus background, texture or abstract marks. Use `logo_with_cover_anchor` when a person, mascot, product, object, sculpture, animal or scene element is prominent, central/foreground, overlaps the wordmark, or controls cover depth.
- If `logo_layout_type=pure_logo`, build motion from glyph contour, counters, stroke direction, spacing, material, scan fields and full reassembly; do not invent a person/product anchor.
- If `logo_layout_type=logo_with_cover_anchor`, keep `subject_mode=logo_motion_stage` and add `COVER_ANCHOR_LOCK`: the verified Logo/name remains the typographic owner, while the visible person/object becomes the cover anchor. Preserve its silhouette, face/material/pose and depth relationship; do not treat it as disposable background.
- Start from a fully readable version, then build a 3–4 state sequence: complete mark with cover anchor when present → logo-only geometry/scan field → verified name/glyph full-frame state → complete reassembly with anchor and wordmark.
- Use the real outer contour, counters/negative space, spacing, stroke direction or components to generate frames, dividers, repetition fields, masks, floor/wall planes and transitions.
- Treat the verified Logo and official name as Display A/B. Add supporting text only when it comes from the whitelist and has real semantics; generic words such as `FRAME / STAR / MOTION / FUTURE / SYSTEM` are not default decoration.
- Allow reveal, trace, split, reassemble, outline, material mapping, scan pass or spatial projection while preserving at least one complete readable state.
- Do not fill every state by repeating the same readable Logo/name at multiple scales. When whitelist text is sparse, use non-readable marks, crops, counters, scan slits, silhouettes, grain, shadows and brief macro cuts for density; keep readable repetitions countable and purposeful.

### scene_rebuild_stage

- Preserve the spatial skeleton: ground, wall, ceiling line, major objects, depth order, and vanishing direction.
- Rebuild the world first, then place text into it.
- Text can become wall paint, floor mark, glass reflection, fog, light band, signboard, projection, architectural frame or camera portal. Bind at least one type layer to a real plane and another to a different depth.
- Always write: world_name, floor, back_plane, depth_layers, subject_anchor, negative_space, transition_surface, lighting_anchor, camera_anchor.

### preserve_original_packaging

```text
PRESERVE_ORIGINAL_FOOTAGE (video): Keep the source footage's subject, background, composition, camera, editing, speed, color, lighting, sound and existing subtitles.
PRESERVE_SOURCE_FRAME (image): Keep the source image's subject, composition, spatial skeleton, key objects, perspective, color and lighting; do not replace the original environment with a showcase stage.
TYPE LAYER STACK: Base Caption / Display A / Display B / Utility / Carrier / Depth-Occlusion / Texture-Light / Marks.
```

- For video, keep the original footage unchanged in subject, environment, framing, camera, cuts, speed, color, lighting, and sound.
- For images, keep the original frame, environment, spatial skeleton, key objects, perspective, color and lighting; do not invent new subject angles.
- Add only typography layers and localized effects.
- Build `Base Caption / Display A / Display B / Utility / Carrier / Depth-Occlusion / Texture-Light / Marks` as the new layer stack.
- The text layers may simulate type dolly, lateral truck, counter-orbit, parallax, focus swap or crop reveal; the footage camera remains the source camera, but the composite may use up to two 2%–3% punch-ins or lateral drift of the protected panel with matched parallax.
- For 13–15 seconds, use 3–5 packaging states tied to real cuts, actions, surfaces, perspective lines, edges or audio cues; each state may contain multiple coordinated layers with one dominant movement.
- For real-estate, retail, e-commerce and lived-in scenes, bind type to existing walls, floors, glass, shelves, doors, windows, shadows and vanishing directions. Use the real environment as the stage manual.

## 6. Talking-Head / Speech-Led Packaging

When the subject is a speaker or the user wants voice-led packaging, keep identity, face, mouth, hands, performance, framing and original audio. The final visual package must be generated by MiniMax H3; transcription supplies exact words and timing only, never the visual result.

```text
TALKING_HEAD_LAYER_STACK: CAPTION_TRACK / KEYWORD_HERO_TRACK / EVIDENCE_CARD_TRACK / SPEAKER_MINI_HEAD / EDITORIAL_MARK_TRACK / DEPTH-MOTION / SFX_CUE
SPEECH_BEAT_MAP:
- BEAT N | source time=[actual time] | exact phrase=[verbatim source line] | semantic role=[hook/claim/evidence/example/comparison/process/conclusion]
  Viewer focus: [viewing and comprehension goal]
  Visual evidence: [real expression/gesture/object/uploaded asset/accurate card/graphic relationship]
  Type and card: [exact text, font role and layout]
  Motion and sound: [editorial-layer micro-motion, entry cue, readable hold, tactile sound effect]
  Transition contract: [previous layout exits] → [transition type and 0.12–0.35 s] → [semantic carry-over] → [next composition and point of focus]
```

- Divide into 3–5 beats according to the real sentences, pauses and stresses; do not split time evenly, and do not rewrite the voiceover to suit the animation. Every beat must specify `Visual evidence`, `Type and card` and `Motion and sound`; never just write "caption appears".
- `CAPTION_TRACK` is the stable foundation of the voiceover: advance line by line at the real speaking pace, showing only one complete sense group/sentence at a time, never stacking several preceding and following sentences on screen at once. Short lines stay on one line; long lines may wrap to 1–2 lines, with leading, weight and line breaks serving legibility. The same bottom caption zone may be used for at most one consecutive state, after which it must reposition or clear to make room for the Hero/card.
- `KEYWORD_HERO_TRACK` takes 2–6 characters from real stresses, claims, numbers or conclusions. In 15 seconds, at least twice, a clearly different Display role performs a 65%–110% large-type takeover, entering respectively behind the person, in the foreground, in a sidebar or in a full-frame-spanning layout; it must not be just a slight enlargement, color change or underline.
- `EVIDENCE_CARD_TRACK` uses at least once an asset pop-up with a clear source: first priority goes to a crop or PiP of a local frame/person's action/environmental detail that can be captured from the source video; next, user-uploaded images, numbers, quotes, steps or comparison cards. It must state clearly "asset source → which line of dialogue it proves → card ratio/position → hold → exit". Fall back to an accurate text card only when no reliable asset exists; do not fabricate complex charts, maps, UI, screenshots, identities or B-roll.
- `SPEAKER_MINI_HEAD` keeps the speaker present when a card or keyword takes over the frame: the speaker may be shrunk from the main frame into a 12%–22% protected mini-head window in the top-left/top-right corner, with face, lip movement and expression still clear. The window serves only as companion/narrator position; the main visual yields to the keyword Hero, asset pop-up or split screen. Do not blur the person into an avatar sticker, and do not alter the original performance.
- `EDITORIAL_MARK_TRACK` uses only one set of underlines, pointers, dots, boxes, paper strips, dividers, icons, doodles or local light effects, triggered and retracted by real pronunciation, pauses, gestures or cut points.
- Locked source footage keeps its original shot content, but you must schedule no more than 2 composite-layer 2%–3% gentle push-ins/lateral drifts/foreground-background parallax moves, easing in and out over 0.3–0.8 seconds; never alter the face, lip movement, gestures or performance. "The source camera does not move" must not be interpreted as the entire piece being completely static.
- 13–15 seconds must form at least 3 layouts across `single-line caption base → keyword hero → source-derived evidence popup/PiP → speaker mini-head + layout swap/final editorial cover`; at least once the person is in the background with type in the foreground, and another time the person shrinks into a corner window or the type recedes so the card becomes the main focus. Dialogue always comes first, but each Keyword Hero, Evidence Card, SPEAKER_MINI_HEAD, composite-layer push-in and layout swap is bound to its own short tactile sound effect, 3–5 in total at most; do not add a sound effect per word, and do not let the same heavy bold typeface, black rounded box or bottom position run through the whole piece.
- Never turn speech packaging into a product demo or a brand ad by default.

## 7. Scene Packaging Checklist

For scene packaging, never say only "a designed space".

Always specify:

- world_name
- floor
- back_plane
- depth_layers
- vanishing_direction
- transition_surface
- subject_anchor
- negative_space
- lighting_anchor
- camera_anchor

If those are missing, the scene is still vague. In preserve mode, describe the existing values; in rebuild mode, design the new values.

For preserved real-estate, interior, exhibition, retail or architectural footage:

```text
SPATIAL_MOTIF_MAP:
- clip N: camera_vector / primary_axis / vanishing_direction / attach_plane / occluder / negative_space / entry_edge / exit_edge / light_path
- shared_motif: [one vertical axis/horizontal edge/curve/circle/frame edge/light path shared across clips]; the film's single motion spine
TYPE PATH: DISCOVER → ATTACH → TRACK → OCCLUDE → TRANSFER → SETTLE
TEXT ARC: master_title=[one]; supporting_lines=[2–3 lines on spatial relationships/viewing path]; scene_labels=[3–5 labels for real objects/materials/zones/light]
```

- Build a `SPATIAL_MOTIF_MAP` for every source clip: camera vector, primary architectural axis, vanishing direction, attach plane, occluder, negative-space zone, entry edge, exit edge and light path.
- Find one shared motif across clips—a vertical axis, horizontal seam, curve, circle, frame edge or light path—and use it as the only motion spine. If no motif repeats, use one restrained edge-transfer system; do not invent unrelated stickers for continuity.
- Choreograph one continuous path: `DISCOVER → ATTACH → TRACK → OCCLUDE → TRANSFER → SETTLE`. Type must inherit camera motion and plane perspective; screen-space floating labels do not count as spatial typography.
- Use one master title, two or three distinct supporting lines about the spatial relationship or viewing path, and three to five Chinese/English editorial labels grounded in visible objects, materials, zones or light. Keep every line semantically distinct under one copy angle; do not generate an unrelated poetic slogan or an isolated generic English filler for every room.
- Protect architecture and art. Use one full-frame or near-full-frame Hero at most; let other states breathe with medium and small type attached to real surfaces.
- Adapt every selected style to the architecture. Refined interiors reject thick black/white outlines, hard sticker shadows, bubble lettering, random dots/starbursts and repeated bounce motions unless the user explicitly asks for a childlike sticker treatment beyond the style label itself.
- Use restrained establishment → medium spatial title → one 55%–85% Hero/depth exchange → quiet resolve. Other titles stay at 20%–55%, use 2–4 layers, keep the source palette with one sampled accent, and derive graphics only from the shared motif or real architecture.

## 8. Logo Packaging Checklist

- Did the prompt explicitly judge `logo_layout_type=pure_logo` or `logo_layout_type=logo_with_cover_anchor` from the source instead of asking the user?
- Keep the logo fully readable at least once.
- If `logo_with_cover_anchor`, does the final prompt lock the anchor as a protected visual center instead of ignoring it or letting type push it out of frame?
- If `pure_logo`, does the prompt rely on real glyph geometry rather than adding fake product/person anchors?
- Decide whether the logo is static, split, traced, materialized, or projected.
- Keep spacing, proportion, and alignment under control.
- Use the Logo/official name as the main typography material whenever possible; do not place generic English tags around it to simulate design.
- Derive at least one frame/panel/pattern from real Logo geometry and at least one full-frame state from the verified name or glyph structure.
- Include at least one logo-only or glyph-geometry state before returning to the anchored cover; do not keep the same full cover composition for the entire clip.

## 9. Person Packaging Checklist

- Lock the face first.
- Do not break lip sync, gesture meaning, or identity.
- Place text in the body's energy field: shoulder, hand, gaze, or movement path.
- If the user wants original footage untouched, use preserve_original_packaging instead of rebuilding a new editorial scene.

## 10. Product Packaging Checklist

- Build and lock `PRODUCT_PROTECTED_LAYER` first.
- Do not invent hidden parts.
- Keep silhouette, visible component count, assembly relationships, material map, transparency map, controls and Logo geometry source-consistent in every state. Never make an opaque source region transparent.
- Treat a source-visible brand mark as product identity. Repeat it as large composition text only when it remains exact, is semantically appropriate and does not turn the piece into a fabricated advertisement.
- If the product is supplied only as a category word or pure text concept, keep `FACTS_FOR_COPY` sparse and let `SCENE_PACKAGING_COPY` expand into a coherent concept narrative or sensory metaphor grounded in the subject; do not present imagined comfort, sound quality, performance, material grade, technical function or user testimony as verified fact.
- Keep typography and product on independent depth layers with visible spacing. Allow at most one brief occlusion on a non-critical outer contour; never cover a connection, control, Logo or identifying feature, and restore the complete product and complete text immediately afterward.
- Apply plastic, glass, fracture, scan, 3D blocks, collage and portals only outside the protected product layer. Product motion may translate or rotate the intact object; it may not become a slice field, a type carrier, a portal or a source of detached fragments.
- Run `PRODUCT_STRUCTURE_CONFLICT_SCAN` before dispatch. If the Prompt cuts/detaches components, changes their count or assembly, makes an opaque region transparent, uses product structure/negative space as a portal, folds the product into type, or fuses it with typography, rewrite that action onto an independent carrier, background/foreground layer, light, shadow or reflection.
- Keep the protection check out of `SCENE_PACKAGING_COPY`, `COPY_DECK` and `TEXT_WHITELIST`; phrases such as "structural integrity", "component relationships" and "transparency preserved" describe an internal guardrail, never the product's narrative or on-screen text.
- In rebuild mode for 9–15 seconds, show full view, 3/4 or side view, and one real detail/macro.
- In preserve mode, use only the angles and detail already present in the source; create power through type-camera motion, perspective, occlusion, carriers, color states and local light instead of inventing new product shots.
- Use text as wall/floor/independent frame/external portal/foreground/background across at least two relationships; do not derive a portal from product structure or place every word in negative space as a label.

## 11. Prompt Fragments

Use these fragments inside the main H3 prompt:

```text
subject_type: [product/person/logo/scene/mixed]
identity_lock: [required real features]
stage_mode: [matching mode]
space_mode: [preserve_source_space/rebuild_editorial_space/hybrid_local_set]
camera_anchor: [camera behavior]
lighting_anchor: [light behavior]
typography_relation: [text relation to the subject]
effect_source -> effect_destination
composition_states: [count and state progression]
```

For scene prompts, explicitly write the spatial skeleton. For person prompts, explicitly write face/hair/body/gesture. For logo prompts, explicitly write legibility and geometry. For original footage, explicitly write what stays unchanged.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
