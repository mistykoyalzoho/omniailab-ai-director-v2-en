---
name: omniailab-promo-h3-visual-design-style-tech-particle
description: "Tech Particle Style | H3 Execution Rules" — Motion Visual Design (Typography Packaging / Tracking Visuals / Hand-Drawn Fusion) direction guidelines: read this file only when the user chooses "Tech Particle Style", or the content calls for a precise, digital, scanning, energy-converging, light interface feel.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Tech Particle Style | H3 Execution Rules

Read this file only when the user chooses "Tech Particle Style", or the content calls for a precise, digital, scanning, energy-converging, light interface feel. The tech feel must come from causally motivated particles, light, scans, and geometric letterforms — not from random HUDs, garbled characters, or pseudo-code.

## 1. Visual Parameters

### Palette

Use "dark base + cool-white text + one energy color":

- Dark base: near-black `#05090F`, deep navy `#071726`, or inherited from the source footage's shadows.
- Primary text: cool white `#EAF6FF` or light gray-blue `#C9DFEA`.
- Energy color: pick one of electric cyan `#22D3EE`, ice blue `#4CA6FF`, or acid green `#9CFF57`.
- Use the warning color, orange-red `#FF5C45`, only when the meaning genuinely requires it, at no more than 8% coverage.

When the source footage is a bright scene, do not force the whole piece darker; use dark geometric type + a single electric-cyan outline instead. Never cover every frame with a blue-black "tech filter".

### Type Skeleton

- Display A: wide geometric sans-serif or heavy condensed grotesk, with clear letterforms and straight terminals; carries full-screen solid heroes and spatial wall type.
- Display B: modular stencil type or geometric outline gothic; carries the second hero, outline type arrays, and counter/frame transitions; the stencil breaks must not hurt legibility.
- Utility: medium-weight monospaced/semi-monospaced or neutral gothic; shows only real whitelisted labels, subtitles, and component names.
- Marks: transparent grid plates, outline frames, scanlines, particle trails, real connection lines; do not generate numbering, coordinates, percentages, or code unless the user provides them.
- Material: Display A is mainly solid; Display B may use a single-layer 1%–2% glowing outline/transparent plate; Utility stays flat and high-contrast.

### Hierarchy

- `Full-frame Hero`: Display A/B at 75%–115%, becoming a full-screen color field, wall type, or camera portal at least once.
- `Spatial Hero`: 30%–70%, placed on a rear wall, floor, transparent plate, or behind the product.
- `Utility`: 6%–18%, connected to a real subject or action point.
- A single state may have one hero, one utility, one transparent frame/grid, and one particle trail at the same time; only one of particle convergence, scanning, or a camera pass-through carries the strongest motion.

## 2. Language Branches

### English

- Heroes favor 1–3 ALL CAPS words.
- Condensed faces, angled terminals, or partial line breaks are allowed, but breaks must not change letter recognition.
- Monospaced supporting text shows only whitelisted content; do not generate pseudo-tech words such as `SYSTEM 01`, `LOADING`, or `DATA`.

### Chinese

- Use a heavy geometric gothic (hei) typeface; preserve square character shapes, radical proportions, and clear stroke intersections.
- Particles may converge along the outer contour and stroke order, but must not shatter Chinese characters into unrecognizable Latin-style fragments.
- Scan reveals proceed by whole character or semantic phrase; do not flicker stroke by stroke at random.

### Mixed

- In each state, one language carries the hero while the other uses semantically different secondary copy or 1–2 specific labels; across the piece, swap primary and secondary between states and complete the `COPY_DECK`, rather than limiting the supporting language to a single word for the whole piece.
- English monospaced labels and Chinese heroes sit on separate baselines, with a size ratio of 1:2.8–1:4.
- Do not automatically add serial numbers, coordinates, units, dates, or literal translations, and do not fill the layout with isolated tech words like `FLOW / GRID / LINK`.

