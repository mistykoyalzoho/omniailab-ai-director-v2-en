---
name: omniailab-aesthetic-a05
description: A05 Michael Bay Style Hero Shot - Ready-to-use prompt - Shot-level recipe for protagonist reveals.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# A05 Michael Bay Style Hero Shot - Ready-to-use Prompt

**Applicable Scene Type**: Modern action / Protagonist reveal / Hero entrance / Urban blockbuster grand entry / Character highlight segment in brand films
**Nature**: **Shot-level recipe** - Can be overlaid with any film-wide aesthetic, applied only to the "entrance" shot without altering the film-wide lock.
**Recipe Details**: `references/aesthetic-recipes.md` → A05

> **Usage**: The first sentence contains a name anchor, which can be copied and used directly. If delivering externally according to P1 "Stable Mode", delete the name anchor and keep only the visual feature descriptions that follow.
> Aspect ratio is widescreen landscape; resolution, duration, and model name are configured exclusively in the platform UI and **do not enter the prompt body**.

## Call Points for the Two Types of Prompts (Read First)

This file contains two types of prompts, **corresponding to two different stages of the pipeline respectively; they must not be mixed**:

| This Section | Used For | How to Use |
|---|---|---|
| **Storyboard-level Image Prompt** (Image Generation) | **P4 First Frame Generation** | Serves as the **image prompt foundation** for the first frame of this shot: prepend the P1 "film-wide style lock" prefix, polish according to `LIRA SKILL.md`, and extract shapes according to `STYLE SKILL.md` (switch to its ten-section structure when precise image control is needed). **Do not skip the P1 prefix and use directly** |
| **Video Motion Prompt** (Video Generation) | **P5 Video Prompt** | Serves solely as **motion and camera movement reference material**: must go through `ACTING SKILL.md` (performance segment of this shot) → `EMOTION SKILL.md` (emotional layer) → `CINEDANCE SKILL.md` (compositing) to yield the final P5 prompt. **Direct copying and feeding of this section for generation is prohibited** |

> Image prompts are **static keyframe** phrasing (composition / lighting & color / material), containing no action tense or camera movement; video prompts are **action + camera movement** phrasing, containing no static composition parameters. Mixing them will simultaneously contaminate image and video outputs.

## Universal Prefix (Included in Every Prompt)

Onerous single-take long shot, Michael Bay style hero shot, classic tracking dolly shot, extreme low-angle aggressive upward shot at the start, camera set up almost flush with the ground, 70–200mm telephoto lens, cinematic teal and orange color grading, golden hour side-backlighting, rim lighting outlining, high contrast, film grain texture, 90s Hollywood action movie aesthetics, tense hero atmosphere.

## Storyboard-Level Image Prompt (Keyframe)

**01 Building Momentum (The moment before entrance)**
〈Universal Prefix〉 + A stooped East Asian male operative enters from the lower part of the frame, body not yet straightened, center of gravity pressed forward; rugged facial features, sharp and alert gaze, solemn and resolute expression; camera positioned close to the ground, using the ground as a foreground element to forcefully expand visual depth; background is San Francisco Victorian architecture street, light beige apartment buildings, street signs and shop signs interspersed, clear blue sky.

**02 Rising (Pose lock)**
〈Universal Prefix〉 + The same operative has straightened up, body leaning slightly into an alert posture, head slowly turning to scan the surroundings; he is steadily positioned on the upper-left of center at the left third-line intersection point, background architecture compressed behind him by the telephoto lens, creating an unsettling epic feel of "he stands still while the world revolves around him."

**03 Night Rain Variant**
〈Universal Prefix〉 + Urban street in night rain, wet and reflective road surface, neon signs compressed behind the figure by the telephoto lens; an operative in black slowly straightens up from the ground, rim lighting outlining his shoulder line and jawline, raindrops forming streaks in the side-backlighting, teal and orange color grading creating a temperature contrast with the damp, cold air.

## Video Motion Prompt

**Single Continuous Take (Full Version)**
〈Universal Prefix〉 + A stooped East Asian male operative slowly straightens up from the lower part of the frame and enters the scene; with the character as the center point, the camera **smoothly orbits counterclockwise** at a constant speed around the protagonist, the character's body leaning slightly into an alert posture while the head slowly turns to scan the surroundings, maintaining the character locked at the left third-line intersection point just left of center throughout the shot; background is San Francisco Victorian architecture street, light beige apartment buildings, street signs and shop signs interspersed, clear blue sky.

**Key Points (Cannot be omitted)**

- Camera **starting position is flush with the ground**, using the ground as foreground;
- Orbiting speed is **constant and nearly mechanical**, shot in a single continuous take without cuts throughout;
- Protagonist is **locked consistently at the left third-line intersection point left of center in the frame**;
- Telephoto lens compresses the background, key light is **golden hour side-backlighting + rim lighting**.

> Video prompts similarly begin with the visual features of the 〈Universal Prefix〉 (can be compressed into a style phrase according to the P5 structure), followed by action descriptions and camera movement descriptions.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
