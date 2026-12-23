---
name: omniailab-visual-style-library
description: Visual Style Library — four vocabularies (director / photography / capture film / print film) plus style intensity (the D / P / C / R / S code system).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Visual Style Library (Director / Photography / Capture Film / Print Film)

Converts a user's natural-language image request into a single model-agnostic, ready-to-copy positive text-to-image prompt. Preserve the original intent, fill in visual information sensibly, and make every description serve one and the same image intent.

Visual style is carried by a searchable code system: `Dxx` director visual language, `Pxx` general photography style, `Cxx` capture film stock, `Rxx` print film style, `S1–S3` style intensity. The finished prompt expands codes into natural visual language; the codes themselves never appear in the prompt.

## Position and Boundaries in This Pipeline

This library is **LIRA's style-source layer**, responsible only for "which visual language to choose and how to land it in the image description".

- **Images only.** Text-to-image and image-editing prompts belong to this library; video prompts are handled by `CINEDANCE SKILL.md`, performance and emotion by `ACTING SKILL.md` / `EMOTION SKILL.md`. This library does not produce camera moves, timelines, first/last frames or segmented action.
- **Does not override P1.** The film's aspect ratio, frame rate, camera and lens family, and environmental color strategy are locked in P1; this library's aspect-ratio suggestions apply only to standalone image generation outside the pipeline.
- **Film and print stocks are always expressed as "emulation".** Write "Kodak 2383 cinema print look" or "35mm Kodak Vision3 500T film-emulation grain"; never describe it as shot on physical film, and never pair a digital camera with physical film (consistent with Section 4 of P1).
- **Aspect ratio and resolution stay out of the prompt body.** These are platform parameters set in the UI. Compositional wording ("wide landscape frame", "vertical full-body composition") is allowed; `16:9`, `--ar` and `4K` must not appear in the prose.
- **Director names are search tags only.** Default stable mode: the name is used only to locate the entry, and the finished prompt expands it into concrete visual language. Anchor mode ("inspired by a certain director's visual language") is used only when the user explicitly asks for it, and is off by default in external deliverables — it is in tension with the existing rule that "no real person's name appears in a prompt".
- **Static staging is a single-image concept.** It describes the spatial organization of the final frozen moment and is not mixed with CINEDANCE camera movement.
- **Does not handle aesthetic selection.** "Which cinematic aesthetic should this scene use" is proactively proposed and decided by `AESTHETICS SKILL.md`; this library only expands an already-chosen recipe/style into image parameters (recipe parameters in `aesthetic-recipes.md`, ready-made prompts in `examples/aesthetics/`).

## Workflow

1. Extract the subject, count, action, environment, era, style, color, aspect ratio and lens requirements the user explicitly gave, and treat them as top-priority constraints.
2. Determine the image type: character, product, scene, illustration, concept design or mixed.
3. Based on the image intent, fill in shot size, viewing angle, composition, spatial relationships, environmental layers, light and color, and materials.
4. Translate abstract feelings like "premium, stunning, lonely, romantic" into visible, shootable, renderable visual features.
5. Assemble the finished prompt in a fixed order:
   `Image type → Shot size and camera position → Composition → Subject → Action and expression → Spatial staging → Environmental layers → Light, shadow and color → Aesthetics and materials → Aspect ratio and quality`
6. Before output, verify character count, carried items, professional gear, brands, labels, text, key props and narrative events, ensuring all of these entities come from the user's input.
7. Output a single prompt at the highest level of completion directly.

## Completion Principles

