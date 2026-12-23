---
name: omniailab-aesthetic-recipes-dict
description: Aesthetic Recipe Dictionary — full breakdowns and core parameters for the seven recipes A01–A07, used together with AESTHETICS SKILL.md.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
User manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Aesthetic Recipe Dictionary (A01–A07)

Use together with `AESTHETICS SKILL.md`. This file holds the **full breakdowns and core parameters** of the seven recipes; the **ready-to-copy prompts** for each are in `examples/aesthetics/`.

How to read it: first pick a recipe from the matching table in Section 3 of `AESTHETICS SKILL.md`, then come back here for the core parameters and expand them into natural visual language in the frame description. **Parameters go into the frame description; aspect ratio, resolution, duration and model names do not go into the prompt body.**

## Parameter Quick Reference

| ID | The recipe's "three moves" | Typical film format | Lighting keywords | Texture and image-quality keywords |
|---|---|---|---|---|
| `A01` | Industrial large format + Eastmancolor negative + one-point symmetrical perspective | Super Panavision 70 / 70mm print / 65mm Eastmancolor negative | Inorganic cool tones, even and calm | Stripped of impurities, large-format clarity, an objective viewpoint devoid of human emotion |
| `A02` | Ultra-wide distortion + bleach-bypass overexposed backlight + heavy grain and sand | 35mm high-speed film (simulated) | Bleach bypass overexposure, strong backlight with highlight bloom, cold cyan-gray shadows | Extremely heavy film grain, motion blur, sand and smoke filling the sky |
| `A03` | Eastmancolor 35mm + high-key hard stage lighting + clash of artificial set materials | Eastmancolor 35mm (simulated) | Yellowish tungsten warmth, high-key hard light eliminating shadows | Glossy sheen on faces and costumes, rough cotton-linen × glossy satin, extremely high saturation |
| `A04` | Gritty 35mm film + side-backlit spotlighting + foreground occlusion and negative space | Gritty 35mm film (simulated) | High-contrast side backlight, spotlighting, smoke scattering, backlit silhouettes | Thick drifting fog, desaturated earth tones and cold cyan, robes whipping in the wind |
| `A05` | Ground-level aggressive low angle + rail-tracking orbit + telephoto compression | 1990s Hollywood action-film stock look | Golden-hour side backlight, rim light, high contrast | 70–200mm telephoto compression, teal and orange, film grain |
| `A06` | IMAX 70mm + overcast diffused light + wide-angle deep focus | IMAX 70mm (simulated) | Overcast diffused ambient light, melancholic cold shadows, pale golden highlights | Desaturated look, fine organic grain, photochemical texture, spatial isolation |
| `A07` | Locked electric blue-green + sun-blasted overexposure + hyper-skeuomorphic fluid materials | Hyperreal digital photography (commercial grade) | Glaring pure-white sunlight, high-contrast shadows, dazzling specular highlights | Mirror-like liquid chrome, polished silver, fully transparent glass, fluid jelly |

---

## A01 Kubrick's *2001: A Space Odyssey* — Industrial-Order Deep Space

**Type**: Director aesthetic **Core**: Use large-format industrial film + one-point perspective to turn the frame into an objective viewpoint devoid of human emotion.

### Core Parameters of the Three Moves

1. **Industrial-format downgrade of the digital**: A `Super Panavision 70` large-format camera with a **wide-angle lens**, `70mm print format` / `65mm Eastmancolor negative`. Use these to replace words like "HD, 4K, Unreal Engine" — those drag the image toward the digital look of game CG.
2. **Classic film color control**: `inorganic cool tones`, `low saturation`, with a natural physical heft and grain; the rational color gradations of hard sci-fi rather than neon fetishism.
3. **Obsessive spatial order**: `one-point perspective`, `symmetrical geometric structure` — every line converges on a central point at the end of the sightline, forcing out a sense of order and spatial tension.

### Frame Breakdown

- **Composition and lens**: One-point perspective, strict central symmetry, wide-angle deep focus, repeating structures extending to the vanishing point; the subject sits on the central axis or is flanked by a symmetrical environment.
- **Light, color and texture**: Even, calm illumination, a limited palette, clean surfaces and regular patterns that create psychological pressure; the depth and despair of the vacuum come from color restraint rather than VFX.
- **Viewing goal**: The audience feels an eerie epic sense of being "infinitesimally small, gazed upon by a higher-dimensional presence."

