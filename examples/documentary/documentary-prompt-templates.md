---
name: omniailab-documentary-templates
description: Ready-to-use documentary prompt templates including character turnaround, reference lookbook, scene, prop, color palette, first frame, and video - seven copy-pasteable Chinese templates.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Documentary · Ready-to-Use Prompt Templates

**How to Use**: Replace `[...]` with your project values. These seven templates are **ready-to-use finished products**. For rule sources, see `references/DOCUMENTARY SKILL.md`.

> **Usage Rules**: ① All image templates **must be preceded by P1 "Full-Film Style Lock"**; ② **Video templates must not be fed directly to video models**—they must first pass through `references/ACTING SKILL.md` (acting segments) and `references/EMOTION SKILL.md` (emotional premise and beats), and then be synthesized via `references/CINEDANCE SKILL.md`; ③ **Aspect ratio, resolution, frame rate, duration, and model name go into platform UI and data files only, never into the prompt text body**; ④ Once confirmed, the character turnaround serves as the unified anchor for all shots; **do not re-describe appearance in subsequent shots**.

---

## I. Character Turnaround (Establishing Cross-Shot Consistency Anchors)

Purpose: Character appearance baseline. Routing: Seedream 5.0. Vertical or horizontal arrangement is acceptable; this template uses horizontal.

```text
[Detailed character appearance description: perceived age, face shape, facial features, skin tone and texture, body type] + [Clothing and accessories: material, color, degree of wear] + [Hairstyle and hair texture]
+ Horizontal turnaround: front view / three-quarters side view / profile view, characters spaced equally and centered, full body fully in frame
+ Clean gray seamless studio background, soft and even top-side lighting, no drop shadows
+ Skin texture: visible pores, vellus hair, eyelashes, and stray hairs, realistic skin oiliness and fine lines
+ Documentary test-shot look, non-stylized processing, non-poster feel
```

**Four-View Version**: Change the view description to "front view / three-quarters side view / profile view / back view arranged horizontally", and note in the back view "displaying the back flow of the hairstyle, back structure of the clothing, and complete back silhouette".

---

## II. Character Reference Lookbook (Vertical, for Creator Verification)

Purpose: Independent asset output for manual verification of character appearance; **not automatically bound to storyboards**. Routing: Seedream 5.0.

```text
[Character appearance and identity description] + [Clothing details and materials] + [Hairstyle, accessories, personal belongings]
+ Layout: Vertical format. Upper section occupies one-third of the total height — two close-up facial shots side-by-side, left is front face, right is side face, capturing head and shoulders to show facial details, bone structure, hairstyle, and makeup look;
  Lower section occupies two-thirds of the total height — left is a close-up magnified front clothing display image, head cropped out of frame, character proportion noticeably larger than a standard full-body shot;
  Right is a complete back full-body shot in a standard standing pose
+ Lighting: Studio three-point lighting, key light on the immediate left, fill light on the immediate right, rim light in the rear-right
+ Background: Clean seamless gray studio background
+ Skin texture: Retains pores, vellus hair, eyelashes, and stray hairs; realistic skin layers
```

**Core Principle**: This is a **professional live-action character lookbook**, not a poster, not a promotional video.

---

## III. Scene Reference Image (No Characters, Pure Environment)

Routing: Flux. Used to establish location assets.

```text
[Location and geographical environment description: region, architectural materials, ground condition, surrounding objects] + [Time of day: early morning / noon / dusk / overcast / night]
+ [Lighting condition: natural light direction, color temperature, light and shadow layers] + [Air texture: dusty air / morning mist / dampness / hot haze / wind blowing (any of these)]
+ No characters in the frame, pure environmental observation perspective
+ Traces of life: realistic wear and tear from use, stacked items, living clutter, non-set design feel
+ Documentary photography feel: low saturation, high layering, soft highlights, shadow details retained
```

---

## IV. Prop Reference Image (Retaining Traces of Use)

Routing: Nano Banana Pro. Vertical format, clean gray seamless background.

```text
[Item name and purpose] + [Display composition: close-up / multi-angle / turnaround] + [Material and appearance details]
+ Real traces of use: wear, rust, fading, dents, repair marks
+ Clean gray studio seamless background
+ Lighting: Soft single-side natural light
+ Muted colors, soft contrast, subtle grain texture
+ Everyday realistic objects, not commercial product photography, not factory-fresh look
```

---

## V. Color Palette Reference Image (Pure 2D Flat)

Routing: image2.5 (strongest for text and layout). **This image is a design draft, not a photograph.**

```text
Pure two-dimensional flat color system diagram, resembling a design draft from a cinematic art color bible, not photography, not live-action shooting, no three-dimensional effects whatsoever within the frame
+ Top center title: Main title "[Project Name · Scene · Color System Name]" in near-black sans-serif font; subtitle "[Color temperament description] · [N] color system" in smaller light gray text
+ Middle horizontal arrangement of [N] color swatches, evenly spaced, identical solid color rectangles, no gradients, no shadows, no strokes
+ Two lines of text below each color swatch: first line HEX color value, second line functional label (e.g., Warm light / Skin midtones / Shadow base / Material color / Accent color)
+ Background: Low-saturation neutral solid color (off-white / grayish white / warm white / cool white), completely flat
```

**Color Value Source**: First extract 10–13 colors + functional labels from reference footage according to section 7 of `references/DOCUMENTARY SKILL.md`, then fill into this template.

---

## VI. First Frame Prompt (Decisive Moment)

Contains no camera movement or rhythm vocabulary. Preceded by P1 "Full-Film Style Lock" before use.

```text
[Main subject and subtle action: hand labor / back view / tidying tools / lighting a cigarette / looking out the window] + [Environment and air feel: dusty air / morning mist / dampness / wind blowing]
+ [Lighting condition: natural light direction and time of day, e.g., soft window light / overcast diffused light / golden hour side light]
+ [Camera language and shot size: medium shot / close-up / wide shot, telephoto observation, shallow depth of field]
+ [Color system and texture: low saturation, soft highlights, real skin tone, film stock emulation terms written according to specification]
+ [Core spirit keywords: humanist observational documentary, environmental portrait]
```

---

## VII. Video Prompt (Long-Take Observational Feel)

**Must first pass through ACTING → EMOTION, then be synthesized via CINEDANCE**; this template only provides documentary motion and rhythm specifications.

```text
[Extremely restrained camera movement: fixed camera / slight handheld breathing / extremely slow push-in / extremely slow pan (choose one of four)]
+ [Subject's continuous subtle action: action continuous from beginning to end, no cuts]
+ [Subtle changes in environment and lighting: moving cloud shadows, drifting cooking smoke, shifting light patches, floating dust]
+ [Color system: low saturation, cinematic documentary grading, real skin tone]
+ [Documentary rhythm: long take, slow pacing, no fast cuts, breathing space]
+ [Core spirit keywords: observational, unhurried, authentic presence]
```

**Forbidden**: Rotation, fast push-in/pull-out, drone flight, showy camera movement, cutting, beat-matched music rhythm.

---

## VIII. Audio Layer Specifications

- **Voiceover**: Timbre and speaking style locked by P1 voice bible (voice lock in `references/ASSET-SYSTEM SKILL.md`), reference tone established once, then reused segment by segment.
- **Music**: Minimalist instrumental / ambient soundscape; **no lyric-based music generated**.
- **Foley/Soundscape**: Market noise, wind, rain, street sounds, object sounds prioritized; music volume **lower than live sound**.
- **No forced audio-visual sync**, image and sound flow naturally on their own.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
