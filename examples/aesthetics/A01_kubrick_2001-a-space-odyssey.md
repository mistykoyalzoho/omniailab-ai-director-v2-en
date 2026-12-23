---
name: omniailab-aesthetic-a01
description: A01 Kubrick-style space aesthetic - Ready-to-use prompts: Space / Megastructures / Oppressive Order.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A01 Kubrick's "2001: A Space Odyssey" - Ready-to-Use Prompts

**Applicable Scene Types**: Space / Spaceships / Megastructures / Corridors and Cabins / Oppressive Order / Surreal Interiors
**Recipe Details**: `references/aesthetic-recipes.md` → A01 (Three-step parameters and visual breakdown)

> **Usage**: The first sentence contains the film title anchor; copy directly to use. If delivering externally via P1 "Stable Mode", remove the film title anchor from the first sentence and keep only the subsequent visual characteristic descriptions.
> Aspect ratio is widescreen horizontal; resolution, duration, and model name must be set in the platform UI, **not in the prompt body**.

## Callout Points for the Two Types of Prompts (Read First)

This file contains two types of prompts, **corresponding to two different stages of the pipeline and must not be interchanged**:

| This Section | Used For | How to Use |
|---|---|---|
| **Shot-Level Image Prompts** (Image Generation) | **P4 First Frame Generation** | Acts as the **image prompt foundation** for the first frame of the shot: Preceded by the P1 "Full-Film Style Lock" prefix, refined according to `LIRA SKILL.md`, and shaped according to `STYLE SKILL.md` (switch to its ten-section structure when precise image control is needed). **Do not skip the P1 prefix and use directly** |
| **Video Motion Prompts** (Video Generation) | **P5 Video Prompts** | Serves solely as **reference material for motion and camera movement**: Must pass through `ACTING SKILL.md` (shot performance segment) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (composition) to produce the final P5 prompt. **Direct copying and feeding of this section for generation is prohibited** |

> Image prompts use **static keyframe** terminology (composition / lighting, color / materials) and contain no action tenses or camera movements; video prompts use **action + camera movement** terminology and contain no static compositional parameters. Mixing them will simultaneously contaminate image and video generation outputs.

## Universal Prefix (Included in Every Prompt)

A 70mm large-format film still in the style of "2001: A Space Odyssey", Super Panavision 70 large-format camera paired with a wide-angle lens, one-point perspective, 65mm Eastman color negative simulated texture, inorganic cold tones, low saturation, large-format clarity with natural physical weight and grain.

## Shot-Level Image Prompts

**01 Star Gate Passage (Astronaut POV)**
〈Universal Prefix〉 + Astronaut's point of view, outside the porthole are countless psychedelic colored light bands stretching at high speed in geometric radiation, red, blue, and yellow high-saturation colors violently intertwine against a deep space background, one-point perspective, utter silence of deep space.

**02 Wheel-Shaped Space Station**
〈Universal Prefix〉 + A gigantic wheel-shaped space station floating in Earth orbit and rotating slowly, pure white metal material, deep starry sky background, hard sci-fi realistic lighting and shadows, symmetrical geometric structure, grand narrative.

**03 Zero-Gravity Circular Corridor**
〈Universal Prefix〉 + Zero-gravity circular pure white corridor, retro-futuristic crew members wearing specialized boots walking, soft and uniform diffuse reflection lighting, surreal geometric composition, symmetrical structure extending to the vanishing point, serene atmosphere.

**04 Spherical EVA Pod and Tiny Human Figure**
〈Universal Prefix〉 + White spherical EVA pod extending a robotic arm, floating in the darkness of deep space, approaching a tiny human figure in a yellow spacesuit, high contrast, absolute silence and sense of oppression.

**05 Gas Giant and Bone Spaceship**
〈Universal Prefix〉 + A massive gas giant occupying most of the field of view, above glowing translucent ice crystal planetary rings, a slender, bone-like transport spaceship silently gliding; the spaceship appears like a drop in the ocean compared to the scale of the planet and rings, deep space megalophobia.

## Video Motion Prompts

- **Star Gate Passage**: Psychedelic colored light bands wildly stretch and recede to both sides of the frame at an extremely exaggerated speed, with the camera pushing forward infinitely accompanied by a heavy sense of turbulence.
- **Wheel-Shaped Space Station**: The giant wheel-shaped space station slowly rotates in Earth orbit, its pure white metal surface reflecting realistic light and shadow, with the camera panning slowly.
- **Zero-Gravity Corridor**: Crew members wearing specialized boots walk in the zero-gravity corridor, the diffuse reflection light of the pure white surroundings softly illuminating the area, with the camera steadily following.
- **EVA Pod Floating**: The white spherical EVA pod extends its robotic arm and floats in deep space, with the tiny yellow spacesuit figure slowly approaching, and the camera pushing in slightly.
- **Spaceship Gliding Past Rings**: The spaceship silently glides above the glowing ice crystal planetary rings, with the massive gas giant floating quietly in the background, and the camera panning slowly.

> Video prompts also begin with the visual characteristics of the 〈Universal Prefix〉 (can be compressed into a style phrase according to P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is prohibited.
