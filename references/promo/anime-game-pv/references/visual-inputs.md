---
name: omniailab-promo-anime-game-pv-visual-inputs
description: "Video Modes, Visual Authority and Storyboard Preview" — Anime/manga / game PV direction rules: every image, video and piece of user text first becomes a visual candidate, never the final art style directly.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operations manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Video Modes, Visual Authority and Storyboard Preview

## Visual Authority Decision Matrix

Every image, video and piece of user text first becomes a visual candidate; none directly becomes the final art style. The Style Authority Gate in `SKILL.md` is responsible for obtaining user confirmation; this file only converts the confirmed `style_source / visual_policy / reference_processing` into a single execution result and does not duplicate the question options.

`style_authority_kind` allows only `existing_asset | generated_asset`. `visual_artifact_type` only describes the form of a newly generated visual authority image; when an asset is reused directly it is fixed to `not_applicable`.

| Confirmed condition | `style_authority_kind` | `requires_visual_authority_asset` | `visual_artifact_type` | Final authority |
| --- | --- | --- | --- | --- |
| Faithfully inherit the person or character asset; the asset is directly usable for video and needs no carrier cleanup | `existing_asset` | `false` | `not_applicable` | The original asset confirmed by the user |
| Faithfully inherit the original asset, but background, layout, UI, borders, cropping or carrier contamination must be cleaned | `generated_asset` | `true` | `faithful_reference_frame` | The confirmed cleaned reference frame |
| User text gives a new visual direction, or identity assets must be converted to that direction | `generated_asset` | `true` | `directed_style_reference_frame` | The confirmed directed reference frame |
| Character identity must be fused with an independent style asset | `generated_asset` | `true` | `style_fusion_reference_frame` | The confirmed fusion reference frame |
| An independent style asset can go directly into the current video mode and does not need fusion with character identity | `existing_asset` | `false` | `not_applicable` | The independent style asset confirmed by the user |
| The user allows changes to the character design and the internal default visual path is not enabled | `generated_asset` | `true` | `redesigned_character_reference_frame` | The confirmed character redesign reference frame |
| The internal default visual path is enabled, including cases where character redesign is allowed | `generated_asset` | `true` | `editorial_screencap_reference` | The confirmed animation screencap reference |
| No valid image that can go directly into video reference | `generated_asset` | `true` | Choose the corresponding generation type based on the confirmed visual source | The confirmed visual authority image |

When conditions overlap, resolve to a single result in this priority order: internal default visual path → character redesign → fusion of character identity with independent style → user text visual direction → faithful asset cleanup → direct reuse of existing assets. When there is no valid image, choose the generation type matching the highest-priority confirmed visual source. Do not skip a required visual authority image because the user chose "produce directly", and do not rewrite an already confirmed `production_route`.

Character images, character art and three-view turnarounds lock identity only by default. Only when the user explicitly chooses to keep their original art style may the original character asset double as `style`; do not automatically inherit a style just because the image itself has manhwa linework, screentone, watercolor, cel shading or any other recognizable medium. Scenes, layouts, actions or reference videos may contribute art style only after the user explicitly selects them as a style source; otherwise they serve only their original roles.

## Shared Visual Authority Contract

"Key visual" means the visual authority role used by the subsequent video, not a fixed image format. When a visual authority image must be generated, first determine `visual_artifact_type`, then compile the image prompt; do not write one generic poster prompt and adapt it to different paths with a few supplementary words.

Every image prompt must naturally express the following semantic sections in the runtime `working_language`:

```text
Reference roles
- What each character, style, scene and layout asset is responsible for; no role drift allowed

Identity boundaries
- Identity features that must be preserved
- The scope of character design changes allowed by visual_policy

Art style and color authority
- style_source, palette_authority, saturation_policy
- The internal default visual path additionally writes theme color, accent color budget and character_palette_policy

Carrier exclusions
- Do not inherit unauthorized background, composition, cropping, text, UI, borders, masks, watermarks or brands from the source image

Visual artifact form
- Composition, background information density, medium and frame role of the current visual_artifact_type
- State explicitly what this image is not responsible for, so it does not lock down the final video
```

A prompt missing any semantic section must not be submitted for generation. Do not use path-agnostic generic instructions such as "generate a premium key visual", "make it a promotional poster", "enhance the original image" or "keep the original composition".

## Internal Default Visual System

Enabled only when `default_editorial_active=true`. `default_editorial_active`, Editorial and the system name are internal fields and must not appear in the Question Window, user-visible summaries, prompt titles or final replies. The user sees only the actual visual direction, theme color, accent color and character palette handling.

The stable identity of this system is pure 2D cel/hand-drawn animation plus abstract editorial motion graphics: pure black, pure white, optional neutral gray and one high-purity, high-saturation theme color; optionally a very small amount of accent color; strong silhouettes, flat solid color blocks, positive/negative inversion, layered paper cut-outs or key-animation slices, screentone or ink textures, graphic space and controlled impact frames. It is not ordinary colorful anime illustration, nor dark neon, multi-color cyberpunk or a polished promotional poster.

