---
name: omniailab-director-19-michael-mann
description: Director Preset 19 | Michael Mann - The city at night is a cold-glowing plain, and someone who knows what they're doing stands in front of it.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
User Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Michael Mann

> **In a Nutshell**: The city at night is a cold-glowing plain; someone who knows what they are doing stands in front of it, and no one knows who he is.
> **Trigger Words**: Michael Mann, professional, night city, procedure, urban solitude, specialist

## I. Applicability & Non-Applicability

**Applicable**
- Subjects involving "**professionals facing professionals**" such as crime, heists, surveillance, law enforcement, smuggling, and cybersecurity.
- Sequences where you need to **turn procedures into drama**: assembly, reconnaissance, waiting, handover, exfiltration—each step has its own shot.
- Urban night exteriors: parking garages, under overpasses, airport perimeters, docks, late-night office buildings, exterior walkways of residential tower blocks.
- Moods requiring "**solitude = distance**": characters are always separated by 2–4 meters, a pane of glass, or an entire city.

**Non-Applicable (Use Instead)**
- Heartwarming family dramas → Use **Spielberg** (01).
- Crowded, noisy community narratives → Use **Scorsese** (05).

## II. Counter-Examples: Most Easily Confused Adjacent Directors

| Adjacent Director | Difference in Mechanism |
|---|---|
| **Fincher** | Also cold, also procedural, also restrained. Fincher locks down camera angles, using long lenses to turn people into specimens; the world is an engineered, enclosed interior, and the true protagonist is "**information**". Here, the lenses are wide, frequently handheld from inside moving vehicles, the light is **ready-made municipal light that no one designed**, and the protagonist is the "**job**"—hands, equipment, timing, a task being physically executed. **Fincher shoots who knows what; here, we shoot who can do what.** |
| **Refn** | Also neon nights. Refn's neon is stage lighting inside a sealed room, one color temperature per sequence, symmetrical and airtight. The light here is **authentic municipal light**—sodium-vapor orange, mercury-vapor teal, LED white, headlights, the distant skyline—**color temperatures mixed within the same frame**, and there is always a window in the room that reveals the horizon. |
| **Wong Kar-wai** | Also urban solitude and color. Wong presses people into blocked-off, narrow spaces, using step-printing to evoke longing. The solitude here is a **matter of scale**—a person is 200 meters away, the horizon is pressed at eye level, an entire sheet of glass separates him from the city; the image is crisp, cold, and **un-sentimental**. |
| **Scorsese** | Also criminal professionals. Scorsese's world is verbal, tribal, and morally clamorous; characters establish status through endless talking. Here, characters **barely speak**, work alone, **competence itself is characterization**, and a dialogue exchange rarely exceeds 6 lines. |
| **Kubrick** | Also procedure and order. Kubrick's spaces oppress people and institutions; the spaces here are **background and scale**—people are not oppressed, they are **isolated** (by glass, floors, distance). |
| Generic Cyberpunk | **Do not add neon signs out of thin air, do not make it rain city-wide, do not use default volumetric light fog.** Shoot things that actually exist, even ugly ones—fluorescent lights in parking garages, gas station canopies, empty office floors, overpass piers—**let them stay ugly.** |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- **Within the first 60 seconds of a character's introduction, have them execute a professional task correctly and without explanation.**
- Break down the action into **6–10 visible steps**, written as a sequential checklist, **assigning one shot per step**.
- Cut dialogue down to **under 6 lines**; transfer the deleted information to **actions and equipment**.

**2 | Space & Camera Placement**
- Ensure **a horizon or skyline appears in the background of every interior shot**; if not possible, move the camera deeper into the room.
- Push the subject down to **8%–15% of the frame height** (calculated by height, not width), leaving the rest to the glowing city.
- Characters are always separated by 2–4 meters, a layer of glass, or an entire city.

**3 | Optics & Depth of Field**
- **Wide angles** ensure interiors also have a skyline; standard lenses for two-shots; medium-telephoto only for procedural inserts (hands, tools, interfaces).
- Balanced depth of field: the layers of the city must be legible (this is the visual precondition for "solitude = distance").

