---
name: omniailab-aesthetic-a06
description: A06 Nolan-style restrained war epic - ready-to-use prompt - warfare, evacuation, insignificance of the crowd.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A06 Nolan's "Dunkirk" - Restrained War Epic Ready-to-Use Prompt

**Applicable Scene Types**: Warfare / Evacuation / Heavy historical themes / Insignificance of the crowd / Despairing and restrained ensemble scenes
**Recipe Details**: `references/aesthetic-recipes.md` → A06

> **Usage**: The first sentence contains the film title anchor and can be used directly as copied. If delivering externally according to P1 "Stable Mode", delete the film title anchor in the first sentence and retain only the visual characteristic descriptions that follow.
> Aspect ratio is wide widescreen; resolution, duration, and model name must all be set in the platform UI, **not in the prompt text itself**.
> **The source text for this recipe originally contained a long block of negative lists, which have all been rewritten into positive expressions according to this skill's standard** - negative lists must not enter the prompt.

## Call Points for the Two Types of Prompts (Read First)

This file contains two types of prompts, which **correspond to two different stages of the pipeline and must not be mixed**:

| This Section | Used For | How to Use |
|---|---|---|
| **Shot-Level Image Prompts** (Image Generation) | **P4 First Frame Generation** | Acts as the **image prompt foundation** for the first frame of the shot: prepend the P1 "Full-Film Style Lock" prefix, refine according to `LIRA SKILL.md`, and extract shapes according to `STYLE SKILL.md` (switch to its ten-segment structure when precise image control is needed). **Do not skip the P1 prefix and use directly** |
| **Video Motion Prompts** (Video Generation) | **P5 Video Prompt** | Serves only as **motion and camera movement reference material**: Must go through `ACTING SKILL.md` (acting segment for this shot) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (composition) to produce the final P5 prompt. **Copying and feeding this section directly for generation is prohibited** |

> Image prompts are terminology for **static keyframes** (composition / lighting and color / materials), containing no action tenses or camera movements; video prompts are terminology for **action + camera movement**, containing no static composition parameters. Mixing them will simultaneously pollute image and video outputs.

## Universal Prefix (Included in Every Prompt)

A cinematic still in the style of "Dunkirk", IMAX 70mm film simulation photography, teal and orange low-saturation color grading, oppressive and desolate desaturated texture, overcast diffused ambient light, naturalist strong contrast, delicate and organic film grain, melancholy and cold shadows, pale golden highlights, photochemical film texture, wide-angle spatial isolation, minimalist and solemn composition, deep depth of field, grand cinematic scale.

## Shot-Level Image Prompts

**01 Air Combat (Wide Angle)**
〈Universal Prefix〉 + In a rapid dive pursuit perspective, numerous fighter planes circle high in the sky on the left and right, intense air combat scene; tracer bullets cut through the gray-white sky leaving sharp trajectories; pilots suspended like tiny coordinate points among massive cloud layers.

**02 Beach Long Queue (Extreme Long Shot)**
〈Universal Prefix〉 + Tens of thousands of soldiers form a winding long queue on the beach, extending all the way to the gloomy gray horizon; no face is shown in close-up, the crowd compressed into dense and tiny coordinate points between the huge and indifferent heaven and earth.

**03 Breakwater Waiting (Long Shot)**
〈Universal Prefix〉 + Cold seawater laps against the wooden breakwater, which is crowded with soldiers waiting to board ships, wrapped in drenched military overcoats and facing away from the camera toward the gray-white sea surface; the white foam of the breaking waves and the desaturated uniforms form the only highlights.

**04 Civilian Boat Rescue (Medium Shot)**
〈Universal Prefix〉 + A small civilian wooden boat approaches the wreckage of a grounded ship, with civilians on board reaching out to pull up struggling soldiers in the water; the sea surface is cold and devoid of light, characters' faces shrouded in a layer of hopeless mist, the air filled with moisture.

## Video Motion Prompts

- **01 Air Combat**: Fighter planes circle and dogfight fiercely at high altitude, fuselage rapidly turning into a dive; tracer bullets fire continuously, cutting through the sky and leaving light trails; camera dives at high speed following the fighter planes while maintaining wide-angle spatial isolation.
- **02 Beach Long Queue**: People continuously join the end of the queue, the long line slowly crawling forward; ships on the horizon faintly float; camera pans horizontally at an extremely slow high angle across the entire queue.
- **03 Breakwater Waiting**: Waves beat rhythmically against the breakwater, stirring up white foam before receding; the crowd remains motionless, only the corners of their coats slightly lifted by the sea breeze; camera is fixed.
- **04 Boat Rescue**: The small boat bobs up and down in the surging waves, crew members reach out to pull people from the water, splashes fly; camera stays close to the water surface with slight shaking, maintaining the cold desaturated atmosphere.

> Video prompts also begin with the visual characteristics of the 〈Universal Prefix〉 (which can be compressed into style phrases according to the P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
