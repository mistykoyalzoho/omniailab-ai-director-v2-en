---
name: omniailab-promo-brand-ad-product-h3-compile
description: "Product Ad H3 Dynamic Compile" — detailed rules for the Brand Ads & TVC (Official) direction: read only when the "product-hero ad" route is about to generate video.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Product Ad H3 Dynamic Compile

Read only when the "product-hero ad" route is about to generate video. First confirm the current model, per-generation duration and reference-asset limits; the user may specify any target duration, and the final duration is whatever the fully assembled clips actually run. This card defines only the asset roles, dynamic structure and quality thresholds for product ads.

## Asset Roles

Upload only assets that carry a clear role, and declare each one in the Prompt:

- `@Image1` Product anchor image: locks product appearance, packaging, Logo, labels, material, proportions and identifying features.
- `@Image2..N` Selected direction reference set (mandatory when Research has been run or the user has supplied valid references): each image locks its declared imaging, lighting, color structure, composition, material language or category mood, and supplies no product, character, Logo or text identity.
- `@ImageN+1` Additional scene anchor (not default): use only when the user has supplied or explicitly requested one, or when the selected direction reference set cannot carry the required space / first frame; do not add another round of image selection for the same style Research question.
- `@ImageN+2` Storyboard (as needed): locks shot order, composition, selling-point events, transition points and the Hero end frame.
- `@ImageN+3` Logo / wordmark (as needed): used for accurate end-card compositing or brand lock.
- `@Video1` Rhythm reference (as needed): transfers only camera moves, beats, transitions and motion structure.
- `@Audio1` Sound reference (as needed): transfers only beat, ambience and sonic texture.

On conflict, follow: explicit user instruction > product anchor image > confirmed storyboard > selected direction references > additional scene anchor > rhythm reference > style words. Drop weakly relevant assets outright.

## Research Image Passing Constraints

1. First confirm the number and combination of reference images MiniMax H3 currently supports; never rely on capabilities from an old session or silently drop images.
2. When generating video, attach the product anchor image and all selected direction images in the order declared in the Prompt. Selected Research images must not be reduced to style words only; unselected candidates must not be passed in.
3. At the top of the Prompt, declare for each `@ImageN` its positive contribution and what must not be transferred; all subsequent shots jointly inherit the imaging, light and color, material, space, camera movement and rhythm of the `Brand Direction Lock`.
4. If current capabilities cannot accept the product anchor image and all selected direction images at once, stop generation, explain the capability limit, and ask the user to reduce references or adjust the generation plan; never drop any image by default.

## Three-Part High-Density Prompt

The three-part form defines only the order of organization; it does not mean compressing the creative into a summary. The final Prompt must answer all of: "what is shot, where it is shot, how it moves, when it changes, how it cuts to the next shot, and how sound syncs." The following are information-coverage requirements; they do not fix the shot count, lens type, palette or creative answer. Dimensions the user has not locked are chosen autonomously by the LLM.

### Part 1: Reference Assets and Global Visual Bible

First spell out each asset's contribution and boundaries, making clear that product identity always follows the product anchor image; the scene anchor does not alter packaging, the storyboard does not override product facts, and the reference video does not carry over the original brand. Then establish a global lock that every shot can inherit:

- **Product identity**: shape, proportions, color, material, Logo position, key components and immutable identifying features.
- **Spatial relationships**: background, ground relationship, spatial scale, foreground / midground / background layers, and the product's position relative to the environment.
- **Light, color and material**: key-light direction, shadow logic, highlight and reflection behavior, and visible response of materials such as particles / liquid / paper / glass.
- **Image grammar**: shot-size and camera-position changes, focus / depth-of-field rules, camera-move speed, primary direction of motion and rhythm curve.
- **Creative spine**: the opening reason to watch, product proof, visual climax and Hero resolve; each selling point maps to one observable event.
- **Sound baseline**: whether voiceover, ambience and action SFX are present, and their timing relationships, hierarchy and emotional function.
- **Continuity red lines**: prohibit product deformation, component drift, color drift, random text, unrelated subjects, and transfer of brand identity from reference assets. Readable on-screen text uses a whitelist: only confirmed creative copy and original text in verified input assets are allowed; environmental signage, UI, fake Logos, micro-copy and extra voiceover words must be unreadable or absent.
- For concept products or unverified surface text, additionally prohibit readable micro-copy, fake Logos or decorative character strings on dials, labels, packaging and UI surfaces; keep only the abstract marks or scales in the verified design.

