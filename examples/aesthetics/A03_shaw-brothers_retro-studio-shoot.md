---
name: omniailab-aesthetic-a03
description: A03 Shaw Brothers Retro Studio Shoot - Ready-to-use prompts: Sects / Master and Apprentice / Retro Wuxia.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A03 Shaw Brothers Retro Studio Shoot - Ready-to-Use Prompts

**Applicable Scene Types**: Sects / Master and Apprentice / Retro Wuxia / Ritual Scenes / Martial Arts Training Grounds / Zen Chambers / Classical scenes requiring a "studio-shot feel"
**Recipe Details**: `references/aesthetic-recipes.md` → A03

> **Usage**: The first sentence contains the studio anchor and can be copied directly. If delivering externally using P1 "Stable Mode", omit the studio anchor in the first sentence and retain only the visual characteristic descriptions that follow.
> Aspect ratio is widescreen landscape; resolution, duration, and model name must be configured in the platform UI and **should not be included in the prompt text body**.

## Call Points for the Two Types of Prompts (Read First)

This file contains two types of prompts, **corresponding to two different stages of the pipeline and must not be mixed**:

| This Section | Used For | How to Use |
|---|---|---|
| **Storyboard-Level Image Prompts** (Image Generation) | **P4 First-Frame Generation** | Serves as the **image prompt foundation** for the first frame of this shot: prepend the P1 "Whole-Film Style Lock" prefix, polish according to `LIRA SKILL.md`, and adopt the shape according to `STYLE SKILL.md` (switch to its ten-segment structure when precise image control is needed). **Do not skip the P1 prefix and use directly** |
| **Video Motion Prompts** (Video Generation) | **P5 Video Prompts** | Serves solely as **reference material for motion and camera movement**: must pass through `ACTING SKILL.md` (acting segment for this shot) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (composition) to produce the final P5 prompt. **Directly copying and feeding this section into generation is prohibited** |

> Image prompts use **static keyframe** terminology (composition / lighting, color / materials), containing no action tenses or camera movements; video prompts use **action + camera movement** terminology, containing no static composition parameters. Mixing them will simultaneously pollute image and video outputs.

## Universal Prefix (Included in Every Prompt)

A film still from a 1970s Hong Kong Wuxia studio movie, featuring an overall rich, yellowed tungsten warm color palette, with glossy textures on characters' faces and clothing highlights; Eastman color 35mm film simulation, extremely high saturation of rich colors; model-opera high-key hard lighting, eliminating shadow areas in dark parts; clothing materials are highly reflective glossy surfaces (a mix of rough cotton-linen and glossy satin), strictly following traditional Ming Dynasty costume construction and style, traditional wide robes and large sleeves, belted with fabric sashes; exaggerated visual impact, retro Hong Kong Wuxia movie industrial texture.

## Storyboard-Level Image Prompts

**01 Handstand by the Pool**
<Universal Prefix> + Beside a waterfall pool, an shirtless apprentice is doing a handstand on the edge of a huge water vat; the apprentice's entire body muscles are tensed to maintain an absolute handstand, with sweat dripping in straight lines down his rigid arms; generic non-professional face character.

**02 Rope Dart Wrapping Around the Post**
<Universal Prefix> + On a canyon wooden bridge, an assassin throws a rope dart to wrap around a wooden post ahead; the rope dart flies out in a completely straight trajectory and tightly wraps around the post, and the assassin pulls the rope taut with force; generic non-professional face character.

**03 Meditation in the Zen Chamber**
<Universal Prefix> + In front of the Buddha statue in the Zen chamber, the abbot is sitting cross-legged in meditation; the abbot sits straight with eyes tightly closed, stage makeup and sweat beads slowly sliding down his face; generic non-professional face character.

**04 Martial Arts Training Ground Array**
<Universal Prefix> + On the martial arts training ground, two rows of martial arts disciples line up in a neat formation; the two rows of disciples simultaneously execute powerful yet disconnected Shaolin Long Fist, with high-key hard lighting pressing oily reflections onto the illuminated surfaces.

## Video Motion Prompts

- **01 Handstand by the Pool**: The apprentice remains absolutely still suspended at the edge of the water vat, muscles tensed, with sweat beads sliding down his arms in a straight line and falling into the pool water; camera pushes in very slowly.
- **02 Rope Dart Wrapping Around the Post**: The rope dart flies out in a straight linear trajectory and tightly wraps around the wooden post, then is jerked taut and pulled into a straight line; camera pans following the direction of the rope dart's movement.
- **03 Meditation in the Zen Chamber**: The abbot sits cross-legged and motionless, stage makeup and sweat beads slowly sliding down his face; camera is static, with only incense smoke rising slowly.
- **04 Martial Arts Training Ground Array**: Two rows of disciples neatly strike punches in unison, movements powerful and unified; camera maintains a horizontal pan, sweeping across the entire array of formations.

> Video prompts also begin with the visual characteristics of the <Universal Prefix> (which can be compressed into a style phrase according to P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) - Unauthorized copying, dissemination, or secondary distribution is prohibited.
