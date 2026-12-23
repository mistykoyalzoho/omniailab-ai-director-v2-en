---
name: omniailab-director-03-kubrick
description: Director Preset 03 | Kubrick - Wide-angle one-point perspective, constant-speed tracking, making architecture more powerful than humans.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Kubrick | Stanley Kubrick

> **In a Nutshell**: Make architecture more powerful than humans—wide angles, one-point perspective, constant-speed tracking pushes humans into geometry.
> **Trigger Words**: Kubrick, cold, symmetrical, institutional, loss of rational control, ritualistic mise-en-scène.

## I. Applicability and Inapplicability

**Applicable**
- Psychological horror, sci-fi allegories, war satire, institutional and power mechanisms, out-of-control rationality, enclosed spaces.
- Scenes that require the audience to maintain **analytical distance** rather than emotional identification; ritualistic scenes where a sense of the absurd and solemnity coexist.
- Real or generated locations featuring **strong vanishing points** such as long corridors, halls, cabins, computer rooms, and barracks.

**Inapplicable (Use Instead)**
- When audience empathy for the protagonist is needed $\rightarrow$ Use **Spielberg** (01); when handheld immersion is needed $\rightarrow$ Use **Michael Mann** (19) or **Scorsese** (05).
- When gentle emotional transitions are needed $\rightarrow$ Use **Bergman** (07).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Fincher** | Equally cold and controlled, but the **background treatment is the exact opposite**: Fincher uses telephoto lenses to cut subjects out of the background into specimens, flattening the background into out-of-focus color blocks; here, a wide-angle one-point perspective is used **to press subjects into the architecture**, keeping the background fully sharp and dominant in compositional weight over the human. |
| **Villeneuve** | Villeneuve's colossal spaces create **awe and insignificance** (soft diffusion, fog creating depth gradients, humans occupying only 5% of the frame); the spaces here create **order and absurdity** (even illumination from rows of hard light sources, no gradients in the air, characters straddling the central axis), prompting the audience to analyze rather than look up in wonder. |
| Symmetrical Aesthetics (e.g., dollhouse-style flat composition) | That type of symmetry is flattened, shallow in depth, and based on lateral panning; here, **there must be a strong vanishing point and true depth**, with the camera tracking at a constant speed along the vanishing point axis, making depth itself a source of pressure. |
| Horror Film Darkness | Fear arises from **high illumination with nowhere to hide**: overall exposure is 2–3 stops brighter than conventional horror films, allowing the audience to see everything clearly yet remain uneasy. |
| Handheld Unease | Unease arises from the **camera remaining strictly static or moving in a strictly constant linear motion** while human behavior gradually becomes abnormal. Any jitter, acceleration, or deceleration will dissolve the style. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- First write a sentence stating "**what institution or machine this space represents**," followed by what the characters are doing within it.
- The audience is asked to **analyze**: close-ups are used to display characters freezing, mechanizing, or wearing out-of-place smiles, **not to make the audience feel sorry for them**.
- The ending is open and cold: offering neither reconciliation nor the satisfaction of punishment.

**2 | Space and Camera Placement**
- Mark the **screen coordinates of the vanishing point** for every shot; if it is not in the center, reposition the camera.
- Architecture is the secondary protagonist: corridors, cabins, and arrays of doors inherently bear down with oppression.
- Characters **straddle the central axis** rather than appearing shrunken; architecturally, the compositional weight outweighs the human.

**3 | Optics and Depth of Field**
- Wide angles create one-point perspective and slight facial distortion, causing the two walls of a corridor to converge within the frame; standard focal lengths are used only when a "normal" reference shot is needed, accounting for no more than one-fifth of the sequence.
- **Deep Focus**: The background must be completely sharp and clear—a blurred background cancels out this entire mechanism.

**4 | Light, Shadow, and Color**
- **Even illumination produced by rows of hard light sources**, with no volumetric light gradients in the air. The lighting ratio is relatively flat (approx. 2:1, scaling down to 1.5:1 at points of maximum pressure).
- Dominated by cold white, gray, and pure black; **each space is assigned a single saturated color block**, while walls and floors maintain low saturation.
- Check illumination: if the audience needs to squint to see the corners, **brighten by two stops**.

