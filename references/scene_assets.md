---
name: omniailab-scene-assets
description: P3 scene assets and environment color swatch standards.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# P3 Scene Assets and Environment Color Swatches

## 1. Stage Position and Goal
P3 comes after all characters and key props are confirmed, and before storyboard design. The goal is to turn the script's spaces into generatable, reusable set master references with continuous lighting, giving P4 storyboarding a stable environmental background.

## 2. Scene Extraction and List
Extract every scene that needs its own image from the script's spatial chain. First output a single unbatched production list:

| No. | Scene | Story function | Lighting state | Interaction with characters/props | Necessity | Current decision |
|---|---|---|---|---|---|---|
| S01 | [Scene name] | [Key plot points it's involved in] | [Day/night/light source/color temperature] | [What characters do here, which props they use] | [Required/Recommended/Text suffices] | Pending |

Selection criteria:
- Image required: main narrative spaces, recurring spaces, spaces with distinctive visual identity, spaces that carry an emotional turning point
- Text suffices: pass-through spaces, pure transitional spaces, completely dark spaces with no detail
- Different lighting states of the same space (day/night, lights on/off) count as separate set master references

Generate only after the creator confirms or edits. Once confirmed, the list is the sole production scope for this stage.

## 3. Set Master Reference Generation Standards
### 3.1 Format and Style
- Always use a **16:9 horizontal composition**, recommended 2048×1152 or the same ratio
- Live-action cinematic look; eliminate video game CG, concept art and illustration feel
- Empty set (no characters), but leave room for character blocking and movement
- Lighting must match the P1 creative baseline: light source direction, color temperature, exposure and contrast are all inherited

### 3.2 General Prompt Template
```text
Generate a cinematic scene concept image, 16:9 horizontal composition. [Scene name], [specific spatial description: architectural structure, materials, furniture, set dressing, walls, floor, ceiling].
Lighting: [key light direction and quality, e.g. cool white top light/natural side-window light/flickering fluorescent], color temperature [K value], exposure [underexposed/normal/overexposed], shadows [deep/with detail/crushed black], contrast [high/medium/low].
Color: dominant environment color [cool blue-gray/warm yellow/etc.], secondary color [specific], materials appear genuinely matte, no plastic highlights or HDR halos.
Atmosphere: [one-line mood description, e.g. empty and oppressive/warm and everyday/tense and suffocating].
Empty set, no people, no text, no watermark. Live-action cinematic look, shot-on-ARRI-Alexa feel, slight film grain, 16:9 horizontal composition.
```

### 3.3 Multi-State Scenes
When the same space has different lighting at different story stages, generate separate images and mark the state in the file name:
- `S01_Corridor_NormalLighting.png`
- `S01_Corridor_LightsFlickering.png`
- `S01_Corridor_TotalDarkness.png`

Downstream storyboards reference the set master for the corresponding state and must not mix them.

## 4. Environment Color Swatches
### 4.1 When to Generate
After all set master references are confirmed, extract an environment color swatch for each main scene. Swatches are not picked out of thin air; they are extracted as the dominant colors of the confirmed set masters.

### 4.2 Swatch Format
Output a 5-color swatch set for each scene:
1. Primary environment color (largest share)
2. Shadow color
3. Midtone color
4. Light source color
5. Accent color (props/signage/special light sources)

Present the swatch as a 16:9 horizontal color-strip image, labeling each color with its HEX value and share. Generate it with an image generation tool or code; do not rely on automatic color picking from the set master (calibrate manually when AI color picking is inaccurate).

### 4.3 Full-Film Color Consistency
After compiling all scene swatches, check whether the film's colors stay within the environment color strategy confirmed in P1. Scenes outside that range need to be regenerated or unified in the color grade.

## 5. Spatial Direction Chain
For each scene, mark:
- Entrance/exit directions
- Characters' main movement paths
- Main camera orientation
- Spatial connection to adjacent scenes (e.g. "the end of the corridor is the elevator lobby, and the elevator doors face the corridor")

Output a simple text description of directions; do not produce maps or floor plans. This information keeps spatial logic consistent during P4 storyboarding and prevents continuity errors like "the character exits to the left but enters from the right."

## 6. Scene and Character/Prop Interaction Points
For each scene, list:
- Characters' key actions and blocking in the scene
- Positions and states of key props in the scene
- Elements in the scene that characters can touch/move/destroy
- Lighting change triggers (e.g. "the character presses a button and the lights come on")

This information feeds directly into P4 storyboarding to ensure the actions in the storyboard are physically feasible in the scene.

## 7. OmniAiLab Scene Node Integration
- Upload set master images to the OmniAiLab asset library, using the naming convention `S01_SceneName_State.png`
- In P4 storyboard image nodes, upload the set master as the **background reference image**
- Write in the prompt: `Based on the scene environment in the reference image, keep the spatial structure, light direction and color consistent, and add the character at [blocking position]`
- When the scene and a character appear in the same shot, upload both the set master and the character confirmation draft as reference images
- OmniAiLab image nodes support up to 6 reference images, with priority: character confirmation draft > set master > prop master

## 8. Review
Check each scene:
- 16:9 horizontal composition, empty set with no people
- Lighting matches the P1 baseline (light source direction, color temperature, exposure)
- Clear spatial structure with room for character movement
- Realistic materials, no CG feel or plastic highlights
- Lighting differences across multi-state scenes are clear and plausible
- Swatch HEX values match the actual colors of the set master
- No logical contradictions in the spatial direction chain
- Interaction points match the script's actions

Once all scenes are confirmed, proceed to P4 storyboard design.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