The theme color carries the environment's dominant field, core props/motifs, UI/text emphasis and transition carriers, and may vary in value within the same hue family. Normal frames follow `dominant_theme_color ≈ black > white > accent`, never an even split. The accent color may be empty; when present it may serve only one `accent_role`, must not exceed 5% of a single frame or 3% averaged over the whole film, and is confined to small objects, outlines, eyes, liquids, cracks or brief edges; it must not become a background, a full costume, a large prop, a city lighting system or a sustained rim light.

When character images exist, `reference_processing` must be locked first:

- `preserve_original_palette`: the character's face, hairstyle, costume and original colors remain stable; the theme color controls only the environment and motion graphics. Any extra character colors stay confined to the character and do not spread to other layers.
- `flattened_palette`: keep the character's original color logic but reduce saturation, remove soft gradients and convert to flat solid color blocks.
- `strict_single_hue`: convert the character to black, white, optional neutral gray and the theme color; keep only local colors the user explicitly specified, restricted to the specified areas.

Never choose a processing method silently. Character identity always preserves face shape, eye shape, hairstyle silhouette and bang partition, body type, costume structure, accessories, signature items, weapons and the number-of-characters relationship; `reinterpret` keeps only the core concepts the user confirmed must be inherited and rebuilds the rest within the approved scope.

When there are no character images, skip the reference processing question and set `reference_processing=not_applicable`. The internal default visual path's `character_palette_policy` uses `strict_single_hue`; when the user's text already specifies local colors the character must keep, record them as identity local colors and restrict them to the specified areas. The default `saturation_policy` only means the theme color is high-purity and high-saturation; it must not be interpreted as uniformly boosting the whole image, skin tones or all character colors.

The visual authority image for the internal default visual path is fixed as `editorial_screencap_reference`, not a promotional poster: generate a frame with the feel of a TV anime / independent hand-drawn PV screencap, matching the final video's aspect ratio, using close-ups or medium close-ups, edge cropping, slight Dutch tilt or low angle, a freeze-frame feel, and a low-information large-color-block background made of solid color, city silhouettes, utility poles, power lines, geometric shapes or negative space. Pure white or near-white skin, hard-edged pure black cel shadows, clean sharp 2D linework; no natural skin-tone gradients, blush, soft light, skin highlights, glassy eyes, realistic lighting, complex gradients or over-detailed backgrounds.

This screencap locks only character identity, color discipline, line quality and the hand-drawn PV screencap feel; it does not dictate the final video's exact layout, full story, camera path, typography or motion-graphics rhythm. If the result is merely a recolor of the source image, still dominated by the original background/composition, or comes out as a polished poster, three-view turnaround, character standing pose or final storyboard, mark it `invalid_visual_artifact`; it cannot become the `style_authority`.

## Other Visual Authority Image Forms

| `visual_artifact_type` | Path used | Frame role |
| --- | --- | --- |
| `not_applicable` | Directly reuse a confirmed, production-ready existing asset | No visual authority image is generated; the actual asset itself serves as `style_authority`. |
| `faithful_reference_frame` | Faithful to the original art style with visuals to confirm first, or the source image carrier needs cleaning | Keep the original character, art style and colors; only adjust pose, cropping, simplified background and composition for video reference; not a poster. |
| `directed_style_reference_frame` | The user has given an explicit text visual direction | Keep the approved identity boundaries and generate strictly in the user's direction; the form follows that direction, with no added editorial treatment. |
| `style_fusion_reference_frame` | Fusing character identity with an independent style asset | The character image locks identity only; the style asset controls medium, line, color and texture; do not copy characters, text or brands from the style image. |
| `redesigned_character_reference_frame` | The user allows the character to be redesigned | Confirm the new character identity and chosen art style, changing only the approved scope; without editorial selected, do not automatically go monochrome. |

These images share the common Visual Authority Contract with `editorial_screencap_reference`, but not its specific art style, color budget or composition template. No visual authority image may be treated as the final storyboard, first frame, last frame or per-shot reference unless the user's original text explicitly assigns that temporal role.

The generated `visual_artifact_type` is determined uniquely by the decision matrix: `default_editorial_active=true` always uses `editorial_screencap_reference`, even when `reinterpret` is also set; otherwise choose the type corresponding to cleanup, text direction, identity fusion or character redesign. Use `not_applicable` when a faithful asset can be reused directly, or when an independent style asset needs no identity fusion. Do not select multiple types at once, and do not silently switch types after a failed generation.

## Choosing a Mode

Treat the current capability summary as the sole source of capability information. Prefer the available default video model path; reference methods, file limits and audio capabilities must match the summary.

