---
name: omniailab-documentary
description: Documentary / Non-fiction Layer — workflow and standards for observational documentary imagery (real people and everyday life, natural-light logic, de-dramatization, cross-shot character consistency), with stage-by-stage integration into the main P0–P6 pipeline.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
User manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Documentary / Non-fiction Layer (Observational Documentary Workflow)

This layer turns "real people" and "ordinary people's lives" into an **executable documentary workflow**. It **replaces the content source and aesthetic standard**, not the main pipeline — **P0→P6 and all confirmation gates remain unchanged**; image generation, video generation, the asset system, prompt engineering and other film-grade methods **all continue to use the existing layers**, and everything runs inside **OmniAiLab**.

**It is not** a city promo template, does not serve grand landscape packaging, and does not turn documentaries into something with an AI look, an advertising look or an influencer look.

## 1. When to Activate (Trigger Criteria)

If any of the following occurs in the conversation, the project is classified as a **documentary / non-fiction project**, and the whole film follows this layer:

- Explicit mention of "documentary," "non-fiction," "factual," "observational," "humanist documentary," "oral history," or "real people";
- The subject is **real people and everyday life** (labor, craft, livelihoods, family, community, migration, festivals) rather than fictional drama;
- The creator asks for "no acting," "nothing staged," "nothing dramatized," or "like it was captured over a long embed."

Once classified: **first run one "documentary spec" confirmation between P0 and this layer** (see Section 3), then proceed through P0→P6 as usual; **the generation method for each shot is unchanged** — only the narrative principles, lighting standard and prompt vocabulary change.

> If the project is judged not to be documentary, this layer is not activated and everything follows the original pipeline. **Documentary standards must not be applied to narrative fiction, commercials or music videos.**

## 2. Positioning and Boundaries

| Dimension | What this layer specifies | Still determined by existing layers |
|---|---|---|
| Narrative | **Observe life, don't "shoot a story"**; de-dramatize | Script structure checks still go through `references/SCENE-ENGINE SKILL.md` (diagnose only, never rewrite scenes) |
| Aesthetics | Natural-light logic, low saturation with rich tonal range, imperfection allowed | Whole-film style lock is still finalized in P1, landing in the `C` / `R` libraries of `references/STYLE SKILL.md` |
| Assets | Continue the paired "text + image" assets and naming | `references/ASSET-SYSTEM SKILL.md` (`@char_` / `@loc_` / `@prop_` / `@staging_`) |
| Image and video prompts | Add documentary vocabulary and the three camera-movement tiers | Block order and iron rules of `references/PROMPT-DOCTRINE SKILL.md`; synthesis in `references/CINEDANCE SKILL.md` |
| Optics | Long-lens observation, shallow-focus candid capture | Field-of-view anchors and decision tree in `references/OPTICS SKILL.md` |
| Generation and assembly | Long takes first, breathing transitions | `references/omniailab_production.md` (P6) |

**Conflict priority**: When this layer conflicts with the main pipeline, **the main pipeline's P1 / P4 / P5 / P6 win**; this layer holds only within the scope it describes.

## 3. Documentary Spec (One Confirmation in P0)

After P0 and before P0A (or merged into the first confirmation gate of P0A), confirm a **documentary spec** with the creator that covers at least:

1. **Title**: Fits a humanist documentary tone; avoid commercial or flashy naming.
2. **Region**: Asia / Africa / Middle East / South America / Eastern Europe / Southeast Asia / island regions / developing regions (not metropolitan life settings).
3. **Subject core**: Must focus on **real people and everyday life**; reject city landscapes or grand spectacle as the protagonist.
4. **Aspect ratio and duration**: Prefer 16:9 landscape, or 2.35:1 widescreen; target runtime and use (festival screening / new media / brand humanist segment).
5. **Visual style**: Lock one and write it into the "whole-film style lock" — e.g., "the observational viewpoint of a photographer embedded long-term," "the selection quality of an international documentary film festival," "the observational style of streaming humanist documentaries," "humanist-geography observational imagery."
6. **Explicitly define "what it is not like"**: Not like AI-generated, not like a commercial, not heavily dramatic, not influencer style. **Write these four as positive statements in the style lock** ("only write what is there, not what to avoid").
7. **Image texture requirements**: Atmosphere (dust / water vapor / heat haze / humidity / wind), natural-light periods (morning light / dusk / overcast / window light), preserved imperfection (slight defocus, exposure fluctuation, real messiness).
8. **Authenticity statement**: Whether the people are real on-camera subjects, whether reference footage is used, and the source of dialogue and narration (location sound / post-recorded voiceover).