### Suitable Scene Types

Space / spacecraft / megastructures / corridors and cabin interiors / oppressive order / surreal interiors / ritualized spaces.

### Relationship to STYLE

Corresponds to `D09 Axial Perspective and Psychological Order` (orthogonal). A01 adds finished-film-grade parameters such as `Super Panavision 70` / `65mm Eastmancolor negative` — exactly what D09 lacks.

### Ready-made Prompts

`examples/aesthetics/A01_kubrick_2001-a-space-odyssey.md`

---

## A02 Tsui Hark — Jianghu Sandstorm Out of Control

**Type**: Director aesthetic **Core**: Constrain the algorithm with loss of control; fight perfection with flaws — the tension comes from breaking perfect rules.

### Core Parameters of the Three Moves

1. **Imbalanced composition and lens language**: `14mm ultra-wide`, `extreme low angle`. Forces the foreground to stretch and distort (tattered tavern banners, notched blades) and forcibly block the view, breaking the obsession with centering.
2. **Violent wash of color and light**: `bleach-bypass overexposed wasteland tones`, `strong backlight with highlight bloom`; shadows carry a distinctly cold cyan-gray. Drains away the default greasy saturation, giving the edges a harsh, violent glare.
3. **Reverse destruction of image quality**: `extremely heavy high-speed film grain`, `motion blur`, `sand and smoke swirling across the sky`. Erases smoothness and produces runaway momentum — here, high definition is the original sin.

### Frame Breakdown

- **Composition and lens**: Extreme wide-angle distortion, tilted unstable framing, exaggerated distorted foreground occlusion.
- **Light, color and texture**: Bleach bypass overexposure + backlight bloom + cold cyan-gray shadows; sand, smoke and flying shattered stones form a dynamic medium.
- **Overall mood**: The hard-edged film craft of 1990s Hong Kong cinema; a sense of fate and a lethal atmosphere.

### Suitable Scene Types

Jianghu / wuxia / times of chaos / sandstorms / pursuits / fateful final duels / desert ambushes / standoffs at a bandit inn.

### Relationship to STYLE

No direct counterpart — a genuine gap (`D12` is adjacent only in "wind-and-rain conflict," and is black and white, **not a substitute**).

### Ready-made Prompts

`examples/aesthetics/A02_tsui-hark_jianghu-sandstorm.md`

---

## A03 Shaw Brothers Retro Studio Shoot

**Type**: Director aesthetic **Core**: Not naturalistic realism — what it wants is "exquisite artifice" and soundstage tension.

### Core Parameters of the Three Moves

1. **Base medium**: `Eastmancolor 35mm film` + `extremely high saturation`. Lets pure red and bright gold show an oppressive, opulent layering, instantly maxing out a rich, yellowed retro film flavor.
2. **Abandon natural light for theatrical high-key hard stage lighting**: `yellowish tungsten warm light`, `high-key hard lighting`, `eliminating shadows`; the lit surfaces of faces and costumes show an **oily sheen**.
3. **Artificial set dressing and clashing materials**: `highly artificial studio sets` + `a mix of rough cotton-linen and glossy satin`; `strictly following traditional Ming-dynasty costume forms`, `traditional wide robes with broad sleeves`, `cloth sash belts`. Forces the AI to abandon naturalistic realism and present a classical stage atmosphere bearing the marks of construction.

### Frame Breakdown

- **Composition and lens**: Color before space — a base of rich warm tones, with characters standing and moving theatrically within artificial sets.
- **Light, color and texture**: Yellow tungsten warmth + high-key hard light; highly reflective materials (glossy satin × rough cotton-linen) and oily skin tones.
- **Overall mood**: The industrial texture of retro Hong Kong wuxia cinema; the theatrical light-and-shadow tension of model-opera staging.

### Suitable Scene Types

Martial sects / master and disciple / retro wuxia / ritual scenes / training grounds / meditation halls / classical scenes requiring a "soundstage feel."

### Relationship to STYLE

