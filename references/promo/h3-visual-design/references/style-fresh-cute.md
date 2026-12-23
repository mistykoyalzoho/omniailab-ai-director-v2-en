---
name: omniailab-promo-h3-visual-design-style-fresh-cute
description: "Fresh & Cute Style | Hand-Drawn Variety-Show Opening Execution Rules" — Detailed rules for the Motion Visual Design direction (type packaging / tracked visuals / hand-drawn integration): read only when the user selects "Fresh & Cute," or the material explicitly calls for a hand-drawn variety-show opening, chalk/crayon animation, character freeze-frames, doodle interaction, or a travel memoir.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Fresh & Cute Style | Hand-Drawn Variety-Show Opening Execution Rules

Read only when the user selects "Fresh & Cute," or the material explicitly calls for a hand-drawn variety-show opening, chalk/crayon animation, character freeze-frames, doodle interaction, or a travel memoir. The core of this style is making live footage, character cutouts, hand-drawn lines, paper collage and quirky type transform into one another — never reducing "cute" to a set of low-saturation rounded-font stickers.

For real estate, refined interiors, exhibitions, galleries, commercial spaces or architectural walkthroughs, apply `7.1 Architecture & Refined Interiors Adaptation` first; that branch overrides the heavy weights, strong outlines, character freeze-frames, colorful doodles and rapid color changes of the hand-drawn variety-show opening.

## Navigation

- Sections 1–2: Establish the palette, type roles and hand-drawn media.
- Sections 3–4: Choose animation moves and choreograph the 15-second opening.
- Sections 5–7: Determine source-footage permissions, runtime and special categories.
- Sections 8–10: Generate the prompt, check boundaries and read reference anchors.

## 1. Fixed Visual DNA

Before generating the prompt, write:

```text
FRESH_DRAWN_DNA = {
  medium: live_action_cutout + chalk_crayon_line + paper_photo_collage + flat_illustration,
  palette_spine: chalk_white + one_deep_ink + rotating_source_based_accent_pairs,
  type_cast: quirky_chunky_display + chalk_marker_display + stable_humanist_utility,
  transition_spine: real_edge → growing_line → subject_outline → illustrated_carrier → color_wipe → final_title,
  motion_character: handmade_stepped_redraw + clean_readable_holds
}
```

### Color Script

- Pull one through-line color from the source footage, then build a 5–7-color master palette for the whole film; each state shows only 3–4 of those color roles.
- The fixed ink color is chalk white `#FFF8E9`, paired with one of deep cocoa `#382822`, deep ink green `#173F36` or cobalt blue `#1649B8`.
- Rotate bright combinations by content: sky blue / grass green / signal yellow; wood / apricot orange / watermelon red; cobalt blue / leaf green / coral pink. Use only one combination per state; the next state shifts color through an inherited line or color block.
- Live-action people and environments keep their original colors; high saturation lands mainly on outlines, hand-drawn set pieces, title extrusion faces and transition shapes.
- Over 13–15 seconds, have at least three color relationships: natural live-action color + chalk white, bright character freeze-frames, and a multicolor final title; the same deep ink keeps the whole film stable.

### Type Roles

```text
TYPE CAST:
- Display A: [master id]; 2–6 Chinese characters or 1–3 English words; quirky, non-monospaced heavy black / mixed rounded-pointed variety-show type, white or bright face, 2%–4% hand-drawn outline, 3%–7% one-directional flat offset extrusion; carries character names, the main title and the final opening title.
- Display B: [different secondary id]; 4–12 Chinese characters or one short English phrase; chalk, crayon or marker skeleton with visible stroke-weight variation and edge texture; carries mood lines, action lines and large hand-drawn lettering.
- Utility: [different verified labels]; medium-weight humanist sans / rounded sans or stable fine handwriting; carries accurate subtitles, photo dates, locations, real annotations and recording-frame labels.
- Marks: textless hand-drawn lines, arrows, flowers, leaves, clouds, wings, animal outlines, footprints, paths, circle frames and content icons; all derived from people, objects, places or actions in the footage.
```

