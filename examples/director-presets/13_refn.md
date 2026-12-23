---
name: omniailab-director-13-refn
description: Director Preset 13 | Refn - Locked camera, dead-center subject, let color perform the entire ritual for everyone.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Refn | Nicolas Winding Refn

> **In a Sentence**: Locked camera, dead-center subject, nothing moves—let color perform the entire ritual for everyone.
> **Trigger Words**: Refn, neon, symmetry, ritual, minimalism, stylized crime.

## I. Applicability & Inapplicability

**Applicable**
- Stylized crime, allegorical shorts, fashion thrillers, slow horror, religious or ritualistic spaces, passages where silent characters coexist with extreme aesthetics.
- **This language is exceptionally friendly to generative models**: No displacement, no complex blocking, single light source, single plane—there is an order of magnitude fewer places for things to go wrong than in other styles; you almost only need to keep the composition from collapsing.

**Inapplicable (Use Instead)**
- Narrative passages requiring cause-and-effect exposition, ensemble dialogue -> Use **Fincher** (12) or **Coen Brothers** (20).
- Plots relying on audience empathy -> Use **Spielberg** (01).

## II. Counter-Examples: Most Easily Confused Adjacent Directors

| Adjacent | Difference in Mechanism |
|---|---|
| **Wong Kar-wai** | Also neon night. Wong's style features subtle handheld, motion blur, off-center framing, with foreground elements always blocking the view; here, the **camera is locked, absolutely frontal and symmetric, with characters dead-center in the frame**, with not a single redundant object or obstruction in the frame. |
| **Fincher** | Also precisely controlled. Fincher's control **serves information delivery**, every frame must be readable; control here **serves the ritual**, a shot can provide zero information, giving only a pose and a pool of color. |
| **Villeneuve** | Also symmetrical, also slow. Villeneuve's symmetry is **architectural measurement** (single low saturation, soft diffusion, no hard edges); symmetry here is a **stage** (pure high saturation, lighting with hard boundaries, colors cutting directly into one another like an exhibition rather than a space). |
| **Kubrick** | Also centrally symmetrical. Kubrick relies on wide-angle single-point perspective **depth corridors** to create architectural oppression; here **there is no depth**, flattening the subject against a frontal wall like a painting. |
| Horror Films | No crescendo strings, no jump scares. Violence is **one-off, unannounced, occurring dead-center in the frame**, and immediately after **returns to the exact same static composition as before**. |
| Fashion Commercials | Commercials use slow motion to showcase texture; here, **stillness** is used to make the audience **wait in an unmoving frame until it becomes uncomfortable** (12+ seconds). |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Select an **allegorical theme** (desire/revenge/jealousy/self-destruction) and **prohibit writing any motivational backstory for it**.
- Provide only a **micro-action** (a single blink, turning the head, placing an object dead-center), leaving the rest to lighting changes.
- End by **holding on the pose**, with no explanation and no reaction shots.

**2 | Space & Camera**
- Find the **central axis** of the space, place the camera on it, at **90 degrees to the wall**.
- **No redundant objects or obstructions** in the frame—flattened, pressing the character against a frontal wall like a painting.
- Characters centered, postures symmetrical; the space resembles a display booth rather than a room.

**3 | Optics & Depth of Field**
- Medium-wide to shoot the room as a **stage**; standard lens for ritual medium shots; medium-telephoto for locked faces.
- **Avoid telephoto compression and wide-angle distortion**—both destroy the frontal flatness. (This is also why it is friendly to generative models: single plane, no compression required.)

**4 | Light & Color**
- Lighting ratio **8:1 to 12:1**; pure high saturation, **lighting with hard boundaries**, colors cutting directly into one another.
- Specify **two colors** and the **position of their dividing line within the frame**, pinning the dividing line **to an existing vertical edge** (e.g., left half magenta, right half electric blue, with the dividing line slightly right of the frame center, pressing precisely against the vertical edge of a doorframe).
- Color acts as "fill" rather than "illumination": like colored paper, not ambient light.

**5 | Time & Editing**
- Average shot length **10–25 seconds**; individual static shots held for **12+ seconds**, specifying that the audience should begin to feel **uncomfortable** during those 12 seconds.
- Camera basically unmoving; the only changes come from lighting and micro-actions.
- Violence or decisive acts: **unannounced, single-shot, occurring dead-center in the frame**, flanked before and after by **identical static compositions**.

**6 | Sound & Performance**
- **Synthesizer wall of sound** throughout; persistent low frequencies. Dialogue minimal or absent.
- Performance **hypnotically slow**: posture unmoving, with only subtle facial changes; characters are objectified as "objects to be watched."
- The contrast between sound and image is part of the grammar (the sound wall moves, the image does not).

## IV. Style Parameters (Selection Desk)

```yaml
style_id: refn
lens_character: Soft-focus prime
focal_bands: [Wide, Standard, Medium-Telephoto]     # Medium-wide shoots the room as a stage; standard for ritual medium shots; medium-telephoto for locked faces
aperture_band: Balanced depth of field
camera_height: Central axis, 90 degrees to the wall
camera_prefer: [Fully locked]
camera_avoid: [Handheld, Tracking, Push-in, Pan, Any camera movement]
motion_budget: Zero (only changes come from lighting and micro-actions)
lighting: {ratio: 8:1–12:1, style: Pure high saturation, hard boundaries, direct cuts, colour_rule: Two complementary colors (one hitting the subject, one hitting the wall), boundary: Dividing line pinned to an existing vertical edge within the frame}
palette: {dominant: Magenta, electric blue, saturation: High}
editing: {asl_s: 10–25, ritual_action: Design a repeatable ritual action and specify its occurrence count, violence: Unannounced, single-shot, dead-center in frame, identical framing before and after}
sound: {wall: Continuous synthesizer wall of sound, dialogue: Minimal or absent}
performance: {register: Hypnotically slow, unmoving posture, objectified characters}
aspect: 2.39:1
clip_s: 8–15
negative: [Handheld, Any camera movement, Foreground obstruction, Redundant objects, Depth perspective, Jump scares, Crescendo strings, Natural light, Multicolor mixing]
```

## V. Actionable Checklist

1. Select an **allegorical theme** (desire/revenge/jealousy/self-destruction) and **prohibit writing any motivational backstory for it**.
2. Find the **central axis** of the space, place the camera on it at 90 degrees to the wall.
3. Specify **two colors** and the **position of their dividing line within the frame**, pinning the dividing line to an existing vertical edge.
4. Design a **repeatable ritual action** and specify the number of times it occurs.
5. Set single-shot duration to **12+ seconds**, noting that the audience should begin to feel uncomfortable during this time.
6. Provide only **one micro-action**, leaving the rest to lighting changes.
7. Stage an act of violence or a decisive moment: **unannounced, single-shot, occurring dead-center in the frame**, flanked before and after by identical static compositions.
8. End by **holding on the pose**, with no explanation and no reaction shots.

## VI. Integration with Other Layers

- **Takeover**: Locked camera discipline, frontal flat composition, pure color hard boundaries and dividing line positions, ultra-long single shots, ritual action repetition, one-off treatment of violence.
- **Maintain Global Defaults**: Lighting can draw from `CAMERA-LIGHT`'s "Neon Urban Night" or "MV Theatrical Lighting"; positioning obeys this layer only on the item "Central axis framing"; block sequencing and ironclad rules belong to `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers in the body text; "pure color hard boundaries" must be written as "the left half of the frame is occupied by a dense field of magenta, the right half is electric blue, separated by a straight dividing line pressing precisely against the vertical edge of the doorframe."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