No direct counterpart — a genuine gap.

### Ready-made Prompts

`examples/aesthetics/A03_shaw-brothers_retro-studio-shoot.md`

---

## A04 King Hu — Oriental Ethereal Grimness

**Type**: Director aesthetic **Core**: Constrain the algorithm with extreme negative space and physical occlusion, pinning the characters between heaven and earth.

### Core Parameters of the Three Moves

1. **Mandatory gritty 35mm film**: Drop filter words like "ancient style / ink wash" in favor of physical development language — `35mm film` forcibly darkens the base, and `desaturated earth tones and cold cyan` interweave to establish an austere, cold visual keynote.
2. **Build highly tense side backlighting**: `high-contrast side backlight`, `spotlighting`, `smoke scattering`, `strong backlit silhouettes`. Let a single hard beam pierce a broken window and strike a figure in the dark, sharpening the terminator between light and shadow.
3. **Foreground occlusion and negative space to break rigidity**: `foreground occlusion`, `negative space`, `minimalist composition`; plus **natural wind-driven motion** — the figure stays absolutely still while dead leaves and garment hems whip wildly in the wind.

### Frame Breakdown

- **Composition and lens**: Minimalist composition, abundant negative space, physical foreground occlusion, figures small within their environment.
- **Light, color and texture**: Desaturated earth tones and cold cyan, thick drifting fog, backlit silhouettes; robes and sleeves tumbling violently in the wind.
- **Overall mood**: Austere and lethal, a fatalism of danger lurking everywhere, pure Eastern Zen.

### Suitable Scene Types

Swordsman standoffs / Zen scenes / bamboo forest · inn · cliff / ethereal grimness / dialogue-driven wuxia scenes.

### Relationship to STYLE

No direct counterpart — a genuine gap (`D12` is adjacent but black and white, not a substitute).

### Ready-made Prompts

`examples/aesthetics/A04_king-hu_oriental-ethereal-grimness.md`

---

## A05 Michael Bay–Style Hero Shot

**Type**: Shot paradigm (not a whole-film aesthetic, but a complete camera-movement scheme for "the protagonist's entrance") **Core**: He doesn't move; the world revolves around him.

### Core Parameters of the Three Moves

1. **Start with an extreme, aggressive low angle**: `Extreme low-angle push-in shot starting from ground level` — the camera nearly touches the ground, using the ground as foreground to forcibly open up depth; from the first frame, the aggression of dark clouds bearing down on the city.
2. **Kubrick-style classic rail tracking**: `Tracking shot on rails` — the camera orbits the protagonist smoothly at a near-mechanical constant speed (counterclockwise by default), with the protagonist **always held at the left-of-frame rule-of-thirds intersection**.
3. **Telephoto compression and Hollywood color**: `70–200mm telephoto lens` — spatial compression slams background buildings and signage right up behind the figure; add `golden-hour side backlight`, `rim lighting`, `film teal and orange`.

### Frame Breakdown

- **Composition and lens**: A single continuous take (oner); the protagonist slowly straightens up from the bottom of frame into the shot; locked to the rule-of-thirds intersection throughout the orbit.
- **Light, color and texture**: Golden-hour side backlight + rim light + high-contrast teal and orange + film grain.
- **Overall mood**: 1990s Hollywood action-film aesthetics, a tense heroic atmosphere, the uneasy epic feeling of "the world revolving around him."

### Suitable Scene Types

Modern action / protagonist reveals / hero entrances / big urban set-piece entrances / character highlight segments in brand films.

### Relationship to STYLE