**Parameter standard (hard constraint)**: Aspect ratio, resolution, frame rate, duration and model names **go only into the platform UI and data files, never into the prompt body**.

## 4. Narrative and Storyboard Standards

### 4.1 Core Narrative Principles

- **Observe life rather than "shoot a story"**; the focus is presenting the real state of human life, not telling a complete story with a classic arc.
- **Always shoot people first, never the city first**; do not make the cityscape or grand landscapes the protagonist — reflect the culture and environment behind them through ordinary people's real lives.
- Images should look like **what a camera operator embedded long-term happened to observe**, not what a director deliberately arranged.
- Reference materials provided by the user **must be consistent with the text description** and must not contradict each other.

### 4.2 Priority Detail Actions

- **Labor**: Cooking, sewing, washing clothes, writing, manual work, mending, carrying.
- **Small everyday moments**: Lighting a cigarette, drinking tea, zoning out, looking out the window, tidying tools, soothing a child.

### 4.3 Regional Scene Library (Subject Reference)

- **Asia**: Early-morning breakfast stalls / chatting in old teahouses / bustling traditional markets / unspoiled fishing villages / beside old railways
- **Africa**: Homeward journeys in the dust at dusk / lively markets / running children / rainy-season daily life / traditional handcraft labor
- **South America**: Street music performances / old town quarters full of life / seaside daily life / street football / the bustle of night markets
- **Middle East**: Traditional markets pierced by sunlight / focused craftsmanship / devout moments of prayer / everyday life amid sand and dust

### 4.4 Shot Design

**Duration**: **6–12 seconds** per shot; **no shots shorter than 5 seconds**.

**Camera movement (three tiers; one type per storyboard shot)**:

1. Locked-off shot (preferred)
2. Subtle handheld breathing / slight drift
3. Extremely slow push-in or extremely slow lateral move

**Prohibited**: Rotation, fast push/pull, drone flight, showy camera moves, in-shot cuts.

**Every shot description must include three items**:

- **Scene**: Reference the scene element ID, state the time of day and lighting;
- **Subject action**: The **small action** the person is doing, focused on body and expression, **no dialogue**;
- **Camera language**: Shot size (close-up / medium / wide) + movement type + focus strategy.

**Composition tendency**: Favor hands at work, backs, small everyday actions; **avoid frontal, performative compositions**.

## 5. Image Texture and Lighting Assertions