| Input state | Mode intent | Reference rules |
| --- | --- | --- |
| No valid image asset that can go directly into video reference | Visual authority image path | Generate and confirm one reference image according to the current `visual_artifact_type`, then let it carry visible art-style authority. |
| One or more valid character, scene, style, action, video or audio references already exist | Multimodal reference path | Keep the user's attachment order and declare each asset's contribution one by one; the visual authority image and other legitimate user assets enter slots according to their final roles. |
| The user's original text explicitly specifies an exact opening frame | Temporal anchor path | Only when the model supports it, bind the confirmed image as the opening state and describe the continuous development that follows. |
| The user's original text explicitly specifies exact opening and closing frames | Dual temporal anchor path | Only when the model supports it, bind the two temporal images and describe the continuous change between them. |

If the current model does not support the target mode or a certain type of reference, first explain the impact and use a confirmation card to confirm switching models, reducing constraints or adjusting the mode; never silently drop assets.

The temporal anchor path is used only in response to an explicit request in the user's original text. When the user has not raised it, do not introduce, recommend or ask about first-frame, last-frame, first-and-last-frame or keyframe locking, and do not change the established production route in order to use these modes.

## Visual Reference Generation

- A highly finished existing character/KV image may be reused directly only when the Style Authority Gate has confirmed its final role, the carrier risk is acceptable and it fits the selected mode; when background, layout, cropping or UI contamination must be cleaned, generate the corresponding `faithful_reference_frame` and never pass the original carrier straight to video.
- When there is no valid image asset that can go directly into video reference, set `requires_visual_authority_asset=true`, complete the current path's palette and Visual Authority Contract first, then generate the corresponding visual authority image; do not skip visual confirmation and generate video directly just because a text direction exists.
- When `default_editorial_active=true`, use only `editorial_screencap_reference`; character assets constrain the character palette via `reference_processing`, and unconfirmed `style` authority is not restored just because image similarity is high.
- User text direction, independent style assets, faithful original art style and character redesign each use their corresponding `visual_artifact_type`; do not convert them all into editorial, poster or KV just to reuse one image prompt.
- The confirmed visual authority image becomes the sole `style_authority`; the original character assets continue to serve their approved identity roles, and style assets already absorbed by the new image are not passed in again as a second video art-style authority.
- When the user explicitly requests temporal anchoring, generate only the temporal images the model mode actually lacks; do not expand into per-shot references, and do not mistake ordinary style images, three-view turnarounds, visual authority images or storyboard previews for temporal anchors.
- Three-view turnarounds are for identity locking only; they are not three temporal keyframes and need not each be shown in the final video.

## Nine-Panel Storyboard Preview

The nine-panel grid is derived from the current `storyboard_review.md`, Panels, Logical Shots and Master Timeline only after the user actively chooses "View nine-panel storyboard preview" at the Storyboard Approval gate. The node is always named `"Project Name" Nine-Panel Storyboard Preview`, and the user is told: "The nine-panel grid is for confirming shot order, action beats and composition direction; once confirmed, its actionable information is translated into the video prompt, but the grid image itself is not used as a video reference. The characters and art style of the final film are kept consistent by the confirmed visual authority, and motion and shot transitions are generated according to the Master Timeline."

The Storyboard Preview is not a video reference asset: internally it is marked `roles=none / render_reference=false / reference_slot=none`; it must not be normalized into a Render Ref Capsule, must not be written into `reference_slots`, and its existence must not trigger a switch of video model or mode. When it exists and is approved, it enters prompt compilation as `storyboard_prompt_input`; the main Agent reads the grid and translates the composition, action phases, shot sizes and shot continuity consistent with the semantic storyboard into text, without passing image paths or image slots to the video model.

The preview is derived only from the semantic storyboard and is a second-tier composition and action planning input; it never becomes a character, art-style or narrative authority in reverse. When the user asks to change preview content, first modify the corresponding Panel, Logical Shot or Master Timeline and create a new `storyboard_revision`, then re-derive the preview; never edit only the preview image. Every generation or regeneration of the grid creates a new `preview_revision`; Storyboard Approval must bind the current semantic revision and the current preview revision. Do not proactively guide the user to crop one panel, pick a panel as a video reference, or move to a first-frame, last-frame or first-and-last-frame path.

## Layout References

Character posters, gacha screens, event KVs, typographic posters or UI images default to `layout`, contributing text hierarchy, image-text overlap, grids, slicing, info panels and end-card logic; they do not automatically contribute character identity or world.

| Layout structure | Transferable motion |
| --- | --- |
| Irregular-outline grid collage | Grid cells light up one by one, local frame breaks, large title enters along the side. |
| Diagonal character showcase / event KV | Diagonal color blocks cut in, characters revealed in sequence, labels overshoot then settle. |
| Giant interleaved typography / characters breaking the frame | Giant type acts as a mask, characters revealed through gaps in the strokes, slices offset then align. |
| Center-axis character poster / sliced detail | Subject established from the center, local frames and leader lines appear and lock in sequence. |
| Game UI / gacha KV | Title, cards and foreground UI enter in layered parallax, finally resolving into the event end card. |

When the user has not provided exact text, transfer only type shapes, color blocks, negative space and layout motion; do not invent prices, event rules, product facts or official claims. The layout layer serves the characters and narrative; never let HUDs, info cards or subtitle walls cover the subject.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