The cute/variety sub-route may additionally use speech bubbles, arrows, starbursts, hand-drawn lines, smiley faces, tape corners and exaggerated exclamation frames; they must grow from real actions or object edges and be used together with rounded/quirky type, bright outlines and photo cards. Retro collage posters do not automatically inherit this candy-color decoration set.

- Display A/B/Utility use different whitelisted copy; Chinese and English each add information — no line-by-line mutual translation, and never reuse the same line in a different font.
- Type variety comes from the fixed roles' weight, texture and spatial division; every state keeps reusing the same TYPE CAST — never swap in a new font set on the fly.
- Chinese characters first keep complete radicals and a square center of gravity before applying outline jitter, offset extrusion or slight angle variation; English keeps complete spelling and a clear baseline.

## 2. Hand-Drawn Media and Frame Layering

First write a `HAND_DRAWN_SOURCE_MAP`: shot by shot, record one real action, one trackable outline, one area of negative space, one real object that can be drawn as an icon, and where that hand-drawn element goes in the next shot.

- `Live layer`: keep the real people, product or environment, providing the anchor for action, light and emotion.
- `Cutout layer`: cut out a person/object only once, with one spot-color outline; it may swap between foreground, midground and background once — never duplicate facial features or limbs.
- `Doodle layer`: grows segment by segment along real outlines, gestures, walking paths, running water, tree lines or object edges; the line then becomes a frame, terrain, wings, a speech bubble or the next shot's wipe edge.
- `Photo/card layer`: use real crops, photos, circular details or two-panel memory cards from the same footage; card edges may use one of: chalk frame, film sprocket holes, torn paper or a recording-corner marker.
- `Illustration layer`: use flat color, crayon or chalk to draw people, animals, plants and objects already present in the footage; the full-illustration state keeps hairstyle, wardrobe, action, count and identity cues.

Over 13–15 seconds, use at least three of the Live, Cutout, Doodle and Photo/Illustration layers, with one foreground/background occlusion and one media transformation. Decoration must serve the current content: a raised hand can sprout wings / an action arc, walking can leave a path / footprints, a tree line can extend into hills / a frame, and a real animal can become an illustrated companion.

## 3. Animation Move Library

Each state picks only one primary move; other layers land in sync or hold steady. Write each move as `real trigger → hand-drawn generation → complete composition → inherited by the next state`.

- `Line grow`: the line starts at a real edge and finishes in one direction over 0.25–0.70 seconds; text or icons appear only once it reaches its end, after which a segment of the line becomes the next shot's frame.
- `Stepped redraw`: hand-drawn lines shift slightly with a frame-by-frame redraw feel at 6–10 fps, offset no more than 30% of the line width; after 0.4–0.9 seconds it freezes into a clean outline, while the live-action person stays at normal frame rate.
- `Freeze-frame cast`: freeze for 0.45–0.90 seconds on the action accent; the character cutout steps forward a layer by 2%–4%, the spot-color outline draws on, Display A lands in semantic groups, and an illustrated companion or real object peeks out from behind.
- `Photo-page swap`: a real photo pushes in along the frame edge, and a second one flips open or wipes out from the same paper edge; completes in 0.30–0.60 seconds, and the card holds for 0.8–1.2 seconds.
- `Live-to-drawn`: the real outline is first fully traced, then color spreads from the contact point, forming a partial or full illustration within 0.40–0.90 seconds; the next trigger has the same color block wipe back to live action or into a new shot.
- `Doodle morph`: wings, flowers, leaves, animal outlines, paths or hand-drawn circles change between 2–4 distinct key shapes, finally becoming a frame, terrain or transition matte.
- `Color-shape wipe`: a leaf, hill, speech bubble, paper surface or stroke already present in the previous shot expands to cover 70%–100% of the frame, then reveals the next state after 0.20–0.45 seconds; the shape and color must appear in the previous shot first.
- `Title assembly`: Display A's character groups, Display B's arced/handwritten short line, the character cutout and 2–4 Marks arrive in sequence, completing in 0.55–0.95 seconds; the final version holds for 1.0–1.4 seconds.

Base moves no longer uniformly use "short arc slide-in + 106% overshoot." Overshoot is used only once, when the content itself has a jump, collision or surprise accent; other states use write-on, outline, page flip, layer offset, live-to-drawn, morph or wipe respectively.