**4 | Light, Shadow & Color**
- Night lighting ratio: **6:1 to 10:1**.
- **At least two color temperatures must clash in every frame**; **reject a unified white balance** during grading.
- **Write down the city name for every light source;** delete any light source whose name cannot be written down.
- Sodium-vapor orange, mercury-vapor teal, LED cyan-white, with black dominating.

**5 | Time & Editing**
- Average shot length: 3–8 seconds; procedural sequences edited by **step** (one shot per step).
- Record a **continuous low-frequency urban background hum**, and **specify the exact second the music cuts out**.
- Do not speed up waiting sequences: waiting itself is a manifestation of "professionalism."

**6 | Sound & Performance**
- **Urban noise as musical score**: traffic flow, air conditioning, metal resonance, distant sirens.
- Minimal dialogue; information resides in action.
- Performances are **professional, taciturn, and restrained**: emotions are not externalized, expressed instead through technique and focus.

## IV. Style Parameters (Selection Console)

```yaml
style_id: michael_mann
lens_character: Modern compact anamorphic
focal_bands: [ultra_wide, wide, standard, medium_telephoto]   # Wide angles keep skylines in interiors; standard for two-shots; medium-telephoto strictly for process inserts
aperture_band: balanced_depth_of_field
subject_frame_height_pct: 8–15
camera_prefer: [handheld (including from moving vehicles), tracking_lateral, static_observation]
camera_avoid: [locked_down_symmetry, telephoto_compression, calculated_camera_movement, theatrical_lighting]
motion_budget: medium
lighting: {ratio: night 6:1–10:1, source: authentic municipal light (sodium orange, mercury teal, LED cyan-white, headlights), mixing: at least two competing color temperatures per frame, reject unified white balance}
palette: {dominant: sodium orange, mercury teal, LED cyan-white, black}
editing: {asl_s: 3–8, process: one shot per step, music_cut: specify the exact second music cuts}
sound: {lead: continuous low-frequency urban drone, dialogue: <= 6 lines}
performance: {register: professional, taciturn, restrained; competence is characterization}
aspect: 2.39:1 / 1.85:1
clip_s: 3–6
negative: [arbitrary neon signs, city-wide rain, default volumetric fog, unified white balance, telephoto compression, stage lighting, heavy dialogue]
```

## V. Actionable Checklist

1. Within the first **60 seconds** of a character's introduction, have them execute a professional task correctly and without explanation.
2. Break down the action into **6–10 visible steps**, written as a sequential checklist, assigning one shot per step.
3. **Write down the city name** for every light source; delete any light source whose name cannot be written down.
4. Confirm that **at least two color temperatures are clashing in every frame**, and **reject a unified white balance** during color grading.
5. Ensure **a horizon or skyline appears in the background of every interior shot**; if impossible, move the camera deeper into the room.
6. Press the subject down to **8%–15% of the frame height**, leaving the rest to the glowing city.
7. Cut the dialogue of the scene **down to under 6 lines**, transferring deleted information to actions and equipment.
8. Record a **continuous low-frequency urban background hum**, and specify the exact second the music cuts out.

## VI. Integration with Other Layers

- **Takeover**: Step-by-step editing of professional procedures, municipal lighting and mixed color temperatures, subject frame occupancy, horizon composition, urban background noise strategy, taciturn performance.
- **Retain Film Defaults**: Lighting can draw from `CAMERA-LIGHT`'s "Neon Urban Night" + "Documentary Available Light"; asset systems for gear and hands handled by `ASSET-SYSTEM`; block sequences and ironclad doctrines by `PROMPT-DOCTRINE`.
- **Hard Constraints**: Do not write focal length numbers or percentages in the prose text; "occupies 8% of frame height" must be written as "the person occupies only a narrow band at the bottom of the frame, with the entire glowing city stretching out behind them."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or redistribution is strictly prohibited.