- **Natural light first**: Morning light, dusk, overcast diffused light, side light from a window; **no sense of artificial fill light** (don't write a lighting plan — write "the light that was already there").
- **Atmosphere is mandatory**: Dust, water vapor, heat haze, humidity, light mist — pick one per shot and write it into the shot description.
- **Imperfection allowed**: Slight defocus, slight exposure fluctuation, brief pauses by the subject all add value.
- **Color system**: Low saturation, rich tonal range; soft highlights without clipping, shadows with detail rather than crushed blacks, true skin tones. Film stocks and print stocks are always expressed as **simulated** (`references/capture-films.md` / `references/print-films.md`); common landing points are cinema negatives in the `C` library and natural prints in the `R` library.

## 6. Reference Assets (P2 / P3)

**Before generating, scan the context first**: look for any assets already provided by the creator or previously generated that match the storyboard entries (character reference images, scene images, prop images, music). **Bind matches first; do not regenerate** — all binding follows the naming and "asset pre-gate" of `references/ASSET-SYSTEM SKILL.md`.

| Asset | Form and spec | Route |
|---|---|---|
| **Character turnaround** | Front / three-quarter / profile, arranged horizontally, clean gray seamless background; same layout for multiple people | **Seedream 5.0** (character consistency, character turnarounds) |
| **Character look-test reference board** | Portrait orientation; top ~1/3 height has two facial close-ups side by side (front on the left, profile on the right), bottom ~2/3 shows a close frontal costume view + a full-body back view in a standard stance | **Seedream 5.0** |
| **Scene reference image** | Landscape; **no people, pure environment**; strictly follows the documentary spec's light and atmospheric texture | **Flux** (location route) |
| **Prop reference image** | Portrait orientation; clean gray seamless background; **preserve real signs of use** (wear, rust, fading), avoid a brand-new factory look and commercial still-life feel | **Nano Banana Pro** (prop route) |
| **Color chart reference image** | Landscape; pure 2D flat graphic (see Section 7) | **image2.5** (strongest at layout and text) |

**Character consistency is a hard requirement**: Once confirmed, the turnaround is **the single anchor for all subsequent generation**; the look-test reference board is **output as a standalone asset for the creator to confirm and is not automatically bound to storyboard shots**. **Do not proceed to the next stage before confirmation.**

## 7. Color Chart Extraction and Color Chart Images

### 7.1 Extracting a Color System from Reference Images

When the creator uploads reference images and asks for a color chart:

- Provide only a **structured description**, with no subjective evaluation and no creative suggestions;
- Extract **10–13** core colors by default (reduce to 5 if necessary);
- For each color give an **approximate HEX value** and its **functional role in the frame**: warm light / skin midtone / shadow base / material color / accent color;
- Output order: ① environmental dominant and lighting colors → ② midtones and shadow colors → ③ material colors → ④ accent / special-function colors;
- Output as a **directly reusable structured list** for prompts and subsequent generation.

### 7.2 Color Chart Reference Image (Pure 2D Flat)

**Required structure**:

1. **Top-centered title**: Main title (project name · scene · color system name, near-black sans-serif) + subtitle (description of the color mood + `N color system`, smaller light-gray text);
2. **Horizontal swatches in the middle**: Evenly spaced, identical solid-color rectangles, **no gradients, no shadows, no outlines, no 3D effects**;
3. **Two lines below each swatch**: First line the HEX value, second line the functional label (e.g., "warm light," "skin midtone," "fabric highlight").

**Background**: A low-saturation neutral solid color (off-white / gray-white / warm white / cool white), completely flat.

**Prohibited**: Photographic rendering, paper texture, tabletops, depth of field, film grain, realistic materials, 3D rendering, swatch shadows, glossy surfaces, illustrative feel, physical mockups.

**This image is a design comp, not a photograph** — the prompt must state this as a positive assertion.

## 8. Prompt Standards

This layer only adds **documentary vocabulary and assertions**; block order, iron rules, positive locks and first-frame acceptance **all follow `references/PROMPT-DOCTRINE SKILL.md`**, and video prompts are synthesized by `references/CINEDANCE SKILL.md` (the performance layer still goes through ACTING first, and the emotion layer through EMOTION first). Ready-to-copy templates are in `examples/documentary/documentary-prompt-templates.md`.

### 8.1 First-Frame Prompts

**Core**: A still image capturing the "decisive moment," filmic color texture, real light and shadow, and atmosphere; **no camera-movement or pacing vocabulary at all**.

Formula: `[Subject and small action] + [Environment and atmosphere] + [Lighting state] + [Camera language and shot size] + [Color system and texture] + [Core spirit keywords]`

### 8.2 Video Prompts

**Core**: A sense of time flowing, extremely slow pacing and camera movement, small changes in the environment, the observational feel of a long take.

Formula: `[Extremely restrained camera movement] + [Subject's continuous small action] + [Small changes in environment and light] + [Color system] + [Documentary pacing] + [Core spirit keywords]`

### 8.3 Documentary Vocabulary (Mixed-language terms; usable alongside the existing block order)

- **Atmosphere**: dusty air / morning mist / dampness / wind blowing
- **Light**: natural light / soft window light / overcast diffused light
- **Color and texture**: low saturation / soft highlights / real skin tone / fine grain (film texture written per the `C` library's simulated standard)
- **Style references (positive, de-branded)**: long-form observational documentary / humanist still photography / environmental portrait

## 9. Model Standard (Unified on OmniAiLab)

| Purpose | Model |
|---|---|
| Character turnarounds / look-test reference boards (consistency) | **Seedream 5.0** |
| Scene reference images / location master plates | **Flux** |
| Prop reference images | **Nano Banana Pro** |
| Images with text and layout (color charts, title cards, caption cards) | **image2.5** |
| General image generation | **image2** |
| Image editing and refinement | **Nano Banana Pro** |
| Video (people and long-take observational feel) | **Seedance 2.5** |
| Video alternatives / test runs | **Wan 2.6 / Seedance 2.0 Fast** |
| Narration | Use the voice locked in the P1 sound bible, via the **voice lock** and single-reference re-dubbing in `references/ASSET-SYSTEM SKILL.md` |
| Music track | Executed in the P6 audio layer; **minimal instrumental / ambient soundscape**, no music with lyrics |

> **Do not introduce model names from other platforms**; this table is consistent with the main pipeline's "model standard" table and must not be mixed.

## 10. Pause Points and Failure Handling

The confirmation gates at the end of each main-pipeline stage **remain in force**; documentary projects place **extra emphasis on never skipping** these five points:

1. After the storyboard is complete → wait for creator confirmation;
2. After the character reference board is confirmed → wait for creator confirmation;
3. After first frames are complete → wait for creator confirmation;
4. After video generation is complete → wait for creator confirmation;
5. After audio generation is complete → wait for creator confirmation.

**Never run the whole pipeline in one go.** If a step has paused for confirmation, **do not move past the pause point**.

**Handling generation failures**: First **retry within the same model**; **do not automatically switch video models**. If retries still fail, stop and tell the creator truthfully; they decide whether to change models or revise the shot.

## 11. Assembly and Sound

- Follow main-pipeline P6 (`references/omniailab_production.md`): **long takes first**, preserving a complete sense of time flowing.
- Shots may transition via **0.5–1 seconds of black or sound continuity** to create a sense of breathing.
- **Prohibited**: Fast cutting, cutting to the beat, VFX transitions, short-video-style aggressive pacing.
- **Sound–picture relationship**: Where a music track exists, its level stays **below location sound** and doesn't compete with the picture; **no forced audio-visual sync** — picture and sound each flow naturally.
- Location sound first: market noise, wind, rain, street sound, sounds of objects.

## 12. Stage Integration (Authoritative Mapping)

| Main-pipeline stage | What this layer does | Layers invoked as usual |
|---|---|---|
| **P0** (incl. documentary spec) | Once classified as documentary, first confirm the eight documentary spec items from Section 3, then proceed to P0A | — |
| **P0A** | Script / subject analysis follows the documentary standard: "person — livelihood — environment — time of day" as the main axis of analysis | `references/story_bible.md`, `references/emotion_curve.md` |
| **P1** | The whole-film style lock includes: observational style statement, natural-light logic, low saturation with rich tonal range, atmosphere assertions, positive phrasing of the documentary "what it is not like" | `references/creative_baseline.md`, `references/STYLE SKILL.md` (`C` / `R` libraries), `references/PROMPT-DOCTRINE SKILL.md` |
| **P2 / P3** | Build turnarounds and look-test reference boards, scene and prop reference images; bind uploaded materials first rather than regenerating | `references/character_assets.md`, `references/prop_assets.md`, `references/scene_assets.md`, `references/ASSET-SYSTEM SKILL.md` |
| **P4** | Observational storyboard (6–12 seconds, three movement tiers, three required items, atmosphere mandatory) + first-frame generation; images containing text prefer `image2.5`; multi-person shots go through `references/BLOCKING SKILL.md` first | `references/storyboard.md`, `references/OPTICS SKILL.md`, `references/LIRA SKILL.md` |
| **P5** | Add documentary vocabulary into the existing block order; performance handled by ACTING and emotion by EMOTION before CINEDANCE synthesis | `references/video_prompts.md`, `references/CINEDANCE SKILL.md`, `references/ACTING SKILL.md`, `references/EMOTION SKILL.md` |
| **P6** | Long-take-first assembly, breathing transitions, location sound vs. music track relationship, unified documentary color grade | `references/omniailab_production.md` |

## 13. Pre-Delivery QC (Documentary-Specific)

- [ ] All eight documentary spec items are in place, and "what it is not like" has been rewritten as positive statements;
- [ ] All shots use **natural light**, with **no sense of artificial fill light**;
- [ ] **Every shot specifies atmosphere** (any of dust / water vapor / heat haze / humidity / light mist);
- [ ] Every shot is 6–12 seconds, with **none shorter than 5 seconds**;
- [ ] Each shot uses only one camera movement, within the three tiers; **no rotation / fast push-pull / drone / showy moves / in-shot cuts**;
- [ ] The storyboard has no dialogue and no frontal, performative compositions;
- [ ] Characters are consistent across shots, with the consistency anchor coming from the confirmed turnaround;
- [ ] Any color chart is pure 2D flat, with HEX values and functional labels, and no photographic feel;
- [ ] Parameters (aspect ratio / resolution / frame rate / duration / model names) **have not entered the prompt body**;
- [ ] All five pause points were genuinely observed;
- [ ] The whole film has **no fast cutting, no cutting to the beat, no VFX transitions**; music level stays below location sound.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