## 4. 15-Second Hand-Drawn Variety-Show Opening

```text
STATE 1 | 0.0–2.5s | PHOTO COLD OPEN
One or two photos / detail cards flip out from a real frame edge; a chalk line joins the photo edges into a title baseline, and Display B writes out the first complete mood or scene line. Live-action base, paper surface and chalk white are established first.

STATE 2 | 2.5–5.3s | FREEZE-FRAME CAST
Freeze the person/object on a real action accent; one spot-color outline is drawn around the subject, and Display A establishes the character/theme Hero in quirky heavy type. One content-relevant illustrated companion, object or terrain enters from behind the subject, and the subject passes through the text once.

STATE 3 | 5.3–8.5s | DRAWN INTERACTION
The same outline sprouts wings, flowers and leaves, a path, animal line art or an action arc; part of the live action turns into flat-color/crayon illustration, then the line pulls it back to the real subject. Display B uses another real line of copy, writing on along negative space or the direction of action.

STATE 4 | 8.5–11.8s | COLLAGE / COLOR CHANGE
The previous state's hand-drawn element expands into a color-block wipe, entering a new bright combination and a two-panel/circular photo collage. Utility locks in a real location, time or content label; one line crosses the cards to connect cause and effect or the itinerary — no irrelevant decoration.

STATE 5 | 11.8–15.0s | VARIETY TITLE RESOLVE
Frame edges, character outlines and hand-drawn paths converge into the final opening: the Display A main title, a different Display B short line, stable Utility, the central subject and 2–4 content Marks land together. Give one brief confetti/leaf/line-tail response only when the title completes, holding for 1.0–1.4 seconds.
```

All five states inherit the same line, the same deep ink, the same TYPE CAST and the same subject identity. Each segment should feel like consecutive pages of the same hand-drawn travel journal / variety-show opening — not five separate templates.

## 5. Source-Footage Permissions

### Locked source footage, packaging only

- Keep the source shots, action, sound, grade and edit; add only photo crops, a single character cutout, chalk lines, flat-color Marks and text.
- Faces, bodies and environments stay live action; `Live-to-drawn` covers only areas outside the outline, parts of clothing or background carriers, and returns to live action within 0.9 seconds.
- Hand-drawn animals, plants, objects and places must come only from the source footage or user materials; abstract emotions are expressed with lines, color blocks and textless symbols.

### Derivative edit / fictional reconstruction from the video

- Keep the person/product identity, wardrobe, count, key actions and location cues; a 0.4–1.0-second full-illustration state is allowed, with a clear statement of which real outline it enters from and which color block it returns to live action through.
- Negative space, photo cards and character cutouts can be rearranged, but every new graphic must still be triggered by real content; don't automatically turn it into a product-ad stage.

## 6. Runtime Adaptation

- `4–5 seconds`: photo / real edge line-draw → character freeze-frame + Display A → hand-drawn final title; 2 states total.
- `6–8 seconds`: photo open → freeze-frame cutout / outline → partial live-to-drawn → title; 3 states total.
- `9–12 seconds`: keep the four states PHOTO, CAST, DRAWN, TITLE, with at least one color change and one media transformation.
- `13–15 seconds`: execute all five states, with at least three media, three color relationships and three fixed type roles.

## 7. Special Category Overrides

### 7.1 Architecture & Refined Interiors Adaptation

- Translate "cute" into lightness, approachability, low-saturation spot colors and soft easing; Display A uses a medium-weight geometric/humanist sans-serif or modern Song serif, Display B uses only one restrained handwritten role, and Utility carries real spatial information.
- Keep the original spatial palette, taking only one low-saturation spot color paired with warm white / deep gray; generate one real spatial axis and one carrier from column lines, wall seams, picture frames, doors and windows, table edges, blinds, round lamps or light and shadow.
- Use `SPATIAL_MOTIF_MAP` and `DISCOVER → ATTACH → TRACK → OCCLUDE → TRANSFER → SETTLE`; the whole film has one master title, one 55%–85% Hero, 2–3 lines of spatial-relationship copy and 3–5 real labels.
- Type uses solid single color, partially translucent architectural surfaces or a 1%–2% soft shadow; the artwork, furniture, wall proportions and original camera movement remain the stars.