- Fully preserve the user's explicit information; do not change character count, identity, core action, environment, era, props or narrative events.
- Carried items, professional gear, brands, labels, packaging text and IP elements are added only when the user explicitly mentions them.
- When character or product information is missing, add only the pose, basic form, materials and lighting needed to complete the image. For example, render "a lone traveler" as "a lone traveler in cold-weather clothing", and "perfume" as "an elegantly shaped clear glass perfume bottle".
- Emotion follows the user's own words; when no emotion is specified, use a natural expression consistent with the action and environment.
- Emotion and expression favor close shots; character action favors medium or full shots; product texture favors close-ups; environmental storytelling favors extreme wide shots.
- For a single subject, specify position and negative space; for two subjects, specify left/right, high/low, facing and eyelines; for multiple subjects, specify hierarchy, occlusion and depth order.
- Build spatial layers in the environment through foreground, midground and background.
- When aspect ratio is unspecified, characters and posters favor portrait, environments and narrative scenes favor landscape, and product still lifes choose square or portrait based on how they're displayed (within the pipeline, P1 governs aspect ratio).
- When two core requirements cannot both hold, ask only the single most critical question, and generate the finished prompt after confirmation.

## Static Spatial Staging

"Staging" here refers strictly to the static spatial organization within a single image:

- The subject's position in the left, center or right of frame, or upper/lower areas.
- Body orientation, head orientation and where the eyeline lands.
- Distance, relative height, hierarchy and occlusion between subjects.
- The content and depth order of foreground, midground and background.
- Action frozen at its most recognizable instant, showing the effect of forces on clothing, hair, liquids, smoke and dust.

Describe the final frozen moment in static image language, without adding video camera moves, timelines, first/last frames or segmented action.

## Visual Style System

Visual style consists of five code types:

- `Dxx`: director / cinematographer visual language, controlling composition, lensing, staging, lighting, color, setting, materials and post-production temperament. Read `director-styles.md` when a director style or style menu is needed.
- `Pxx`: general photography style. Read `photo-styles.md` when photography styles such as natural documentary, golden hour, commercial still life, beauty, hard flash, film noir, or Warm-Gold Imperial Banquet 01/02 are needed.
- `Cxx`: capture film emulation, controlling light-source bias, perceived latitude, grain, skin tones and base color response. Read `capture-films.md` when film emulation or a specific stock is needed.
- `Rxx`: cinema release / print film style, controlling final contrast, black level, highlights, color separation and theatrical-print texture. Read `print-films.md` when Kodak 2383, Fujifilm 3513 or a print style is needed.
- `S1–S3`: style intensity. `S1` is a light touch, `S2` balances content and style (default), `S3` makes style the dominant visual expression.

Combination rules:

- `Dxx` and `Pxx` serve as the primary visual language; by default choose one of them.
- `Cxx` and `Rxx` can be used independently or layered on top of the primary visual language.
- Code input such as `D01+C04+R01+S2` is supported; the finished prompt expands codes into natural visual language.
- When the user says "style menu" or "help me pick a style", offer up to three suitable combinations for the current image with brief reasons; output the finished prompt in standard format after the user chooses.
- For ordinary prompt conversion, complete the image directly from the user's intent without proactively showing the menu.

## Director Name Rules

- Stable mode by default: director or cinematographer names are used only to look up the corresponding preset, and the finished prompt converts the name into concrete composition, staging, light/color and material descriptions.
- When the user explicitly requests anchor mode, open the [Image type] block with "inspired by the visual language of a certain director / cinematographer", then continue with the full visual features.
- When the user explicitly specifies how names should appear, follow the user's request.
- Director presets control visual form only; subject, environment and events remain centered on the user's input.

## Conflict Handling

- First look for a static composition that satisfies all requirements at once.
- When two core requirements cannot coexist in the same image, ask one decisive question first and generate the finished prompt after confirmation.
- Combinations like "facial close-up while showing the full body" or "pure top-down while fully showing frontal facial features" are high-impact conflicts requiring confirmation.

## Output Format

Two modes; Mode A is the default.

**Mode A — Natural prose (default)**

Consistent with LIRA conventions: coherent prose, compact, no keyword stuffing, no capitalized blocks, length ≤1500 characters.

**Mode B — Ten-part structured (when precise image control is needed)**

