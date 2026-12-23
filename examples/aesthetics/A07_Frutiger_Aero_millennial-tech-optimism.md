---
name: omniailab-aesthetic-a07
description: A07 Frutiger Aero Millennial Tech Optimism - Ready-to-use Prompt - Y2K/Product & Packaging Scenes.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A07 Frutiger Aero Millennial Tech Optimism - Ready-to-Use Prompt

**Applicable Scene Types**: Y2K/Tech Optimism/Product Commercials/Crisp & Translucent Visuals/Y2K Theme/**Beverage, Food, Daily Chemical Packaging and Display Shots**
**Recipe Details**: `references/aesthetic-recipes.md` → A07

> **Usage**: Can be copied and used directly (Frutiger Aero is an era aesthetic name, not a person's name, no anchor point mode issues).
> Aspect ratio is widescreen horizontal (use vertical or square for product packaging); resolution, duration, and model name must all be set in the platform UI, **not in the prompt body**.

## Call Points for the Two Types of Prompts (Read First)

This file contains two types of prompts, **corresponding to two different stages of the pipeline, which must not be mixed**:

| This Section | Used For | How to Use |
|---|---|---|
| **Shot-Level Image Prompts** (Image Generation) | **P4 First Frame Generation** | Acts as the **image prompt foundation** for the first frame of this shot: Preceded by the P1 "Global Style Lock" prefix, refined according to `LIRA SKILL.md`, and styled according to `STYLE SKILL.md` (switch to its ten-segment structure when precise image control is needed). **Must not be used directly by skipping the P1 prefix** |
| **Video Motion Prompts** (Video Generation) | **P5 Video Prompt** | Serves only as **motion and camera movement reference material**: Must pass through `ACTING SKILL.md` (acting segment for this shot) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (composition) to produce the final P5 prompt. **Direct copying and feeding this section for generation is strictly prohibited** |

> Image prompts are **static keyframe** terminology (composition/lighting/color/material), containing no action tenses or camera movements; video prompts are **action + camera movement** terminology, containing no static composition parameters. Mixing them will pollute both image and video generation outputs.

## Universal Prefix (Included in Every Prompt)

An ultra-bright, pure Frutiger Aero aesthetic ultra-realistic photography, presenting an intensely clean atmosphere bathed in strong sunlight, ultra-high saturation colors, dominated by dazzling electronic azure skies and glowing fluorescent tender greens; blinding pure white natural sunlight bringing strong high-contrast shadows and dazzling highlight reflections; the image is filled with ultra-high reflectance textures: mirror-like liquid chromium, perfectly polished sterling silver, fully transparent glass water bubbles, and fluid jelly with extremely strong highlight reflections.

## Shot-Level Image Prompts

**01 Jelly Monitor and Goldfish**
<Universal Prefix> + A huge 2000s retro rounded-shape desktop computer monitor stands on an endless field of fluorescent green grass; the monitor casing is made of translucent lake blue jelly plastic, with real flowing water inside the screen, and several bright orange goldfish swimming leisurely inside; a gentle breeze blows, and a few crystal-clear, realistic water droplets splash on the screen surface; the sky is as clear as crystal, dotted with marshmallow-like white clouds. Atmosphere: Fresh and natural digital utopia.

**02 Eco-Supermarket**
<Universal Prefix> + In the center of a futuristic eco-supermarket, a huge cylindrical glass aquarium reaches straight to the ceiling, filled with lush green aquatic plants inside; shelves are streamlined, filled with ultra-transparent sky-blue jelly-textured beverage bottles; the ground is made of mirror-reflective white baked-paint material; a woman wearing a mid-2000s glossy polyurethane green windbreaker pushes a shopping cart made of fully transparent plastic. Atmosphere: Bright and sterile tech lifestyle.

**03 Underwater Maglev Train**
<Universal Prefix> + A fully transparent semi-cylindrical maglev train shuttles through an azure underwater tunnel; the carriage floor is covered with emerald natural turf, and passengers wear silver-coated metallic-textured nylon jackets from the early 2000s; transparent soap bubbles float in the air, and outside the carriage windows, schools of goldfish and tropical fish swim around coral reefs, with bright sunlight penetrating the seawater to refract colorful neon halos. Atmosphere: Pure and optimistic ecological futurism.

**04 Tech Seminar Hall**
<Universal Prefix> + A corporate tech seminar hall with terraced continuous smooth white plastic desks paired with mint green gel chairs; a speaker wearing a crisp white technical nylon suit stands in front of a transparent glass smart whiteboard; thousands of perfectly round transparent soap bubbles drift out from the ceiling vents.

**05 Beverage Product Shot (Vertical/Square - Adapted for F&B and FMCG Projects)**
<Universal Prefix> + A rounded transparent glass beverage bottle floats above the pure water surface of electronic blue, with the bottle label made of fluorescent tender green translucent gel material, and the liquid inside the bottle being high-saturation lake blue; the outer walls of the bottle are covered with condensed crystal-clear water droplets, and the water surface ripples with blinding white light caustic patterns; the background is an electronic azure sky as clear as crystal with marshmallow-like white clouds. Atmosphere: Sterile, aerobic, optimistic millennium future.

## Video Motion Prompts

- **01 Jelly Monitor**: The water inside the screen flows continuously, with goldfish swimming slowly within; a water droplet slides off the screen surface and falls into the grass; the camera slowly orbits the monitor.
- **02 Eco-Supermarket**: The aquatic plants inside the aquarium sway gently with the water current; bubbles continuously rise from the bottom of the water and burst; the camera pushes forward smoothly along the shelves.
- **03 Underwater Train**: The maglev train glides smoothly through the tunnel; fish schools and coral reefs pass by at a steady speed outside the carriage window; bubbles slowly float upward; the camera is locked to an interior cabin perspective.
- **04 Floating Soap Bubbles**: Thousands of transparent soap bubbles continuously drift out from the ceiling vents and slowly descend, refracting rainbow colors under strong light; the camera tilts up slowly.
- **05 Product Shot**: Ripples form on the water surface, with caustic patterns flowing across the bottle body; water droplets on the bottle wall slide down slowly; bubbles rise from underwater; the camera slowly pushes in toward the bottle label.

> Video prompts also start with the visual characteristics of the <Universal Prefix> (which can be compressed into style phrases according to the P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
