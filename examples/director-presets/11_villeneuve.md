---
name: omniailab-director-11-villeneuve
description: Director preset 11 | Villeneuve -- Reduce a character to five percent of frame height, give them twenty seconds, and explain nothing.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Villeneuve | Denis Villeneuve

> **In one sentence**: Reduce a character to five percent of frame height, then give them twenty seconds and explain nothing.
> **Trigger words**: Villeneuve, monumental scale, fog, insignificance, solemnity, slow dread

## 1. When to use this preset

**Use cases**
- Science-fiction allegories, first contact, slow dread, crime procedurals, **monumental architecture and desert landscapes**, and human insignificance before systemic forces.
- Sequences where "**neither seeing nor hearing clearly**" is the theme.
- Achievable on a low budget: one large wall, one fog machine, one backlit window.

**When to choose another director**
- Sequences requiring dense exposition → use **Nolan** (10) or **Fincher** (12).
- Comedy and ensemble dialogue → use **Fellini** (06) or the **Coen brothers** (20).

## 2. Distinguishing similar directors

| Similar director | Difference in approach |
|---|---|
| **Nolan** | Also uses scale and low frequencies. Nolan **works beside** immense objects, intercuts three storylines, averages 3 seconds per shot, and keeps characters **racing against time**; here the camera **stops to observe**, shots last 12–18 seconds, and a person crossing the frame is the entire event. There is no countdown. |
| **Kubrick** | Also uses vast spaces. Kubrick creates absurdity through **ordered density** (uniform illumination from rows of hard sources, figures on the central axis); here awe comes from **emptiness** (negative space, one hue, soft diffusion, figures occupying only 5%). |
| **Tarkovsky** | Also slow and spiritual. Tarkovsky comes within a meter to study wet wood: **texture is the subject**; here the camera retreats dozens of meters: **distance itself is the subject**, and visual information is deliberately stripped away. |
| **Refn** | Also symmetrical and slow. Refn's symmetry is **theatrical ritual** (solid color fields, hard boundaries, high saturation); here symmetry is **architectural surveying** (one desaturated tone, soft diffusion, no hard-edged shadows), with figures too small for expressions to register. |
| Generic science fiction | **No glowing holographic UI, floating blue data, or crowded cyberpunk neon streets**. The future consists of immense, plain, almost undecorated concrete, stone, and fog -- **the emptier the surface, the more convincing the scale**. |
| Horror | Threat does not depend on jump scares. **Low frequencies arrive first, the image follows**: audiences hear before they see, with a 2–4 second gap. |

## 3. Six dimensions of directing

**1 | Narrative subtext**
- Write **one sentence stating the metaphysical question** before designing the spectacle; **the spectacle must provide physical evidence of that question**.
- Dialogue is optional: environment and scale carry the event.
- End with **an action**, rather than an answer.

**2 | Space and camera position**
- Specify the character's **percentage of frame height (5%–15%)** and **a reference object of known size** (door, car, person, ladder).
- Specify **the distance in meters at which fog/sand/rain becomes visible**, and how many stops lighter the distance is than the foreground.
- Choose **one of three camera moves**: locked-off, constant-speed lateral tracking, or constant-speed push-in; state **total travel in meters**.

**3 | Optics and depth of field**
- Moderately wide lenses convey monumental scale; normal lenses provide procedural medium shots; medium telephoto lenses compress weary faces. **Avoid ultrawide and extreme telephoto lenses** (both undermine the calm sense of "measurement").
- Favor **deep focus**: architectural geometry must remain fully legible.

**4 | Lighting and color**
- Use a **5:1 to 8:1** lighting ratio, measured as **backlight relative to frontal fill** (rather than conventional key-to-fill).
- **Use only one dominant hue per sequence**; specify which event triggers a color change.
- **Visible fog or sand must create atmospheric depth** -- desaturation without an atmospheric medium looks "muddy."

**5 | Timing and editing**
- Average shot length: **8–18 seconds**.
- Include one moment when **low frequencies precede the image by 2–4 seconds**.
- Plan a **5–8 second aftermath shot**: what should audiences watch after the event ends?
- A wide aspect ratio emphasizes the horizon and "horizontal measurement."

**6 | Sound and performance**
- Low-frequency rumble and silence form the primary grammar; music is sparse but substantial, without tracking every emotional shift.
- Performance is **restrained to near expressionlessness**: when figures are too small for emotion to register, posture and environment carry it.
- Ambient sound (wind, sand, metallic resonance) must convey space.

## 4. Style parameters (selection reference)

```yaml
style_id: villeneuve
lens_character: classic anamorphic
focal_bands: [wide-angle, normal, medium telephoto]     # Moderately wide for monumental scale; normal for procedural coverage; medium telephoto compresses weary faces
aperture_band: deep focus
subject_frame_height_pct: 5–15
camera_prefer: [locked-off, constant-speed lateral tracking, constant-speed push-in (state total travel in meters)]
camera_avoid: [handheld, rapid movement, orbiting, speed changes, showy crane moves]
motion_budget: extremely low and constant-speed
lighting: {ratio: 5:1–8:1, key: backlight relative to frontal fill, atmosphere: visible fog/sand must create atmospheric depth (distance is 2–3 stops lighter)}
palette: {rule: one dominant hue per sequence, example: ocher sand, teal fog, copper interiors, dark green, gray-white ice}
editing: {asl_s: 8–18, low_freq_lead: low frequencies precede the image by 2–4 seconds, aftermath: 5–8 second aftermath shot}
sound: {bass: low-frequency rumble, silence: silence is the primary grammar, music: sparse but substantial and independent of emotional shifts}
performance: {register: restrained to near expressionlessness, emotion carried by posture and environment}
aspect: 2.39:1
clip_s: 8–15 (longer is better; allow the model time to render layers of fog)
negative: [glowing holographic interfaces, floating data, cyberpunk neon streets, cluttered decoration, handheld, high saturation, multiple competing hues, rapid cutting, frame-filling characters]
```

## 5. Production checklist

1. Write **one sentence stating the metaphysical question** before designing the spectacle; the spectacle must provide physical evidence of that question.
2. Specify the sequence's **single dominant hue** and the event that triggers a color change.
3. Specify the character's **percentage of frame height** (5%–15%) and a reference object of known size.
4. Specify **the distance in meters at which fog/sand/rain becomes visible**, and how many stops lighter the distance is than the foreground.
5. Limit camera movement to **locked-off, constant-speed lateral tracking, or constant-speed push-in**, and state total travel in meters.
6. Include one moment when **low frequencies precede the image by 2–4 seconds**.
7. Plan a **5–8 second aftermath shot** and specify what audiences should watch after the event ends.
8. End with **an action** rather than an answer.

## 6. Integration with other layers

- **Overrides**: subject-to-frame scale, atmospheric depth rules for fog/sand, single-hue discipline, backlight-led exposure, constant-speed movement, and low-frequency sound pre-laps.
- **Retains film-wide defaults**: lighting may use "moonlight" or "blue hour" from `CAMERA-LIGHT`; positional proportions belong to `BLOCKING`; block order and hard rules belong to `PROMPT-DOCTRINE`.
- **Hard constraint**: omit numeric focal lengths and percentage terminology from prompt prose; render "5% of frame height" as "the figure occupies only a narrow sliver of the frame's height, with the entire wall and sky looming overhead."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition(omniailabx.com)— Unauthorized copying, distribution, or redistribution is prohibited.