### AdsQA Target Answers and Evidence Mapping (as needed)

When the brief is vague or persuasion needs strengthening, read [adsqa-target-answers.md](adsqa-target-answers.md) and, after the global lock, add target answers across five dimensions: visual concept, emotion, theme / core message, persuasion strategy, audience. For each dimension specify `required_evidence`, `failure_if_missing` and `priority`, then map it to a specific product action, material response, shot event, sound cue or verbatim creative copy. Each sequence carries at least one primary answer and one piece of observable evidence; an answer without evidence cannot enter the H3 Prompt. This table resolves ambiguity and validates the creative; it must not invent product claims, copy a reference ad's identity, or replace verification of product facts and asset sources.

### Part 2: Core Creative and Visual Spine

State the target duration, aspect ratio, product focus, finished-piece format and a one-sentence visual motif, and add:

- how the visual motif translates into visible spatial, material or action events;
- what physical evidence, structural change or environmental reaction proves the product's selling points;
- how events move from setup into acceleration and climax, then decelerate back to the Hero end frame;
- how camera movement across the film forms direction, speed or shape matches;
- how voiceover, keyword typography and sound serve the events rather than filling gaps.

The visual motif must govern shots, materials, selling points and transitions, e.g. "a transparent water film layer by layer restores a dry material, finally condensing into a stable product barrier," but this example must not be treated as a fixed answer.

### Part 3: Executable Shot-by-Shot Description

Write independent shot blocks in chronological order. The LLM decides shot count and time allocation based on selling points, rhythm and model capability; each shot covers at least the following dimensions:

1. **Time range / narrative purpose**: state the new information this shot brings, not just "show the product."
2. **Scene**: environment, subject state, spatial layers and product placement.
3. **Framing**: shot size, camera position, angle, focus, depth of field and the subject's share of frame.
4. **Camera**: start → movement path → end, including direction, speed, acceleration, holds or focus pulls.
5. **Action**: the subject's rotation, displacement, unfolding, applied force, interaction or material action; also specify the direction of action and its end state.
6. **Material / Light**: how the material changes, and how light, highlights, reflections, particles or the environment visibly respond to the action.
7. **Transition**: incoming hand-off, outgoing trigger, and the shape, motion, occlusion, light or material match with the next shot; never write only "smooth transition."
8. **Audio**: the exact voiceover fragment, ambience, action SFX and relative mix levels; with no voiceover, state explicitly that it is pure sound design.
9. **Typography**: cite the confirmed ad copy unit or `Copy Lock` text, specifying `copy_id`, role, display-typography direction, spatial position, entrance, dwell, exit, perspective and occlusion; text must participate in the shot's visual event and must not degrade into bottom subtitles. Verbatim creative copy must be rendered directly by H3 at the generation stage; real Logos, wordmarks, packaging text and legal labels retain only verified content already present in input assets.
10. **End State**: the stable state of product, camera and motion at the shot's end, for the next shot to match or for the sequence to resolve independently.

Hand-offs between shots must be written explicitly. The previous shot's exit action, occluder, light spot, shape, focus or motion inertia should become the next shot's reason for entry; do not just write a single global "natural connection." Each sequence inherits the global lock, but the final Prompt sent to H3 must be self-contained, repeating the shared lock and this segment's complete events, without relying on the previous segment's output or another Prompt.