## 3. Space, Depth of Field & Occlusion

- Particle text should preferably originate from subject highlights, screen reflections, object edges, floor light bands, or existing motion paths.
- The hero may sit in the midground, and the subject's silhouette may briefly pass in front of the type; faces and mouths must stay clear in the foreground.
- Annotations connect to a real object edge with a thin line, and the line end must touch the target; never draw lines into empty air.
- All glow radii stay within 8% of the cap height; never create a haze-like bloom over the whole frame.
- When contrast between text and background is insufficient, first add a local dark backing plate at 40%–65% opacity; do not change the overall exposure.

## 4. Type Motion Grammar

### Particle Text Formation

```text
Generate 60–120 small glowing particles at [real highlight/object edge/text contour]. The particles travel along a visible [straight line/arc/subject motion path] and converge into the exact text "[TEXT]" within 0.45–0.80 seconds. Once convergence ends, the particles stop moving and form a complete solid word; keep the spelling accurate and stably readable for at least 0.8 seconds. On the next [action/sound trigger], only the outer contour emits a single scan pulse. On exit, the text breaks into particles starting from the edge opposite its entry direction and returns to the original highlight/object edge; do not scatter randomly across the frame.
```

### Scan Reveal

```text
An electric-cyan scanline 4% of the cap height wide sweeps left to right across "[TEXT]"; only the areas the scanline has passed show the complete solid word. The reveal finishes in 0.35 seconds, after which the scanline is removed and the text stays stably readable. On exit, the same scanline sweeps back in reverse, and the text disappears behind it.
```

### Data-Slice Response

```text
On [stress/object contact], split "[TEXT]" horizontally into 3 equal-height slices; offset the middle slice to the right by no more than 4% of the letter width, hold for 2–3 frames, then snap back immediately. The complete letterforms, spelling, and baseline stay unchanged; trigger only once.
```

Forbidden: continuous glitching, fully garbled lines, scrolling characters, infinite loading animations, or particles hovering forever.

## 5. Small-Effect Continuity

Particles and light use the same causal chain:

```text
[visible source] emits [countable particles/light line] → follows [specific path] → forms or touches [exact text] → produces [one response] → returns to [source] or is absorbed by [text/object]
```

Executable examples:

```text
Eighty cyan particles detach from the moving metallic highlight on the object's right edge, travel along that same edge path, converge into the exact word "[TEXT]" in the upper-right negative space, become a solid readable word for 1.0 second, then reverse along the same path and merge back into the metallic highlight.
```

```text
A thin cyan line grows from the subject's visible contact point to the lower-left corner of "[TEXT]". When it touches the word, one outline pulse travels clockwise around the letters and stops at the contact point. The line retracts to the original contact point; no extra interface appears.
```

## 6. Two Video Modes

### Lock the Source Footage, Packaging Only

- Do not change the source footage's brightness, grade, scene, or shots to "create a tech feel".
- Choose trigger points from the footage's real highlights, edges, motion paths, or audio accents.
- Particles appear only in the local area between the text and the trigger source.
- Do not cover existing on-screen content, and do not fake buttons, data, or scanning interfaces.

### Remix the Source Footage

- Keep the core subject, action, and meaning.
- You may adjust the ratio of subject to negative space and add one actually visible edge light or reflection as the particle source.
- You may use one short push-in or lateral truck to accompany particle convergence; do not turn the whole piece into a space capsule, cyber city, or UI demo.
- In each state, choose only one of particle text formation, scan reveal, contour fill, or a type-portal pass-through as the primary motion; Display A/B, Utility, transparent plates, and connection lines may land in sync.

## 6B. Multi-Layer Branch Preserving the Source Environment

When `space_mode=preserve_source_space`, do not apply a blue-black filter to the source material; video does not change the source camera, and images do not change the original composition and spatial skeleton. The added type layer simulates a precise title/scanning system:

