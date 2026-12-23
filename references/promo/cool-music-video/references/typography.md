---
name: omniailab-promo-cool-music-video-typography
description: "Retro trend collage font reference"—— Cool music video (15 second horizontal screen) Directional fine print: Dynamic fonts default to accurate English and participate in the performance like a poster, paper, wall, or foreground entity.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Retro trend collage font reference

Dynamic fonts default to accurate English and participate in the performance like a poster, paper, wall or foreground entity.`working_language` Do not change this Skill of English-only Screen wrapping; the user's original text is retained only if the user explicitly specifies that a certain piece of exact original text must appear on the screen. font reference It only borrows the glyph skeleton, scale, material, kerning and movement mechanism, and does not require the model to be installed with real fonts.

## font route

### Main character family:Ultra-black condensed grotesk

- ALL CAPS, 700–900 weight, extremely narrow character width,tight or negative tracking.
- Straight cut corners, rectangle counters, thick black block, suitable for `Hero type` and screen-pressing words.
- It can perform horizontal compression, vertical stretching, vertical arrangement, cross-border cropping, and occlusion of characters' front and rear backgrounds.
- Materials prioritize ink, copy paper, halftones, and hard shadows; no clean whites CG 3D Character.

### Main character family options:Heavy newspaper serif / slab display

- Only use it when the user refers to newspapers, old posters or bold serifs; the contrast between thick and thin and tough serifs creates a retro editorial feel.
- Lettering spans photo seams, paper edges, and slanted frames; it's readable first, then cut apart by torn paper or overprinting.

### Auxiliary character family: narrow body neutral sans / monospaced technical / marker accent

- At most one auxiliary character family can be selected for a project.
- only for Lyric type, marginalia, parentheses, arrows, or small numbering; does not generate dense pseudo UI, tabloid subtitles or random numbers.
- marker accent Annotations in English should look like real handwriting: slightly irregular baselines, slight stroke changes, clear and readable, and no cartoonish graffiti.

## Per-shot font field

Each shot is described in the following order, which cannot be compressed into "large fonts":

1. `Exact text`: By default, it comes from the confirmed English visual words of this project; it can be translated by lyrics, film titles, character status or emotions/Refined. The original text must be preserved when the user explicitly specifies that the exact original text must be displayed on the screen. final prompt Only the actual text is written, not the whitename cell data.
2. `Role / scale`: Hero 30–150% frame;Action 12–40%; Lyric along an edge or the outline of a figure;Texture Use only confirmed English character fragments.
3. `Anatomy`: character family,ALL CAPS/Uppercase and lowercase, font width, font weight, endpoints,counters, tracking, leading.
4. `Material / color`: Ink, paper, dots, tape, glass or on-site wall; write the main color and shadow color accurately.
5. `Depth`: Solid text in the foreground, occlusion of characters in the mid-ground, wall attachment in the background, seams across layers, or pure text black field; write vanishing points when perspective is required.
6. `Layout`: Cross-border block characters, vertical arrangement, horizontal compression, irregular columns, negative space solitary characters, mask hollowing, mirroring or cross-seam connection.
7. `Choreography`:Enter → clear and readable → Depend on vocal/snare/hi-hat/808 Or action triggers transformation → occlusion/time travel → Recover or exit.

## The overall rhythm of the film

- Establish a clear beginning Hero type, let the model know what the main character family is.
- mid rotation Action type, vertical arrangement of words, interweaving of characters in front and back, and photocopying afterimages.
- The climax can be divided into irregular columns, two-color overprinting, text blocks or 0.2–0.5 Second pure text black field.
- Recycle the same main character family and color palette at the end; don't suddenly switch to unrelated technology UI or brand Logo.
- Always give text a brief readable moment before deforming it; do not generate garbled characters from beginning to end.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
