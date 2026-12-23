---
name: omniailab-aesthetic-a02
description: A02 Tsui Hark Jianghu out-of-control sandstorm ready-to-use prompt - Jianghu / sandstorm / fatal showdown.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A02 Tsui Hark Jianghu Out-of-Control Sandstorm · Ready-to-Use Prompt

**Applicable Genres**: Jianghu / Wuxia / Turbulent times / Sandstorm / Manhunt / Fatal showdown / Desert ambush / Black inn standoff
**Recipe Details**: `references/aesthetic-recipes.md` → A02

> **Usage**: The first sentence contains the film title anchor, which can be used as-is by copying it directly. If delivering externally according to P1 "Stable Mode", delete the film title anchor in the first sentence and retain only the visual characteristic description that follows.
> Aspect ratio is wide widescreen; resolution, duration, and model name must be set in the platform UI and **do not go into the prompt body**.

## Call Points for the Two Types of Prompts (Read First)

This file contains two types of prompts, which **correspond to two different stages of the pipeline and must not be mixed**:

| This Section | Used For | How to Use |
|---|---|---|
| **Storyboard-Level Image Prompts** (Image Generation) | **P4 First Frame Generation** | Acts as the **image prompt foundation** for the first frame of the shot: prepend the P1 "Full-Film Style Lock" prefix, refine according to `LIRA SKILL.md`, and extract shapes according to `STYLE SKILL.md` (switch to its ten-section structure when precise image control is needed). **Do not skip the P1 prefix and use directly** |
| **Video Motion Prompts** (Video Generation) | **P5 Video Prompts** | Serves solely as **motion and camera movement reference material**: must pass through `ACTING SKILL.md` (performance segment of this shot) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (compositing) to produce the final P5 prompt. **Direct copying and feeding of this section for generation is prohibited** |

> Image prompts are terminology for **static keyframes** (composition / lighting & color / texture) and contain no action tenses or camera movements; video prompts are terminology for **action + camera movement** and contain no static composition parameters. Mixing them will pollute both image and video output simultaneously.

## Universal Prefix (Included in Every Prompt)

A 1990s new-wave Wuxia film still, 35mm film still frame, shot on a 14mm ultra-wide-angle lens, extremely heavy high-speed film grain, the image carries a slight turbid feel from the bleach-bypass process, bleached and overexposed faded gritty wasteland color grading, intense backlight highlight blowout, dark areas and shadows feature distinct cold desaturated cyan-gray tones, perspective distortion brought by the extremely wide-angle lens, tilted and unstable composition, flying sand, dust, and smoke permeating the frame, sharp motion blur, a fatalistic and murderous atmosphere with extreme visual tension.

## Storyboard-Level Image Prompts

**01 Sand Ridge Charge (Extreme Extreme Wide Shot)**
〈Universal Prefix〉 + The continuous golden dunes on the horizon present razor-sharp edge lines, two warhorses galloping at extreme speed along the highest sand ridge; backlight pulls the riders and horses into tense black silhouettes, the warhorses kicking up two giant sand-dust trails tens of meters long that almost span across the entire frame like two golden whips lashing the skyline, high temperatures distorting the air.

**02 Showdown in the Eye of the Storm (Extreme Extreme Wide Shot)**
〈Universal Prefix〉 + An extremely huge, terrifying yellow sand tornado connecting heaven and earth rotates at high speed in the center of the frame, its interior filled with wood fragments and flags sucked into mid-air; within the narrowest gray eye of the storm with extremely low visibility, two figures intersect and swing long swords, each clash bursting with dazzling sparks.

**03 Leading a Horse at Sunset (Extreme Extreme Wide Shot)**
〈Universal Prefix〉 + Extremely huge continuous sand dunes presenting razor-sharp edge lines; a giant setting sun is wedged at the peak of the sand dunes, blinding backlight stretching the silhouette of a person leading a horse into an extremely slender form; the shaded side of the sand dune is deep pure black shadow, while the sunlit side features delicate sand grains shimmering with golden light, the light-shadow boundary line cutting across the entire frame like a sharp blade.

**04 In Front of the Black Inn (Medium Shot)**
〈Universal Prefix〉 + A dilapidated inn on the edge of the grand desert, a tattered tavern banner almost pulled straight by the gale wind, occupying the foreground and forcibly obstructing part of the line of sight; a swordsman stands in front of the door with his back to the camera, the long sword at his waist bearing obvious nicks, backlight compressing his silhouette into a tense black silhouette, surrounding sand and dust swirling.

## Video Motion Prompts

- **01 Sand Ridge Charge**: The camera closely follows the swooping warhorses from an extremely low perspective; every hoof hit triggers an avalanche-like collapse of a small area of the sand ridge; the giant sand-dust trail retreats rapidly in front of the camera.
- **02 Eye of the Storm Showdown**: The violent rotating airflow rolls forward with immense oppressive force; sucked-in debris and sand fly at high speed in a spiral shape; the camera rapidly orbits the outer edge of the storm eye, capturing the fatal battle of two figures caught in the crevices of natural might.
- **03 Leading a Horse at Sunset**: The fierce wind sweeps past the edges of the sand dunes like flowing water, blowing up a layer of fine sand resembling a golden mist; with every step the horse leader takes, the plump sand ridge edge collapses, and delicate sand streams silently slide into the deep shadows like a waterfall.
- **04 In Front of the Black Inn**: The tavern banner rolls violently and snaps loudly in the fierce wind; the swordsman remains motionless, his hem and sword tassel blown tight against his body by the wind before suddenly lifting up; sand and dust flow horizontally at high speed past the front of the camera along the ground.

> Video prompts also begin with the visual characteristics of the 〈Universal Prefix〉 (which can be compressed into stylistic phrases according to the P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