Used for first frames, prop close-ups, product and menu images, and any other image requiring strictly defined composition and staging. Output in a fixed order:

`Image type → Shot size and camera position → Composition → Subject → Action and expression → Spatial staging → Environmental layers → Light, shadow and color → Aesthetics and materials → Aspect ratio and quality`

- Start directly with the prompt body, using short labels such as [Image type] and [Shot size and camera position] to separate modules.
- Join modules naturally with semicolons to form one complete prompt.
- [Aspect ratio and quality] states only compositional tendency and quality descriptions ("wide landscape frame, subject sharp, background with natural depth of field"), never ratio numbers or resolution.
- Length must still be controlled; don't let it bloat because of the modules.

Common requirements for both modes:

- Focus content on positive, visible, executable image description; do not use negative prompts.
- State facts in affirmative sentences, directly presenting the subjects, environment, materials and light actually visible in the image.
- Use English and general-purpose image-generation language.
- Provide only one version at the highest level of completion each time; do not explain the creative reasoning or offer alternatives.
- Do not append auto-completion notes, translations, reference-image notes, model names, samplers, weights or other model-specific parameters.
- Rewrite exclusionary requirements as positive outcomes such as "the image shows only...", "the background stays clean", "the subject stands alone in...".
- When the user asks for brevity, compress the wording while keeping subject, lens, composition, staging, environment, light/color, aesthetics and aspect ratio.
- When the user's request contains a key conflict, ask the single most critical question first, then output the finished prompt after confirmation.

## Examples

Input: `A rainy night, a girl waiting for the bus.`

Output (Mode B):

```text
[Image type] Cinematic urban character scene; [Shot size and camera position] Medium-long shot, eye-level angle; [Composition] Rule-of-thirds composition, the girl on the right side of frame, with space on the left reserved for the street and the direction the bus will arrive from; [Subject] A young girl waiting alone for the bus; [Action and expression] Standing quietly under the bus-stop sign, hands loosely drawn together, expression calm and focused; [Spatial staging] The girl faces the road, her eyeline toward the far left of frame; the foreground is rain-slicked pavement catching the light, the midground is the girl and the stop sign, the background is blurred city lights; [Environmental layers] Steady drizzle, puddles on the road reflecting light, distant buildings and car headlights softened by the curtain of rain; [Light, shadow and color] Cold blue rainy night as the dominant color, warm yellow shelter light from upper side illuminating her face and shoulders, creating a warm-cool contrast; [Aesthetics and materials] Realistic cinematic photographic texture, true-to-life wet fabric, skin and pavement reflections, restrained and refined; [Aspect ratio and quality] Wide landscape frame, high detail, subject sharp, background with natural depth of field.
```

Input: `D01+C04+R01+S2, a man waiting for someone outside a convenience store late at night.`

Output (Mode A): Expand D01's neon-city compositional bias, wet reflections and red-green-amber palette, layered with C04's tungsten balance and fine grain under mixed city light, and R01's rich blacks and clean color separation, at standard intensity, producing a coherent prose prompt. The codes themselves do not appear in the finished prompt.

## Call Points in This Pipeline

| Stage | Usage |
|---|---|
| P1 | Select primary film references from the D library, expand them into four-dimensional visual features, and write them into the "Film-Wide Style Lock" |
| P2 | Reference the locked D/P/C/R combination when generating character master boards and turnaround boards |
| P3 | Reference the locked D/P/C/R combination when generating set master boards |
| P4 | Reference the same combination when generating first frames; switch to Mode B when precise image control is needed |

The style menu is offered only when the user actively asks, with at most three combinations plus brief reasons; style intensity defaults to `S2`.

Film-wide / scene-wide aesthetics are proactively proposed by `AESTHETICS SKILL.md` in P1 and triggered again in P4; once chosen, this library still expands that recipe into D/P/C/R semantics and concrete image parameters.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