No direct counterpart — a genuine gap (`D07`'s precise low-key suspense mood is different, not a substitute). **Note that it is a shot-level recipe**: it can be layered on top of any whole-film aesthetic for a single entrance shot.

### Ready-made Prompts

`examples/aesthetics/A05_michael-bay-style-hero-shot.md`

---

## A06 Nolan's *Dunkirk* — Restrained War Epic

**Type**: Director aesthetic **Core**: True despair hides in light without any embellishment — restraint beats piling on.

### Core Parameters of the Three Moves

1. **Lock the film format and low-saturation grade**: `IMAX 70mm film photography` + `a low-saturation teal-and-orange grade`, `an oppressive, bleak desaturated look`. Lock down the technical term "film format," and grain and format depth emerge automatically — it mobilizes a whole set of physical laws.
2. **Replace artificial lighting with overcast diffused light**: `overcast diffused ambient light`, `melancholic cold shadows`, `pale golden highlights`, `strong naturalistic contrast`. The counterintuitive part — **no pretty light** — is what lets the sense of fate hanging by a thread rise to the surface.
3. **Wide angle and deep focus shrink people to coordinate points**: `wide-angle lens`, `minimalist solemn composition`, `deep depth of field`, `spatial isolation`. Forces the AI to abandon its habit of human-centered composition and build instead the spatial oppression of being gazed upon by fate.

### Frame Breakdown

- **Composition and lens**: Wide angle, deep focus, minimalist and solemn; tens of thousands lined up in a winding queue gazing toward the horizon, **not a single face in close-up**.
- **Light, color and texture**: Gray-white daylight, a cold sea surface, desaturated low saturation, fine organic film grain, photochemical texture.
- **Overall mood**: Reality crushed by history; people become coordinate points suspended in a vast, indifferent world.

### Suitable Scene Types

War / retreat / heavy historical subjects / the smallness of crowds / restrained, despairing ensemble scenes.

### Relationship to STYLE

Corresponds to `D04 Large-Format Location Epic` (orthogonal). A06 adds finished-film-grade parameters such as `IMAX 70mm` / `overcast diffused light` / `spatial isolation`.

### Ready-made Prompts

`examples/aesthetics/A06_nolan_dunkirk.md`

---

## A07 Frutiger Aero — Millennial Tech Optimism

**Type**: Era style (not a director aesthetic; a specific visual style popular from 2004–2013) **Core**: A sterile, oxygenated, cheerful digital utopia.

### Core Parameters of the Three Moves

1. **Color lock**: `highly saturated electric blue` (electric blue / electric azure sky) and `fluorescent fresh green`. Absolutely clean blue-green duotones cut off the model's modern color bias in a second, slamming down the bright, sterile base that defined the millennium.
2. **Light-and-shadow clash**: `intense blazing sunlight`, `glaring pure-white natural light`, `high-contrast shadows`, `dazzling specular reflections`. Extreme natural daylight dissolves the AI's built-in dull 3D filter, producing a crispness akin to camera overexposure.
3. **Elevated textures**: `mirror-like liquid chrome`, `perfectly polished silver`, `fully transparent glass water bubbles`, `fluid jelly texture`; supplemented by rounded 2000s retro forms (translucent jelly plastic, rounded casings).

### Frame Breakdown

- **Composition and lens**: Clean, translucent, bright; products and scenes rendered at commercial-grade clarity.
- **Light, color and texture**: Electric blue × fluorescent green; blazing hard light; highly reflective materials (liquid metal, glass, jelly) squeezing a glistening, full visual depth out of the light.
- **Overall mood**: The optimism of an economic upswing, a fresh, natural digital utopia.

### Suitable Scene Types

Millennium / tech optimism / product commercials / fresh, translucent visuals / Y2K themes / **beverage, food and household-product packaging and display shots**.

### Relationship to STYLE

No direct counterpart — a genuine gap (no counterpart among the `P` photography styles).

### Ready-made Prompts

`examples/aesthetics/A07_Frutiger_Aero_millennial-tech-optimism.md`

---

## Boundaries and Conflict Handling (applies library-wide)

- **Recipes provide visual form only**; they do not change plot, subject, events or number of characters.
- **Rewrite negative lists as positives**: Any "exclude / don't XX" phrasing in the source text must be rewritten as a positive alternative. Example — "exclude digital-video look, high saturation, plastic texture" → written positively as "photochemical film texture, low-saturation desaturated look, real organic surfaces."
- **Film is always described as "simulated"**; never write it as shot on physical film.
- **Third-party generation tool names must not appear**; refer to them uniformly as "image prompt / video prompt."
- **On conflict with P1, P1 wins**: a recipe is a proposal, not an override.
- **`A05` is a shot-level recipe**; the other six are whole-film / whole-scene level. Layering `A05` does not change the whole-film lock; it applies only to that entrance shot.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