```text
Utility: exact, stable, cold-white caption or context label in the existing lower/side safe area; no random numbers or code.
Display A: one exact solid geometric Hero binds to an existing wall, floor, glass or rear plane at 45–105% width. It becomes fully readable before any particle or scan response.
Display B: one exact outline/modular keyword follows a visible object edge or real highlight at 22–58% width; it enters with a thin connection line and may form one repetition field or type portal.
Marks/Carrier: one translucent plate, one perspective frame and a restrained line/particle path reuse the source scene's vanishing direction.
Type camera: Hero makes one slow type lateral truck or 4° counter-orbit; Keyword uses one 0.35s scan reveal. The footage camera and original screen remain unchanged.
Overlay/depth: a translucent grid plate or outline can sit between the original footage and the new Hero for 0.5–1.0s; the real subject may occlude up to 25% of the Hero once.
Light/effect: 60–120 particles or one cyan contour line must originate from a real highlight/edge in the footage, form/touch the exact text, make one outline pulse, then return to the source.
```

Keep one particle motion rule and one scan rule throughout; across 3–5 states, rotate solid type, outline type, repeated type arrays, and transparent plates, preserving the original environment without lowering the type hierarchy. Every readable label comes from `TEXT_WHITELIST`.

## 6A. Product Floating Showcase Branch

When `visual_treatment_mode=product_hero_stage`, the Tech Particle Style must place the product in a precise showcase space with visible depth, rather than applying a blue-black filter to the source image:

```text
Stage: reflective dark laboratory or translucent acrylic chamber; use a near-black/blue floor, one rear plane, one transparent depth plate and a narrow light strip. Remove the ordinary source background and preserve the product's exact silhouette, material and visible components.
Camera: start on a 35mm front 3/4 medium shot → robotic-arm orbit 90° around the product while the camera height rises 10% of product height → hard cut to a macro push-in on one real edge, grille, control or surface reflection → end on a stable 3/4 hero angle.
Lighting: fixed cool-white key from upper-right, thin cyan rim from rear-left, one moving highlight sliding along the real contour. The highlight is the only particle source; it does not jump between surfaces.
Product motion: slow axial rotation 10–20°/s or a controlled turntable 180°; every new angle exposes a real structure or material response. No random disassembly.
Effect chain: 60–120 cyan particles detach from the moving rim highlight → follow the same contour arc → converge in the negative space into the exact Hero word → become a solid cold-white readable word for 0.8–1.2s → one outline scan pulse → particles reverse and merge back into the rim.
Typography depth: Display A begins as a midground wall/floor title during the orbit, then one real counter or frame becomes a camera portal. Display B appears as an outline/repetition field on one transparent plane; Utility connects to one visible detail. The final state returns to one solid full word and the product.
```

Suggested 9–12 second rhythm: `full stage view 0.0–1.0s → 90° orbit and particle text formation 1.0–4.5s → hero hold 4.5–5.5s → real-detail macro 5.5–7.5s → rear-side 3/4 angle with one scan response 7.5–10.5s → particle recall 10.5–11.5s`. Use only one particle motion rule and one scan rule throughout.

## 7. Density for 4–15 Seconds

- `4–5 seconds`: 1–2 states; Display A + Utility; either particles or scan, not both.
- `6–8 seconds`: 2–3 states; one solid/outline switch between Display A/B, plus one transparent frame.
- `9–12 seconds`: 3–4 states; one each of full-screen hero, spatial wall/floor type, and real-detail Utility.
- `13–15 seconds`: 3–5 states; Display A/B/Utility + grid/transparent frame/particle trail; keep one particle rule and one scan rule.

## 8. Execution Blocks Ready for the H3 Prompt