## H3 Single Channel and Anti-Compression Check

On-screen text is allowed only one rendering channel:

- **H3 visual / native sound Prompt**: reference-asset contributions, global lock, current shot block, the verbatim creative copy and display-typography rendering instructions from `Typography Lock`, voiceover / ambience / action sound and targeted negative constraints. Creative copy / keywords must appear directly at the H3 generation stage in clear, stable glyphs matching the brand tone; the Prompt must explicitly prohibit rewriting, translating, scrambling, omitting, garbling or random substitution, and specify the text's composition, material, perspective, occlusion, safe area and motion relative to the subject. Real Logos, wordmarks, packaging text and legal labels are protected identity assets; H3 must not be asked to redraw them, and only verified content already in input assets may be kept.
- Never use `ffmpeg`, OmniAiLab Canvas native compositing or any other post step to add, fill in, replace, fix or overlay text generated by H3. When H3 display typography fails, mark the current generation as failed, propose a targeted fix or creative adjustment, and generate again only after the user re-authorizes; never pass off a composite as a generated result.

## Ad Copy and Display Typography Packaging Compile

Before shot-by-shot compiling, complete one round of ad-copy and typography art direction. The goal is for the finished piece to have the information layer and visual layer of a finished ad, rather than tacking the CTA on as a final subtitle line.

### LLM Copy Analysis

- The LLM reads verified product facts, the user brief, audience, placement platform, voiceover intent and `Brand Direction Lock`, and determines which information roles this ad truly needs; it selects units such as hook, benefit / proof, product name, brand close, CTA and legal to suit the creative, with no fixed count and no requirement to cram every role into every ad.
- Exact text supplied by the user or official sources is kept verbatim; without exact text, the LLM may only write short, readable, visualizable creative proposals based on verified facts, marked `creative_proposal`, which enter `Copy Lock` only after the user confirms them in the pre-generation confirmation.
- Every copy unit must be bound to a product proof, action result, material change, spatial reveal or brand close; if a line cannot map to a visible event, delete or rewrite it, and do not use copy to fill empty shots.

### Display Typography Direction

- For each confirmed copy unit, compile type role, glyph skeleton / weight, material and color, spatial plane, scale, perspective, front-to-back layering relative to the product, occlusion method, entrance—dwell—exit and transition hand-off.
- Text should preferably be a plane, volume, projection, reflection, track, paper / glass or other carrier consistent with the current visual motif; light bands are optional only when the brand direction explicitly supports linear scanning. Use bottom-subtitle layout only when the user explicitly requests subtitles. Choose one primary reveal mechanism per text event: fully readable first, then partial occlusion, scaling or material response may follow. If the material or background is dark or heavily textured, maintain minimum local contrast across the whole line with controlled edge highlights, luminance separation or clean negative space; never rescue it with a subtitle box or post-overlaid text.
- The H3 Prompt must include the verbatim text from `Typography Lock` and require H3 to render accurate, stable, readable, on-brand glyphs at the video generation stage; also specify background luminance, negative space, and how the camera passes through / circles / occludes the text. Never write only text staging and then hand the creative copy to post.
- The CTA is usually fully readable on the final Hero / end card, and may also appear mid-film as spatial text participating in selling-point proof; never let the CTA flash only on the last frame, and never let the product or effects fully cover the CTA.

### Typography Treatment Card Translation

Expand each typography treatment card item by item into its corresponding shot, rather than compressing it into the single adjective "display typography":