### 7.2 Product Fictional Showcase

- Use a cream-white rounded stage, one spot color sampled from the material and soft contact shadows; keep product identity and real structure, prioritizing a three-layer spatial relationship of foreground card / midground subject / back-wall title, so the cuteness reads as a variety-show opening, not a flat sticker.
- Start with a clean 3/4 full view, do one 60° orbit and a light 4–6 cm float, then push in on a real button, texture or edge; the product itself settles only once.
- Let the product's real edges generate 2–5 same-source hand-drawn dots, short lines or icons; after they touch Display A they become a frame/baseline. Display B uses different copy to create one 75%–110% opening state, and Utility locks into one rounded-frame corner.

## 8. Lock Block Ready to Paste into the H3 Prompt

```text
FRESH HAND-DRAWN VARIETY OPENING LOCK:
Build one continuous hand-drawn variety-show opening from live-action cutouts, chalk/crayon lines, paper-photo collage and flat illustration.
COLOR SCRIPT: [source anchor] + chalk white + [deep ink] remain continuous; rotate [accent pair 1] → [accent pair 2] → [final accent pair], with 3–4 visible color roles per state.
TYPE CAST: Display A=[exact master id + quirky chunky/short flat extrusion role]; Display B=[different exact secondary id + chalk/crayon/marker role]; Utility=[different verified labels + stable humanist role].
SOURCE MAP: [real action] generates [line/outline] → becomes [frame/wing/path/illustrated carrier] → expands into [color wipe] → resolves as [final title component].
MEDIA CHOREOGRAPHY: photo cold open → freeze-frame cast → live/drawn interaction → collage/color change → variety title resolve; inherit one line, one deep ink, the same type cast and the same subject identity.
READABILITY: complete text settles after each handmade transition and remains stable for 0.8–1.2 seconds; the final title holds for 1.0–1.4 seconds.
```

## 9. Pre-Generation Checklist

- Does the palette have a through-line color and per-state color changes, rather than fixed mint-pink-orange or a rainbow across the whole film?
- Are Display A/B/Utility three clearly defined roles using different copy?
- Do at least three media appear among photos/cards, character freeze-frames, line growth, partial live-to-drawn, content doodles or color-block wipes?
- Does every hand-drawn element arise from a real action/object/outline and become the carrier for the next state?
- Does the animation alternate between write-on, page flip, outline, layer offset, live-to-drawn, morph and wipe, rather than bouncing all the text?
- When the source footage is locked, are faces, shots, sound and grade preserved; is full illustration used only for authorized derivative edits?
- For architecture/interiors, is 7.1 enabled, keeping one main title, one real spatial axis and a restrained three-tier type hierarchy?
- Does the final opening let the subject, main title, secondary handwritten type and hand-drawn graphics coexist stably?

## 10. User Reference Anchors: Internalize the Mechanics Only

- [Let's Go Now 2 — AE program packaging](https://www.xiaohongshu.com/discovery/item/6964c223000000000c0355ce): internalize the character freeze-frame cutouts, white-and-blue quirky 3D names, arced English, animal/terrain illustrations, green paths and tree-shaped wipes, and how a multi-character opening converges into the final title.
- [Opening a Summer Memoir with a Variety-Show Feel](https://www.xiaohongshu.com/discovery/item/65c35abf000000001100d1ca): internalize the photo page flips, chalk handwriting, line growth, butterfly wings, live-to-illustration conversion, two-panel memory cards, recording frames and hand-drawn English final title.
- [Mango TV variety-show hand-drawn post-production](https://www.xiaohongshu.com/discovery/item/6860ed7200000000230049d9): internalize the spot-color character outlines, exaggerated expression illustrations, yellow-orange comic color fields, reaction animals, and the hierarchy of character cutouts overlapping a handwritten title in the background.

All references only calibrate media, motion, type roles and color relationships; when generating, use the user's own subjects, copy, objects and identity — never copy the show names, logos, people, watermarks or original text from the references.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