```text
Typography packaging style: precise technical type cast with localized energy particles. Display A is [wide geometric/heavy condensed] solid type; Display B is [modular stencil/geometric outline] for repetition fields and portals; Utility is [monospaced/neutral] for exact whitelist labels. Use [deep base or inherited color], cold white and one [cyan/blue/acid-green] energy accent; apply one color reversal state without recoloring the product.

Text hierarchy and depth: Display A "[HERO]" appears once at [75–115%] full-frame scale and once at [30–70%] on a wall/floor/rear plane. Display B creates one outline/repetition field at [35–90%]. Utility sits at [6–18%] and every connection line terminates on a visible real object. One type counter/frame becomes the camera transition surface.

Particle choreography: [60–120] small [accent-color] particles detach from [visible highlight or object edge], follow [specific path], and converge into the exact text "[TEXT]" over [0.45–0.80] seconds. At [time], stop all particle motion and form a solid, correctly spelled, fully readable word. Hold it stable from [time] to [time]. On [real trigger], send one thin outline pulse around the word. Exit by reversing the same path and merge every particle back into [source].

Glitch limit: on [single trigger], split the solid word into three horizontal slices, offset only the middle slice by no more than 4% of one letter width for 2–3 frames, then restore the complete word. No continuous glitch and no random characters.
```

## 9. Style-Specific Negative Constraints

```text
Negative: no random HUDs, pseudo-code, garbled characters, unsourced numbering, coordinates, percentages, loading bars, or data panels; no full-frame blue-black filter; do not cover original screen content; no full-screen bloom; no continuous glitch; no particles appearing out of thin air or scattering across the frame; do not rewrite whitelisted text; do not cover faces, mouths, hands, or existing subtitles; no logos, selling points, prices, or CTAs.
```

## 10. Pre-Generation Checklist

- Have the particles' real source, explicit path, and final destination been specified?
- After convergence, does it form solid, accurate, stably readable text?
- Does Chinese text preserve radical and stroke structure?
- Is there absolutely no number, code, or UI copy outside the whitelist?
- Do glow and particles act only locally, without changing the footage as a whole?
- Does the glitch trigger only once and reset within 2–3 frames?

## 11. Web Case Anchors: Borrow Only the Motion Mechanics

The following pages are used to calibrate the causal relationships of particles, scanning, and digital text; do not copy the interfaces, text, or 3D scenes from their source code:

- [Generative Kinetic Typography Engine](https://github.com/zfryrgnci/kinetic-typography): breaks type outlines into many particles/vertices, uses physics, noise, and shaders to make letterforms ripple, shatter, and converge, and treats the interaction position as the response source. Translation for H3: set "object highlight/edge/motion path" as the particle source, first converge into complete solid whitelisted text, then perform only one local pulse; do not ask H3 to generate continuous mathematical simulation.
- [TypeFlow Kinetic Typography Maker](https://www.typeflow.studio/kinetic-typography-maker): offers explicit templates such as flip-board letter-by-letter landing, wave/color surge, CRT scanline, and spring/scale reveal. Translation for H3: pick only one reveal mechanism per shot, e.g. a scanline revealing the whole word left to right, or particles landing letter by letter; spell out the start point, direction, completion time, and reset, and never stack flip, wave, CRT, and glitch together.
- [Beat-synced kinetic text case](https://www.xiaohongshu.com/discovery/item/680f6bf70000000009014498): in a blue color field, solid Chinese characters, oversized transparent English type, rings, spheres, and polka-dot grids recombine across multiple states. Translation for H3: Display A uses solid geometric type, Display B uses low-contrast outline/transparent large type, and Utility stays stable; spheres, polka-dot grids, and rings belong to the GRAPHIC KIT, and in each state only one component carries the primary motion.

Execution rules extracted from the cases: `digital effects must have a source and a responding object`; `Display A solid, Display B outline/modular, Utility stable`; `particles ultimately return to their source or are absorbed by the text`; `scan/flip/wave are mutually exclusive primary reveal mechanisms`; `unsourced HUDs, numbering, and code do not count as a tech feel`.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