1. First write the verbatim text, role and brand rationale, then decide glyph outline, width / weight / tracking and stroke contrast; the brand tone must be visible in these choices.
2. Specify one primary physical mechanism (projection, etching, transparent film, paper volume, spatial type blocks, refraction or structural unfolding; light bands only when linear scanning is explicitly chosen) and at most one secondary material response, and explain how it is triggered by product action. Prohibit unrelated subtitle boxes, UI labels, glow, particles, stickers or decorative stacking.
3. Specify entrance trigger, full-read dwell, exit trigger, perspective / depth / occlusion and safe area. The full phrase is stable and readable first, then slight motion or partial occlusion may follow; never substitute flashes, constant jitter or complex deformation for a readable dwell.
4. If any of verbatim accuracy, cross-frame stability, brand tone or tie to product action fails, the typography gate fails. Prepare a fix targeting only the typography treatment, reusing the exact same product, shots, sound and other Prompt fields, and generate after the user re-authorizes; never rescue it with post compositing.

### Motion Mechanism Selection and Anti-Template

Before writing each shot's transition and text action, compare at least three available motion mechanisms, choose one based on product action, material evidence, brand direction and shot space, and record the rationale and product trigger point. Light bands, horizontal light sweeps, scan-line reveals and lens-flare wipes are conditional mechanisms, never defaults; if the brief or `Brand Direction Lock` does not explicitly support linear scanning, exclude them and use projection, etching, refraction, structural unfolding, shadow geometry, solid foreground occlusion or material-surface reveal instead. When linear scanning is not explicitly chosen, the final Prompt must include targeted constraints: prohibit generic horizontal light sweeps, scan-line writing, lens-flare wipes and light-band writing.

When linear scanning is not explicitly chosen, light bands, light sweeps, scan lines and lens-flare wipes must not be written as the text's entrance, transition or product trigger, with no exception even when listed as secondary response. Highlights may only be material response on existing product surfaces; they must not make text appear, write it, wipe the frame or sweep horizontally across it. Text should be carried by material reveal, solid occlusion, focus / shape match, projection, structural unfolding, refraction, shadow geometry or a static reveal.

Multi-sequence ads record one motion mechanism per sequence and switch mechanisms when the product beat changes; do not let multiple text events repeat the same directional light sweep, wipe or scan. If one mechanism genuinely runs through the whole film, state that it is the brand's core visual grammar, not a default template.

### Copy Lock

Copy is a first-class information layer of ad delivery. Creative copy must be rendered directly at the generation stage via the H3 Prompt; there is no post text channel:

```text
Copy Lock
- brand_mark: <exact text | source | language | role>
- product_name: <exact text | source | language | role>
- benefit_line: <exact text | source | language | role>
- keyword: <exact text | source | language | related visual beat>
- cta: <exact text | source | language | placement | time window | mandatory=true>
- legal: <exact text | source | language | readable area | optional/mandatory>
- status: <source_verified | user_confirmed | creative_proposal_pending>
- render_channel: h3_native_typography
- typography_lock: <exact text | brand-tone rationale | glyph skeleton / weight | material / color | plane / depth | entrance -> dwell -> exit | occlusion | safe area>
```

- Copy roles may be chosen per project, but confirmed creative copy must appear verbatim in the H3 Prompt and be rendered in the generated video. Logo / wordmark and legal information may only keep verified original content from input assets; they cannot be redrawn or added in post. "No subtitles" means only that unconfirmed full-sentence subtitles are not generated; it must not silently turn confirmed creative copy into post text.
- If the user confirms "no text," explicitly record `copy_mode: none` in `Copy Lock` so downstream steps do not guess again; otherwise, product-hero ads by default propose at least one set of ad copy and typography direction for confirmation.

## Prompt Completeness and Anti-Abbreviation Check

- Each final video deliverable allows only one self-contained Prompt; the string sent to H3 must match the compiled draft recorded before generation verbatim. Never shorten, summarize, rewrite, translate, reorder or silently polish it before calling the tool.
- Prohibit "same as above," "same as Sequence 1," "carry over from before," "etc.," ellipses, unresolved placeholders, hidden reference pointers or summaries consisting only of style adjectives. Every sequence must repeat product identity, Brand Direction Lock, Typography Lock, sound baseline, continuity red lines and this segment's complete timecodes.
- Verbatim check: every creative copy line in the Prompt must match `Copy Lock`; every shot must have Scene, Framing, Camera start→path→end, Action, Material / Light, Transition, Audio, Typography, End State. If any item is missing, H3 must not be called.
- After generation, never replace H3-rendered creative copy with any post text overlay, and never reinstate `ffmpeg` text compositing on the grounds of protected assets.

