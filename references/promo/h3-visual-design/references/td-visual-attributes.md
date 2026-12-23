---
name: omniailab-promo-h3-visual-design-td-visual-attributes
description: "Visual Style Attributes Reference" — Motion Visual Design (Typography Packaging / Tracking Visuals / Hand-Drawn Fusion) direction detail: [Visual style]
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Visual Style Attributes Reference

> **Purpose**: **Quantifiable visual attributes** extracted from 17 reference images, serving as the style-layer reference for AI video generation prompts.
> **Excludes** content commonalities (characters/settings/themes) — it captures only **visual treatment**.
> **Referenced on demand by the `td-cv-tracking` route via Prompt fragments**.

---

## 1. Color

### 1.1 Overall Saturation
- **State**: Low saturation (about 30-50% saturation)
- **Prompt description**: `low saturation palette`, `desaturated tones`, `muted colors`, `faded color`
- **Avoid**: ❌ Highly saturated vivid colors (pure red/pure blue/pure yellow), ❌ flat color

### 1.2 Color Temperature Split (teal/orange grading)
- **State**: Mandatory — **this is the most consistent color trait in the reference library**
- **Mechanism**: Shadows lean cool (cyan / blue / cool green) + highlights lean warm (orange / pink / yellow)
- **Strength**: Moderate (not extreme teal/orange, but a "natural tendency")
- **Prompt description**: `teal-and-orange color grading`, `cinematic color split with cool shadows and warm highlights`, `split toning with cool shadows / warm highlights`

### 1.3 Dominant Hue
- **State**: Single dominant hue
- **Common**: Blue / cyan / grey-blue
- **Mechanism**: The frame has one unified tonal bias, **not a clash of many hues**
- **Prompt description**: `blue-dominant color palette`, `monochromatic-leaning with cool tone`

### 1.4 Shadows / Black Point
- **State**: Dense but not dead black
- **Values**: Black point lifted to 5-15 (vs. pure 0)
- **Prompt description**: `lifted blacks`, `crushed but not pure black`, `shadows hold a touch of color`
- **Avoid**: ❌ Dead black (pure black everywhere)

### 1.5 Highlights
- **State**: Soft, not clipped
- **Prompt description**: `rolled-off highlights`, `preserved highlight detail`, `no blown-out whites`
- **Avoid**: ❌ HDR look (overexposed + all highlights blazing)

---

## 2. Contrast

### 2.1 Overall Contrast
- **State**: Medium-high contrast
- **Value range**: Contrast +20 to +40 (vs. default 0)
- **Prompt description**: `high contrast`, `deep blacks with preserved highlights`, `strong contrast but not crushed`

### 2.2 Shadow Density
- **State**: Little shadow detail; large areas fall straight to black
- **Role**: Used as a compositional element (silhouette feel)
- **Prompt description**: `dark shadows with little detail`, `silhouette composition`, `subjects as shapes in shadow`

---

## 3. Texture

### 3.1 Film Grain ⭐⭐⭐
- **State**: **Mandatory** — the most consistent attribute across all 17 images
- **Strength**: Medium-high
- **Prompt description**: `heavy film grain`, `analog texture`, `35mm film grain`, `high ISO noise`, `grainy photographic look`
- **Importance**: This is the **core signature** of the reference library, more important than color

### 3.2 Vintage Artifacts
- **State**: Appears about 50% of the time
- **Types**: Scratches, halftone dots, vignetting, fading, color cast
- **Prompt description** (optional): `subtle vintage artifacts`, `light scratches and dust`, `slight color shift, aged film look`, `risograph print texture`
- **Don't overdo it**: ❌ Scratches across the whole frame, ❌ heavy blotches

### 3.3 Edge Treatment
- **State**: Common
- **Types**: Subtle vignette, edge softening (lens diffusion)
- **Prompt description**: `subtle vignette`, `soft lens diffusion at edges`, `slight falloff at frame edges`

### 3.4 Sharpness
- **State**: Moderate (not chasing extreme sharpness)
- **Prompt description**: `natural sharpness`, `not over-sharpened`, `organic detail`
- **Mechanism**: Grain + vintage artifacts naturally reduce perceived sharpness

---

## 4. Lighting

### 4.1 Style
- **State**: Cinematic lighting
- **Mechanism**: Single strong key light / side light / backlight
- **Prompt description**: `cinematic lighting`, `single key light`, `side-lit or backlit subject`, `moody dramatic lighting`

### 4.2 Silhouette
- **State**: Common
- **Mechanism**: Subject as silhouette, little shadow detail
- **Prompt description**: `silhouette composition`, `subject against bright background`, `subjects as dark shapes`