**5 | Time and Editing**
- Average shot length **12–40 seconds, rarely below 6 seconds**. Prolonged gazing is the primary grammar.
- Camera movement must be written in numerical values: direction, speed (approx. 0.1–0.25 meters/second), duration, and marked as **zero acceleration/deceleration**.
- Choose an action to **repeat 2–3 times within the sequence, modifying only one detail each time** (ritualistic repetition).
- End with **the exact same composition as the opening, changing only the content, not the camera position**.

**6 | Sound and Performance**
- Music **covers the sequence from head to tail**, without following the emotional fluctuations of the picture (it does not "underscore" emotion).
- Performance requires **restraint and mechanization**: overt emotion is suppressed, with abnormalities hidden in minute details.
- Ambient sound must be clean and spatially distinct (corridor echoes, low-frequency cabin hums).

## IV. Style Parameters (Selection Console)

```yaml
style_id: kubrick
lens_character: clinical sharp prime        # optical neutrality, controllable distortion
focal_bands: [ultra-wide, wide]           # standard focal length used only as "normal" reference, usage < 20%
aperture_band: deep focus
camera_prefer: [fixed, constant-speed tracking along vanishing point (0.1–0.25 m/s, zero acceleration)]
camera_avoid: [handheld, jitter, Dutch angle, variable speed, orbiting subject, unmotivated pan]
motion_budget: extremely low but constant
lighting: {ratio: 2:1 (1.5:1 at strongest points), style: evenly illuminated by rows of hard lights, gradient: no volumetric light gradient, exposure: 2-3 stops brighter than conventional horror}
palette: {dominant: cold white, gray, pure black, accent: one saturated color block per space, walls_floor: low saturation}
editing: {asl_s: 12–40 (rarely < 6), transitions: [hard cut], ending: same composition as opening with changed content}
sound: {music: covers entire sequence, uncoupled from emotional fluctuations, ambience: spatially distinct, clean}
performance: {register: restrained, mechanized, close_up: displaying frozen and inappropriate smiles}
aspect: 1.85:1 / 1.66:1 (avoid excessively wide aspect ratios, which weaken vertical architectural oppression)
clip_s: 8–12 (tracking shots require travel distance; shorter than 6 seconds hides constant speed); 12–40 seconds long gazes pieced together via continuous segments using identical parameters
negative: [handheld jitter, Dutch angle, wide-angle facial distortion, volumetric light fog, emotional score, shallow depth of field, rapid editing]
```

## V. Actionable Checklist

1. First write a sentence stating "**what institution or machine this space represents**," followed by what the characters are doing within it.
2. Mark the **screen coordinates of the vanishing point** for every shot; reposition the camera if it is not centered.
3. Write camera movements in numerical values: direction, speed, duration, and note **zero acceleration/deceleration**.
4. Check illumination: if corners require squinting to see, brighten by two stops.
5. Select an action and have it **repeated 2–3 times** within the sequence, modifying only one detail each time.
6. Assign a single **saturated color block** to each space, keeping walls and floors low in saturation.
7. Play music continuously from the start to the end of the sequence, unswayed by the emotional fluctuations of the visuals.
8. End with the exact same composition as the opening, changing only the content.

## VI. Integration with Other Layers

- **Takeover**: Camera positioning and vanishing point discipline, camera speed specifications, illumination and contrast strategy (high-illumination fear), long-gaze rhythm, ritualistic repetition, framing loop at the ending.
- **Maintain Global Defaults**: Lighting schemes can adopt the "fluorescent industrial feel" three-point lighting structure from `CAMERA-LIGHT`; positioning central axis discipline is handled by `BLOCKING`; block sequencing and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers or speed values in the prose body; "constant-speed tracking" must be written as "the camera maintains a constant speed moving along the corridor axis, with zero acceleration or deceleration throughout."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is strictly prohibited.
