---
name: omniailab-creative-baseline
description: P1 cinematography, color and sound creative baseline — the film-wide style lock and lighting standard.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# P1 Cinematography, Color and Sound Creative Baseline

## 1. Scope

The default medium is a **live-action photographic look**: characters, creatures, materials, light and physical feedback look as if a real camera shot them in a real space. **For animation / mixed-media projects, first determine the medium per `references/ANIMATION SKILL.md`** (realistic / stylized 3D / 2D / hybrid). When the project is determined to be animation, that declaration is the single medium standard for the whole film — film stock, live-action skin and practical light-source rules then **do not apply**, and the animation track's character design, brushwork, motion standard and lighting formula govern instead. If it is not determined to be animation, treat everything as realistic.

## 2. Derive from the Script

First determine genre/subgenre, period and region, degree of realism, emotional temperature, spatial scale, narrative pace and the main visual conflict, then choose the camera and sound systems. Never pick a favorite film first and force it onto the script.

## 3. Film References

- Default to 1 primary reference; add at most 1 supplementary reference when necessary.
- After each title, state exactly which dimension is borrowed: lighting, color palette, spatial pressure, scale, materials, atmosphere, performance distance or camera blocking.
- The primary reference sets the film's cinematographic mother tongue; the supplementary reference solves only 1 clearly defined dimension.
- When no accurate reference exists, use cinematographic language instead of forcing a title.
- References must be translated immediately into visible parameters; writing only "a certain director's vibe" is forbidden.
- **Propose first, lock later**: after reading the script and determining the genre, use the "script signal → aesthetic recommendation" matching table in `references/AESTHETICS SKILL.md` to propose 2–3 candidate aesthetic recipes (number + name + rationale + suggested placement + cost). Once the creator picks 1 primary (plus at most 1 supplementary), write the "film-wide style lock." Recipe parameters are in `aesthetic-recipes.md`; ready-made prompts are in `examples/aesthetics/`. If nothing matches, state explicitly "this film has no recipe-level aesthetic requirement" rather than forcing one.
- Prefer reference entries from the `D` library of the visual language library `references/STYLE SKILL.md` (D01–D14 are already expanded across four dimensions: composition and lensing / blocking and environment / light, color and materials / best for). After selecting, expand the four-dimensional traits into the "film-wide style lock"; when the degree of stylization needs controlling, tag the intensity with `S1–S3`, default `S2`.

## 4. Camera System Consistency

**Realistic projects** choose one of two (for **animation / mixed-media projects** see 4.B):

- Film acquisition: 35mm/16mm capture, a specific film stock and a matching lens system (take stocks from the `C` library of `references/STYLE SKILL.md`, i.e. `capture-films.md`, e.g. Kodak Vision3 50D/250D/200T/500T, Portra 160/400/800, CineStill 800T, Double-X).
- Digital acquisition: a specific digital cinema camera, sensor/highlight characteristics and lens system; when a film look is needed, write a film print emulation (take print stocks from the `R` library, i.e. `print-films.md`, e.g. Kodak 2383, Fujicolor 3513DI) rather than pretending to be physical film.

Never list a digital cinema camera alongside physical film capture. P1 locks the camera, lens family, aspect ratio and frame rate; it does not pre-write specific storyboard camera positions here.

### 4.B Visual System for Animation / Mixed-Media Projects

When the medium is determined to be animation, this section becomes the **visual system**; choose one of two:

- **Hand-drawn feel / 2D**: brushwork and paper texture, paint buildup and bleed, line weight and taper, and the difference in brushstroke density between background and foreground;
- **Stylized 3D**: surface cleanliness, crispness of volume transitions, where exaggerated proportions sit (face / ears / limbs), and whether outlines are present.

Mixed-media films **must specify separately** which route the characters take and which route the environments take, and write this into the "film-wide style lock" (see Section 2 of `references/ANIMATION SKILL.md` for how to split authority). **Lighting always follows the film-wide lighting formula in ANIMATION Section 3, reused verbatim in every shot and never rewritten per shot.** Aspect ratio and frame rate are decided by P1 as usual. **The motion standard follows the principles of animation (squash and stretch / anticipation / follow-through and overlapping action / arcs / exaggeration); physical correctness yields to expressive motion.**

## 5. Components of the Style Lock

Write one paragraph of natural language, organized with commas and semicolons, without plus-sign tags. Every phrase must change the visible result:

1. Capture medium: camera/film stock, lens family, aspect ratio, frame rate.
2. Lighting and exposure: practical sources, direction/diffusion, reflections, exposure, highlights and shadows.
3. Color and contrast: dominant environmental color, secondary colors, warm/cool, saturation, black level, midtones, skin-tone protection.
4. Image texture: grain, shadow noise, halation, sharpness, lens imperfections and print texture.
5. Atmosphere and materials: snow, rain, fog, dust, breath, and how skin, fabric, wood and metal take light.
6. Prohibited: digital cleanliness, video-game CG, plastic surfaces, oversharpening, HDR glow, unmotivated rim light.

Delete empty words that cannot be rendered directly or have no visible parameter, such as "premium feel," "cinematic feel," "weighty flow," "oppressive yet restrained."

## 6. Environmental Color Strategy

P1 only confirms the warm/cool relationship of the environment, exposure, black level, midtones, main environmental colors, allowed local accent colors, skin-tone protection and prohibited colors. Without a confirmed environment image, do not invent HEX values from text, and do not generate an environment color swatch image.

Character approval sheets inherit the film's realistic materials and design language but use neutral studio lighting, so the dramatic environmental color does not override the native colors of the characters, costumes and props.

## 7. Sound and Music Bible

Establish sound and music separately:

- Every scene should have ambience and synced action sound effects, but not every scene needs BGM.
- Ambience provides space; action sound effects sync to events; panting, groans of pain, crying, laughter and growls are non-verbal vocals.
- Lock each main character's timbre, accent, speaking rate, intonation and way of speaking under pressure, as the basis for later voice asset design.
- BGM only drives, reverses, connects, builds or releases emotion; it does not blanket the whole film by default.
- Lock the main instruments, rhythmic texture, low/mid/high frequency tendencies, core motif, dynamic range, use of silence and prohibited sounds; afterwards change only tempo, density, intensity and number of instruments within the same musical language.
- Prestige thrillers or dramas favor fewer instruments, less melody, more space; avoid high metallic "tinkling," unmotivated vocal harmonies, epic trailer brass and switching instruments every scene.

P1 delivers only sound and music principles; it does not generate audio, dry stems, BGM files or standalone music prompts.

## 8. P1 Delivery Order

1. Primary film reference and the specific dimensions borrowed.
2. Capture medium, camera/film stock, lens family, aspect ratio and frame rate.
3. One executable film-wide style lock.
4. Environmental color strategy.
5. Voice character baseline for the main characters.
6. Film-wide ambience principles and music bible.

Give only 1 complete recommendation, which the creator approves as a whole or flags conflicts in; do not make the user fill in a blank form, and do not dump several mutually exclusive options at once.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