### 4.3 Mixed Color Temperature
- **State**: Common
- **Mechanism**: Cool and warm light sources coexist (stage lights / interior practicals / neon)
- **Prompt description**: `mixed color temperature lighting`, `cool ambient + warm practical light`, `multiple light sources of different temperatures`

---

## 5. Lens & Optics

### 5.1 Depth of Field
- **State**: Shallow depth of field
- **Prompt description**: `shallow depth of field`, `subject in focus, background bokeh`, `cinematic portrait lens feel`

### 5.2 Lens Imperfections
- **State**: About 40% of the time
- **Types**: Flare, light leak, slight overexposure (highlight bloom)
- **Prompt description** (optional): `subtle lens flare`, `light leak`, `highlight bloom from bright light source`

---

## 6. Post-Processing Summary

| Dimension | State |
|---|---|
| Tone curve | lift blacks, roll-off highlights |
| Saturation | Reduced 30-50% |
| Grain | Medium-high strength (mandatory) |
| Vignette | Subtle |
| Sharpening | None or slight |
| Warm/cool split | teal shadows / orange highlights (mandatory) |
| Vintage artifacts | Optional, 50% |
| Shadows | Dense + large black areas (silhouette feel) |
| Highlights | Soft, detail preserved |

---

## 7. Style Keywords (drop straight into the prompt)

`filmic` / `lo-fi` / `indie` / `retro` / `cinematic` / `35mm film` / `analog photography` / `magazine editorial` / `fashion editorial` / `Kodak Portra`-like / `Fuji 400H`-like

---

## 8. Anti-Patterns (to avoid)

- ❌ Highly saturated vivid colors
- ❌ Clean digital look (no grain)
- ❌ Flat lighting (no shadow contrast)
- ❌ Uniform color temperature (no warm/cool split)
- ❌ Over-sharpening
- ❌ HDR look (overexposed + all highlights blazing)
- ❌ Dead-black shadows
- ❌ Flawless perfection (keep the "imperfect" texture)

---

## 9. How to Use This Library

### 9.1 Reference Directly in the Prompt (condensed)

```text
[Visual style]
- Low saturation, desaturated palette
- Teal/orange split tone color grading (cool shadows, warm highlights)
- Strong film grain (35mm analog feel)
- High contrast with lifted blacks, preserved highlights
- Cinematic single-key lighting, mixed color temperature
- Shallow depth of field, subtle vignette
- Style keywords: filmic, lo-fi, cinematic, indie
```

### 9.2 Layering with Real-Time Visuals & Tracking

The 5 elements of the Real-Time Visuals & Tracking route (boxes/lines/numbers/inversion/sync) **stay unchanged**;
the underlying video's "color/contrast/texture" follows this reference;
final result = "TD tracking visualization + filmic grade".

After the `[Technical]` section of the Real-Time Visuals & Tracking route's baseline Prompt, **append**:
```text
[Visual style — pull from `td-visual-attributes.md`]
Apply the visual style reference: desaturated palette, teal/orange split tone, strong film grain, cinematic single-key lighting, shallow depth of field, lifted blacks, subtle vignette.
```

### 9.3 User Input Mapping

When the user gives style keywords in Q2, map them to concrete parameters using this reference library:

| What the user says | Mapped parameters |
|---|---|
| Apocalyptic / wasteland | High contrast + deep shadows + cool teal-green tone + strong grain |
| Cyberpunk | Strong neon + purple-pink + high contrast + highlight bloom |
| Minimalist | Clean + high-key + negative space + light grain (or none at all) |
| Retro film | Heavy grain + color cast + vignette + scratches |
| Black and white | Fully desaturated + strong contrast + dense shadows |
| Hong Kong style / retro | Orange-yellow warm tone + medium grain + vintage color cast |
| cyber / cold digital | Teal-green + high contrast + clean (little grain) + neon |

### 9.4 Free Combination

This library is **modular**:
- "Apocalyptic + black and white" → black and white + apocalyptic (high contrast, deep shadows)
- "Retro + cyberpunk" → strong grain + purple-pink neon
- "Minimalist + black and white" → black and white + low contrast + clean

Virtually any combination the user can think of can be assembled.

---

## 10. Metadata

- **Reference sample size**: 17 images
- **Source**: Provided by the user ("styles_i_like.zip")
- **Attribute extraction method**: Visual observation + standard industry descriptions from style photography/color grading
- **Excludes**: Content/subject/emotion analysis — that is a different class of problem
- **Maintenance**: v1, can be continuously extended/adjusted based on user feedback

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