## LLM Visual Quality Language Compile

High-yield vocabulary is not a fixed enumerated table or checklist to apply. The LLM must analyze, from the current brief, selected references, product materials and brand direction, "why the reference frames work," then write that analysis into natural language in the current Prompt.

1. First identify the observable mechanisms this case most needs to strengthen: e.g. the subject's material evidence, spatial layers, light response, camera speed / focus, the text–subject relationship or sound–action sync; do not jump straight from abstract adjectives to keywords.
2. For each mechanism, translate "source observation → visible / audible behavior → Prompt wording." The Prompt wording must state where it happens, what triggers it, how it changes, how the camera sees it and what state it settles into at the end.
3. Put only wording that truly serves the creative into the global Visual Bible, corresponding shots and transitions; if a word cannot map to a product action, material reaction, camera behavior or sound event, delete or rewrite it.
4. Learn methods from references such as information density, light–material response, macro vs. wide contrast, foreground occlusion, match cuts on motion, spatial typography and sound hits, but do not copy the reference's brand, subject, fixed palette, shot order or whole Prompt sentences.
5. Negative constraints are also derived by the LLM from the current product and visual direction, keeping only failure modes that would break identity, material, readability, spatial hierarchy or ad polish; never substitute a long generic negative prompt for positive descriptions of subject, action, material and transitions.

Before execution, check that the final Prompt has:

- global locks on product, space, light and color, material and continuity;
- each shot's shot size / camera position, start / path / end and subject action;
- at least one observable material, light or environmental response per shot;
- specific transition triggers and motion / shape hand-offs between shots;
- sync between the sound layer and on-screen events;
- when text is needed, ad copy units and `Typography Lock` bound to specific shots, with verbatim creative copy and on-brand rendering instructions written into the H3 Prompt; no post-text notes. When explicitly text-free, record `copy_mode: none`.
- visual quality language derived from mechanism analysis of the current reference / brief, written into the corresponding imagery, light and material, camera movement or transitions, rather than isolated keywords.

If the final Prompt is reduced to "style adjectives + product slowly rotating + a few close-ups," or contains any abbreviation / placeholder / "same as above," backfill the missing fields before starting H3 generation. The fields are a quality floor, not a fixed storyboard template limiting the LLM's divergence.

## Long-Form Segmented Compile

- When single-generation capability is sufficient to fully carry the confirmed beats, generate at the full target duration; when not, split into ordered `sequence`s based on complete actions, transitions and stable hand-off states, with the number of calls subordinate to finished quality and continuity.
- Every sequence uses the same product anchor image, selected direction references and brand constraints; `sequence: 1` handles the opening, and the other sequences write only their local beats, without redefining brand / product identity or introducing new subjects without basis.
- In a multi-sequence film, `sequence: 1` must show physical, recognizable product identity or a verified anchor at sufficient frame share within the first 1.5 seconds, and keep it visible or clearly causally present through 3–4 seconds; reflections, silhouettes, phones, people or abstract light alone do not count as opening proof. Abstract atmosphere may only build as pressure after this physical proof.
- Independent sequences stay assemblable through shared product appearance, Logo position, packaging structure, light and color, camera direction and creative spine, and may be submitted concurrently; continuity-sensitive sequences use the previous segment's approved boundary frame or anchor only when the plan declares it, and keep their order.
- End each segment in a state that supports the confirmed edit or continuity hand-off; once complete, assemble the final cut in the approved shot order and transitions. Never trim, interpolate, loop or retime just to hit the target seconds; any failure or subject drift lists only the affected clip as a regeneration candidate, without rolling back the whole chain or submitting before the user re-authorizes.
- The H3 Prompt excludes standalone BGM and unconfirmed full-sentence subtitles, but must include the verbatim confirmed creative copy, `Typography Lock`, brand tone, perspective, material, occlusion and motion relationships, and render display typography directly at the generation stage; real Logos, wordmarks, packaging text and legal information keep only verified original content from input assets, with no post text compositing. Keep H3 native voiceover, ambience and action SFX per the confirmed sound plan; when ad copy, voiceover keywords or display typography packaging is needed, read [voice-keyword-typography.md](voice-keyword-typography.md). Standalone BGM may only be generated and mixed after user confirmation.

