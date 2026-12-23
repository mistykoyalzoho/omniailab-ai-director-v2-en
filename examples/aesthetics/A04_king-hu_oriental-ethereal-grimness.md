---
name: omniailab-aesthetic-a04
description: A04 King Hu - Oriental Ethereal Grimness - Ready-to-use Prompts - Swordsman Standoff / Zen / Bamboo Forest.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A04 King Hu - Oriental Ethereal Grimness - Ready-to-use Prompts

**Applicable Scene Types**: Swordsman Standoff / Zen Scene / Bamboo Forest, Inn, Cliff / Ethereal Grimness / Wuxia Dramatic Scene
**Recipe Details**: `references/aesthetic-recipes.md` → A04

> **Usage**: The first sentence contains the name anchor, copy it directly to use. If delivering externally according to P1 "Stable Mode", remove the name anchor from the first sentence and keep only the visual feature description that follows.
> The aspect ratio is widescreen horizontal; resolution, duration, and model name must be set in the platform UI, **not in the prompt body**.

## Call Points of the Two Types of Prompts (Read First)

This file contains two types of prompts, **corresponding to two different stages of the pipeline respectively, and must not be mixed**:

| This Section | Used For | How to Use |
|---|---|---|
| **Shot-Level Image Prompts** (Image Generation) | **P4 First Frame Generation** | Used as the **image prompt basis** for the first frame of this shot: prepend P1 "Full Film Style Lock" prefix, polish according to `LIRA SKILL.md`, extract form according to `STYLE SKILL.md` (switch to its ten-segment structure when precise image control is required). **Must not skip the P1 prefix and use directly** |
| **Video Motion Prompts** (Video Generation) | **P5 Video Prompts** | Used only as **reference material for motion and camera movement**: Must go through `ACTING SKILL.md` (acting segment for this shot) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (composition) to produce the final P5 prompt. **Forbidden to copy this section directly for generation feeding** |

> Image prompts are terminology for **static keyframes** (composition / lighting & color / texture), containing no action tense or camera movement; video prompts are terminology for **action + camera movement**, containing no static composition parameters. Mixing them will pollute both image and video output.

## Universal Prefix (Included in Every Prompt)

A 70s wuxia film celluloid still, 35mm rough film simulation, coarse grain, low-saturation earth tones and cold cyan color grading; thick flowing mist permeates the frame; gale-force winds, the characters' oversized robes, cuffs, and cloaks violently billow and snap in the wind, presenting an extremely strong sense of dynamic movement and an unstable, turbulent atmosphere; strong backlight silhouette, archaic and grim.

## Shot-Level Image Prompts

**01 Female Swordsman (Medium Shot)**
〈Universal Prefix〉 + A medium shot of a stern female swordsman; she wears a weathered conical bamboo hat, dressed in plain coarse-cloth men's attire, with a sword slung on her back; she turns her head to stare coldly at the camera, her gaze resolute, with no expression on her face; the background is a blurry wilderness inn, with the foreground obscured by a blurred eaves overhang creating negative space.

**02 Cliff Duel (Extreme Wide Shot)**
〈Universal Prefix〉 + Two peerless martial arts masters dueling at the top of perilous, steep cliffs; they stand on a protruding rock, with a bottomless abyss and sea of clouds beneath their feet; the composition is extremely perilous, the figures appear tiny, emphasizing the vastness of heaven and earth and a sense of destiny.

**03 Gobi March (Extreme Wide Shot)**
〈Universal Prefix〉 + A vast and desolate Gobi desert, a sandstorm with extremely low visibility mixed with thick fog; a tiny scholar with a book basket on his back struggles forward, leaning his body forward to resist the gale; his ragged long robe and headscarf are almost pulled taut in the wind, surrounded by flying sand and stones.

**04 Deep Valley Seated Meditation (Wide Shot)**
〈Universal Prefix〉 + At the bottom of a gloomy deep valley, a huge waterfall rushes down stirring up water mist; a figure sits upright on a boulder with their back to the camera, wearing heavy dark-blue plant-dyed coarse-cloth wide robes; the canyon gale mixed with moisture blows his light-absorbing non-reflective robe tightly against his back, with the cuffs fluttering wildly in the wind.

**05 Fierce Sand Slash (Medium Shot)**
〈Universal Prefix〉 + In a desolate desert filled with flying sand, two swordsmen roar and slash at each other in the wind and sand; their period-authentic loose coarse-cloth robes have been eroded and tattered by the wind and sand, the hems of their robes violently rolling in the gale, backlighting pressing their silhouettes into outlines.

## Video Motion Prompts

- **01 Female Swordsman**: The character remains absolutely still, with only the ties at the brim of the bamboo hat and the hem of the robe continuously swaying in the wind; mist slowly flows across the foreground obstruction in the frame; camera is fixed.
- **02 Cliff Duel**: The sea of clouds slowly rolls beneath the feet, the robes and cloaks of the two characters billow violently; the gale blows gravel from the cliff edge down into the abyss; camera pans extremely slowly horizontally, keeping the figures tiny.
- **03 Gobi March**: The scholar leans forward struggling against the wind to take steps, his long robe and headscarf pulled straight by the wind; sand and dust flow at high speed at ground level; camera slowly follows and pans.
- **04 Deep Valley Seated Meditation**: The waterfall in the background continues to rush with mist permeating; the wide robe of the seated figure is blown tightly against his back by the canyon gale, cuffs fluttering wildly, yet the person remains motionless; camera is fixed.
- **05 Fierce Sand Slash**: The two slash at each other, the hems of their long robes rolling violently in the wind and sand; a sandstorm carrying flying sand sweeps horizontally across the left side of the frame; camera pans rapidly horizontally following the trajectory of the blades.

> Video prompts also start with the visual characteristics of the 〈Universal Prefix〉 (can be compressed into style phrases according to P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
