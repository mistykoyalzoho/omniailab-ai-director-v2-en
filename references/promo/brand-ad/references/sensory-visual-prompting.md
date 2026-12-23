---
name: omniailab-promo-brand-ad-sensory-visual-prompting
description: "Synesthetic Visuals & Prompt Architecture Reference" — Brand Ad & TVC (Official) direction detail: read on demand only when brand-ad needs to expand a short brief into a more cinematic, executable visual concept and video Prompt.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Synesthetic Visuals & Prompt Architecture Reference

Read on demand only when `brand-ad` needs to expand a short brief into a more cinematic, executable visual concept and video Prompt. This card is a reference for creative ideation and Prompt QC, not a new user-visible route, Stage or fixed output template; final video fields, asset roles, model capabilities and sound rules remain governed by the main Skill and the selected route.

## Scope

- Suited to translating taste, touch, performance, emotion or brand attitude into visible environments, physical phenomena, material reactions or spatial metaphors.
- Suited to tasks where the brief is too abstract, where shot contrast needs to be built, or where a creative concept must be compiled into a shootable prompt.
- Does not replace route selection in `product-motion.md`, and does not force cinematic jargon into every ad; a simple single ad can still be generated directly.
- Does not rewrite the product, brand, audience, core selling point, approved copy, logo, packaging text or the user's explicit aspect ratio / duration.

## Creative Translation Method

1. **Strip to the core**: first state the product, core selling point, audience desire, implicit conflict and emotional end point.
2. **Visualize the selling point**: turn abstract selling points into concrete, visible environmental change, physical feedback, material detail or spatial relationships, rather than stopping at adjectives like "stunning / beautiful / premium".
3. **Dynamic narrative tension**: deliberately weigh contrasts such as small vs. large, stillness vs. motion, reality vs. fantasy, detail vs. whole, but keep only the one or two that serve the brand message.
4. **Shot development**: for each event, specify the subject's start point, action path, end point, camera movement, lighting change, material feedback, transition trigger and synced sound.
5. **Feasibility check**: confirm that subject identity, packaging structure, brand text, action direction, timing and sound rules do not conflict with one another.

## Principles for Visual Vocabulary

Choose a small number of descriptors from the directions below that genuinely serve the idea:

- Lens: macro probe lens, ultra-wide, shallow depth of field, tilt-shift or split-diopter, or other specific imaging methods.
- Camera movement: low-angle tracking, robotic-arm push-in, FPV fly-through, whip pan or focus pull, or other visible motion.
- Light and shadow: volumetric light, hard side-backlight, rim light, matte/flagged light or local reflections, or other explicit light-source relationships.
- Material and medium: paper fiber, packaging film, liquid, glass, metal, fabric, particles, film grain and other tactile evidence.

Do not pile up equipment names, lens models, grading presets or render parameters. They serve only as descriptive words in the Prompt and must not replace pre-execution capability checks or the product identity lock.

## Prompt Architecture Checklist

Before compiling a video Prompt, you may organize a complete description in this order:

```text
Subject and product facts + environment and spatial relationships + light, shadow and material + shot size and camera movement + subject action with start and end states + transition trigger + synced sound + what must be kept / must not be transferred
```

- Each segment highlights only one primary change; avoid asking a single Prompt for multiple competing climaxes.
- Facts from the product anchor image, logo, packaging and approved storyboard take priority; reference images only contribute the lighting, composition, material or mood already declared.
- Text, voiceover, CTA and end-card information are written in only when the user needs them or has approved them; do not invent promotional messages.
- Do not write execution-count requirements such as "generate N results" in the Prompt body; each final deliverable corresponds to one independent, executable description.
- When targeting H3, continue to follow the three-part Prompt, real reference order and native sound constraints in `product-h3-compile.md`.

## Director's Self-Check

- Is the core selling point expressed by one clear, visible physical or spatial event?
- Do the shots have enough contrast in shot size / motion vs. stillness, without sacrificing product legibility for showboating?
- Do the product and packaging keep the same identity and proportions before and after the action?
- Do light, material, sound and action all serve the emotional end point?
- Have the reference images' brand, characters, text, plot or specific composition been mistakenly carried over into the concept?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