## Concurrent Batch Compile

When one request contains multiple video work items, first separate independent shots from continuity-dependent shots. Independent shots can run concurrently without consuming each other's outputs within the batch, staying continuous through the shared product anchor and brand direction lock; the execution window follows the current capability limit, and results still enter the final cut in the confirmed order.

- Independent sequences enter the concurrent batch only after all shared product / brand refs are ready; continuity-sensitive sequences are scheduled separately in dependency order.
- Extract and use preceding boundary frames only when the continuity plan explicitly requires it; never create serial dependencies for shots that could be independent.
- The executor fills slots on a sliding capability window; once results are saved, sort them by `sequence` and the confirmed edit plan; ask the user for additional confirmation only when a failure would change downstream continuity.

## Rhythm and Transitions

| Finished format | Event density | Primary transition mechanisms |
| --- | --- | --- |
| Premium brand end frame | 5–7 events | Transparent-medium occlusion, focus pull, material reveal, structural unfolding, end-frame deceleration; light sweeps only when the brand direction explicitly supports linear scanning |
| Material mood | 5–7 events | Slow liquid flow, water film, silk, refraction, macro focus shifts |
| New product launch reveal | 5–8 events | Reveal from darkness, structural unfolding, shape match, local refraction, progressive acceleration; scanning only for an explicit system-visual direction |
| Selling-point visual explainer | One event per selling point | Feature halos, ingredient flow, fine-line callouts, structural layer switches |
| Fast-paced social | 8–10 events | Foreground wipes, liquid wipe, packaging bounce, pattern flash cuts, impact hard cuts |

Transitions must be triggered naturally by product, material, ingredients, light, text or graphics. Motion curves follow the beat; fast cuts are short and decisive, and the final Hero end frame decelerates sharply and settles.

### Common Transition Semantics

- **Liquid occlusion**: liquid or a water film sweeps past the lens and reveals the next event from its texture.
- **Foreground wipe**: a product-related component, ingredient or package whips across the foreground to occlude.
- **Shape match**: the previous event's geometry precisely matches the product's contour, a component or a packaging pattern.
- **Structural unfolding**: product components disassemble along a clear axis, then reassemble into the complete structure in the next event.
- **Graphic impact**: one short title, color block or pattern lands on the beat as a memory point, and the product breaks through the information layer.
- **Material breath**: light, water film, silk, glass or out-of-focus highlights complete a soft transition.

## Text Memory Points

A mid-film memory point is not the same as fixed big flashy text:

- Premium end frames and material mood use a material climax, negative space or a very short brand phrase.
- New product reveals may use restrained spatial text or semi-transparent sans-serif type.
- Selling-point explainers use one short title, light callout or graphic symbol.
- Fast-paced social may use one big-type impact, but it must not cover the product's identifying face or generate extra random text.

The text packaging of a finished ad is decided by the LLM according to the current creative: copy can be embedded in real planes, transparent media, material surfaces, spatial volumes or camera paths, letting text participate in reveals, occlusion, match cuts and the Hero resolve; light bands may be used as a text carrier only if the brand direction explicitly supports linear scanning, otherwise not, and no single font, color, position or motion template is applied by default.

Exact Logos, packaging text, CTA and legal information keep only verified original content from input assets; never add text via OmniAiLab Canvas native compositing or other post steps. Creative copy and display typography are all completed by H3 at the video generation stage.

## Sound Direction

The music descriptions below serve only as rhythm or timbre inspiration; standalone BGM is generated only after user confirmation, and the final sound includes voiceover, ambience, action SFX and music per the confirmed plan.

- Food & beverage: beat-driven music, liquid / fizz / crunch sounds, packaging action sounds and a short brand sting.
- Skincare & fragrance: soft music, water drops, glass / water film, gentle fabric rustle and a restrained brand cue.
- Tech hardware: low-frequency pulses, metallic tactility, energy flow and precise cue tones; scanning only when the brand direction explicitly supports a linear system grammar.
- Lifestyle: natural ambience, soft touches and gentle background music.

Sound syncs with on-screen events. Voiceover is carried by video generation: when confirmed voiceover exists, write the exact copy, language, narrator identity and voice, tone and pace, and start/end times into the corresponding MiniMax H3 Prompt, generated in sync with picture, ambience and action sound; do not build a separate TTS or duplicate voiceover track. Standalone BGM follows the confirmed sound plan; if the user has not specified voiceover, propose a voiceover or pure sound-design option in creative confirmation rather than silently defaulting to no voiceover; when the user explicitly wants silence, generate no sound.

### Voice Continuity Lock (Multi-Segment Voiceover)

Multiple segments use the same Voice Continuity Lock:

- `narrator_identity`: the same language, perceived age, timbre, gender presentation and performance relationship;
- `recording_perspective`: the same mic distance, room reflections and near/far layering, with no sudden room change at segment boundaries;
- `delivery`: pace range, pauses, breath placement, stress and emotional arc; the voiceover is delivered in full, without turning every line into on-screen subtitles;
- `sequence_handoff`: each segment's exact opening / closing line, hand-off action and ambience tail; the earlier segment must not be cut off, and the later one must not repeat, self-introduce or change voice;
- `mix`: a stable loudness relationship of voiceover to ambience and action sound, prohibiting sudden ducking, clipping or an unconfirmed music bed between segments.

Each sequence's Prompt must fully expand this lock and the segment's exact voiceover fragment; after generation, check that voice, pace, breathing, loudness and sentence boundaries are continuous across segments. On failure, prepare a fix only for the affected voiceover / sequence, without rewriting product, shots, display type or other Prompt fields; submit only after obtaining new generation authorization.

### Generation Settings Stability Check

Before submission, compare model, duration, aspect ratio, reference assets, sound and other settings item by item against the current capability summary, and send only currently supported settings. If the model rejects a setting, remove it and resubmit automatically only when the system explicitly confirms the task was not accepted and no credits were charged; otherwise request generation authorization again first. The full compiled Prompt, duration intent, aspect ratio, sound, voiceover, copy and display typography fields must be preserved verbatim, never abbreviated or rewritten as a pretext.

## Pre-Generation Check

1. Is the product anchor image sufficient to lock identity, and are all reference asset roles clear?
2. Does the visual motif revolve around the product and one core selling point?
3. Does each event have only one primary change, with a clear transition mechanism?
4. Do product, packaging, Logo, labels, proportions and material stay consistent?
5. Is `Copy Lock` complete, is creative copy written verbatim into the H3 Prompt and rendered at generation, and do CTA / Logo / legal information come only from input assets with nothing added in post?
6. Is sound synced to action and beat, with no duplicate tracks?
7. Do the final two seconds return to a complete, clear, stable Hero end frame?
8. Do complexity, reference count and duration fit the current capability summary?
9. Has each `Typography Treatment Card` been expanded into its corresponding shot, and does it pass all four checks: verbatim accuracy, cross-frame stability, brand tie-in and full-read dwell?
10. Do sampled opening frames show the real product / verified anchor at sufficient frame share within 1.5 seconds, and is there no readable text outside the whitelist anywhere in the film?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
