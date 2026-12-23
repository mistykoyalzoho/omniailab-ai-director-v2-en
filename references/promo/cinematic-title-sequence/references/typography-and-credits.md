---
name: omniailab-promo-cinematic-title-sequence-typography-and-credits
description: "Movie title and trailer font system"—— Movie and TV series openings (title sequences) Directional Details: Generate Final Prompt time to read.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Movie title and trailer font system

generate final Prompt time to read. The goal was to have the title, character card, selling phrase, and byline become the visual design, rather than the same thick black text fading in over and over again.H3 No native font files are called; visible results are described in terms of glyph category, skeleton, weight, width, kerning, vertices, material, scale, space, and motion.

## 1. First allocate text according to the text mode confirmed by the user

The amount of text is not set by the filmmaking mode and must be adhered to. Gate 2 of `TEXT_CONTENT_MODE`:

- `basic_cast`: Film title, director card,2–3 Main character name cards.
- `basic_cast_plus_hook`: In addition to the basic cast, add a confirmed plot hook that directly corresponds to visible events.
- `user_exact`: Only the accurate text confirmed by the user is arranged; if there is a missing item, return to the plan for confirmation and do not fill it in.

Each name card is a complete main and subtitle group: name as the main layer; English name, role identity or `STARRING` For the sub-layer. The director's card has the director's name as the main layer and ends with `director / DIRECTED BY` For the sub-layer. There can be at most two sets of accurate text at the same time, and no new names will be added in the final title segment. Each set of complete readable approx. 0.65–1.35 seconds; the final film title is stable according to the film production mode. 1.4–2.4 Second. Film narrative can retain textless fields; real shooting AE, overhead special effects and collage can allow accurate text to participate in the composition earlier.

## 2. Default bilingual and pure English

New tasks must pass Gate 2 exist `bilingual_cn_en` and `english_only` Confirm one; the fixed options are only Chinese-English bilingual and pure English.Gate Stops on failure or no result is returned, and does not select a default value.

### Chinese and English bilingual

- Chinese bears the main information, and English bears the secondary information; both belong to the same semantic group and the same reading moment.
- Chinese and English specify the skeleton, font weight, font width, font spacing, line height and material respectively. The same geometric bold black text cannot be mechanically reduced twice.
- The Chinese main layer usually accounts for the visual weight of the card. 60%–75%, English vice-level accountant 25%–40%;The character's English name can be wider than the Chinese name, but the hierarchy is still clear.
- The film title, character identity and selling point phrases must have accurate English correspondences; names should be written in accurate English or in consistent Roman characters according to the project, and the spelling should not be temporarily changed.
- Chinese and English can share baselines, left lines, arcs, pieces of paper, or spatial planes, but retain their respective character accents and reading order.

### Pure English

All film titles, character cards, selling points and signatures are in English only; no Chinese, French or third languages ​​are automatically added.

## 3. Accurate text ledger

Created internally, do not copy it into H3 Prompt:

```text
TEXT LEDGER:
- id | exact_cn | exact_en | source=user_exact|confirmed_original_proposal | role | main_or_sub | first_full_read | hold | occurrences=1
```

- The whitelist, shot-by-shot and final layout must be consistent word for word; capitalization, punctuation, line breaks and Roman fonts are fixed.
- Agent The proposed text must first appear in the ordinary text plan and be confirmed by the user, and then refer back to the film's proposition, character identity, conflict or selling point; no temporary addition of text is allowed after confirmation.
- Each original proposal copy undergoes a "static poster reading test" before being submitted for user confirmation: after leaving the animation, it still looks like a person introducing specific characters, events, world laws, costs or choices;`Destiny opens / The future is here / Entering the unknown / The legend returns / REALITY RECONSTRUCTED / ENTER THE UNKNOWN` The stock sentences that can be applied to any piece must be rewritten.
- Hard lock when changing styles `user_exact`; After the casts, phrases, language combinations, fonts and time points in the original proposal are reconstructed in a new style, the text plan must be resubmitted for confirmation.
- Strokes, reflections, low-contrast repeats, and cuts belong to the same text and do not create new words.
- Before generating instructions, all Chinese homophones, English spellings and multiple repetitions are compared one by one to eliminate variations in the same film title.

## 4. three layer font character

Each film uses at least two and often three distinct font characters that belong to the same visual system:

```text
TYPE SYSTEM:
- Display A / Hero: [Film title; skeleton, font width, font weight, font spacing, endpoints/Strokes, character tone, material, color, scale, spatial position, main movement]
- Display B / Character: [Character name/Second title; complete parameters of the same type; and A form at least two significant contrasts]
- Utility / Identity: [English name, role identity,STARRING,director/DIRECTED BY;Stabilize small font skeleton, font weight, kerning, aligned edges, carrier and short movements]
- Marks: [Low-contrast repetition of borders, lines, dots, dots, paper edges, arrows, film holes, or whitelisted names with no new meaning; color, origin, and recycling method]
```

`Display A` and `Display B` Create strong contrast in at least two of the following six items: Serif/Sans serif, wide/narrow, thick/Thin, high contrast/Equally thick and solid/Wireframe, static/Build.Utility can't just Display A proportionally reduced.

final Prompt Must list "accurate text card" → Display/Utility Card-by-card mapping of "Character". There is a lack of mapping, or it only writes "advanced, refreshing, modern, cinematic, bold and black, elegant" without expanding the skeleton, font width, font weight, kerning, and endpoints./strokes, character tone, material, color, scale, space and dynamics,`type_program_complete=false`.

Scale ladder:Hero 50%–95% picture width;Character 18%–55%; Utility 5%–16%. There is only one maximum text focus on the same screen.

Create another one that will not enter the final Prompt of `TYPE DESIGN SCORE`, and finally expanded using natural language:

```text
scale_ladder=[full screen/nearly full screen Hero + mid-scale role/selling point + small scale identity]
color_script=[basic color relationship → A highlight in the middle/Spot color takes over → final recycling]
graphic_kit=[2–4 A continuously reusable frame, line, panel, piece of paper, ring, dot or glyph component]
space_binding=[At least three spatial relationships]
motion_cue=[Trigger, complete, response, inheritance of each group of text]
```

Color changes must be triggered by light, color blocks, paper flipping, projection, window expansion or world laws, and do not randomly change filters. Graphic components are continuously reused and entered into transitions, and one set of decorations cannot be changed for each shot.

## 5. Font skeleton library

final Prompt Expand the selected visible features without writing a number:

- **E1 Extremely narrow heavy sans serif**: character width 55%–72%, font weight 850–950, straight points, clear accent; suitable for action, fantasy, and campus Hero.
- **E2 Extended geometric sans serif**: wide font, open port, font weight 650–850, stretch font spacing; suitable for main titles of modern cities, roads, buildings and technology.
- **E3 Humanities Sans Serif**: Normal font width, open font accent, clear punctuation, medium font weight; suitable for character name and identity.
- **E4 High contrast editorial serif**: thin horizontal and thick vertical lines, sharp or needle-like serifs, tall font size, wide font spacing; suitable for epic, period, fashion and art films Hero.
- **E5 slab serif / Slab**: Rectangular feet, thick block face, medium-tight spacing; suitable for industrial, vintage printing and architectural character cards.
- **E6 Monospaced engineering sans serif**: Medium font weight, slightly wider font spacing; suitable for identity, mission, creative and accurate technical layers.
- **E7 Modular wireframe sans serif**: Safe break, complete character tone; suitable for secondary title, space line frame and main word response, not responsible for long sentences.
- **E8 Restrain handwriting/marker pen**: The starting and ending pen is clear, slightly tilted, and not connected into difficult-to-read cursive writing; only used for diary, youth and editorial comments.
- **E9 Smooth and quirky noodles**: Extra thick and unequal width, rounded corners and a few short sharp corners coexist, clear character tone, height and width difference within words are about 8%–16%; Suitable for the main layer of youth, light comedy, campus and lively character names. The two lines can be misaligned or the first and last characters can be enlarged, but the complete word will only bounce once.
- **E10 mood markers/short brush**: Different thicknesses, clear strokes, slightly tilted, only bear semantically different meanings Display B Or comment; it can be written in one stroke and then extended into an underline./Box, does not assume long sentences, director names or trumpets Utility.
- **C1 Super thick square black**: Square center of gravity, complete radicals, and equal thick strokes; suitable for high-impact Chinese characters Hero.
- **C2 Modern Song Dynasty**: Horizontally thin and vertically thick, wedge-shaped closing pen, sparse and clear text; suitable for Chinese theaters, epics, and edited film titles.
- **C3 Narrow body black**: Lateral compression does not exceed 12%–15%, font weight 700–850, Radical proportions are stable; suitable for action, technology and vertical space.
- **C4 Rough Song Dynasty/Square black contrast system**: Select only one Hero, another assumes 1–3 Word emphasis; perfect for retro posters and cutout collages.
- **C5 Geometric wireframe black body**:one/Double-line strokes and clear internal space; suitable for epic hollow words, space technology and second titles.
- **C6 Modern handwritten fine lettering**: Natural pen pressure, sparse spacing, and slight slant; only for youth, diary, and relationship annotations.
- **C7 geometric circle black**: Square characters, rounded corners and other bold characters, open accents and complete radicals; suitable for warm youth, light comedy and campus names/For the main layer of the film title, use offset double lines or rounded corners, and place the entire group in 0.4 Complete within seconds and bounces back only once.
- **C8 Weird and dark**: Slightly uneven thickness, coexistence of rounded corners and short sharp corners, partial radicals can be exaggerated but the center of gravity is intact; suitable for easy character cards or Hero, with stable humanistic small characters, and each Chinese character cannot be randomly deformed.
- **C9 mood brush**: Thick brush, unequal thickness, partial whitening but complete radicals, controlled tilt; only for 2–5 Character Display B, relationship annotation, or confirmed plot hook, must be contrasted with a solid solid main title.
- **C10 Humanities boldface/Stable small print**: Natural strokes, open font accent, medium font weight, small size and clear; dedicated to character identity, English name corresponding layer,`STARRING`, `director / DIRECTED BY` wait Utility, and fix the alignment edges and kerning.

## 6. Calibration font recipe

Choose one set per master calibration `TYPE PROGRAM`, keeping the system consistent but not requiring all text to belong to the same family.

| calibration | Display A | Display B | Utility |
| --- | --- | --- | --- |
| `N1_bright_road_cast` | E2 extended geometric sans serif or chinese C2 Refreshing cinema main title | E3 Humanistic sans serif character name; relaxed and youthful, can be changed E9/C7 | Small italic serif or C10 Humanities small print identity layer |
| `N2_period_profession_cast` | E4 High contrast classic film serifs / Chinese C2 | E3 humanities sans serif or E5 slab serif character name | E6 stable engineering / period small layer |
| `V1_photoreal_impossible_world` | E4/C2 Epic High Contrast Empty Solid Hero | E2/C3 Wide and Narrow Contrast Roles/selling point card | E6 Engineering floor |
| `V2_miniature_fantasy_world` | E1 Extremely narrow heavy characters or metal embossed final title | E4 Classical serif character/short sentences | E6/C6 Restraint inscription small layer |
| `V3_retro_space_archive` | E2 Wide body project main title | E5 slab serif or E7 wireframe selling point/character card | E6 Equal-width file layers |
| `C1_romcom_editorial_map` | E4 Retro fashion serif | E8/C6 handwriting relationship or E3 character card | E6 typewriter/Equal-width signature |
| `C2_anime_punk_zine` | C1 Super thick square black / E1 Thick and narrow Latin Hero | C3/E3 character card | E8/C6 Annotations and Marks |
| `C3_youth_diary_album` | E5 old book slab serif / Chinese C2 or C7 | E9/E10/C8/C9 Choose a name or emotion layer | C10/pencil fine print Utility |
| `C4_european_art_editorial` | E4 Ultra high contrast fashion serif | E2 or E3 Geometric sans serif character card | E6 Ultra-fine monospaced signature |
| `G2_campus_ensemble_ae` | E2/C1/C7 campus poster Hero | E3/E9/C8 character card | E10/C9 annotation + C10 stable identity layer |

### G1 Real shot AE Three optional font schemes for

Choose only one set according to the subject matter, and do not mix three sets in one film:

1. **city/love/Fashion AE**: E4 High contrast editorial serif Hero + E2 extended geometry name + E6 extremely fine Utility;Material is black and white/warm gold/Glass/Silver editing layer.
2. **science fiction/science and technology AE**: E2 extended geometry Hero + E1 Narrow and heavy names + E6 Equal width Utility + E7 Wireframe responsive; materials are cold silver glass, scan lines, and controlled particles.
3. **action/High energy AE**: E1 Narrow and heavy Hero + E2 wide character card + E6 project Utility;Block slicing, speed compression and stroke transition serve the action direction.

All three sets belong to `G1_urban_live_action_ae`, but must be in the final Prompt The three-level differences of the selected plan are stated in it. Not because it is AE Just default to the same set of ultra-wide bold black fonts.

## 7. words enter space

Choose one main spatial relationship for each group of text, and use at least three for the entire piece:

- `negative_space`: Sky, wall, road, sea, black field or blank space on paper.
- `perspective_lock`: Fit along the disappearing direction of roads, buildings, floors, glass or layouts, and restore accurate proportions when complete.
- `foreground_occlusion`: Characters, vehicles, cylinders, props, giant objects, pages or photos pass in front of the words and return to their original form after leaving.
- `reflection_reveal`: Realistic reflection reveals in glass, water, metal or projections.
- `carrier_bound`: Accurate text pre-exists on a note, card, file, screen or panel, and the carrier moves.
- `independent_depth_plane`: Text in interpretable 3D depth layer with camera tracking, parallax, projection/Reflections and correct depth of field.

Characters do not read, touch, or manipulate cast text unless the project explicitly sets the physical text as a world prop.

## 8. Font Movement Grammar

Each group follows:

```text
TRIGGER → BUILD/REVEAL → FULL WORD → READABLE HOLD → ONE RESPONSE → SETTLE/EXIT
```

Available mechanisms:

1. **optical development**: Light, focus, or shadow passes through the complete glyph,0.25–0.6 Revealed in seconds.
2. **Occlusion Reveal**: The entire group already exists after the foreground object leaves.
3. **space lock**: The text shares perspective and parallax with the camera, and the stop point restores clear proportions.
4. **Contour building**: Lines, light points, geometric blocks or controlled fragments are aggregated along accurate contours,0.35–0.75 Fill in the filled words in seconds.
5. **main body/Font depth swap**: The main body is clear → the text depth layer is clear → both are stable together.
6. **block reorganization**: complete phrase as 2–3 Slide, rotate or transpose each semantic block, and then restore accurate layout.
7. **Character shape transformation**: A real stroke of the complete text/The character cavity is enlarged into columns, boxes, roads, rings or transition blocks, and the text is restored in the next state.
8. **Material passing**: Water, light, particles, paper edges, projections or glass refraction only change the passing area and are stable after completion.
9. **carrier assembly**: Paper pages, cards, films or panels with accurate text printed on them are slid in, turned and adsorbed.
10. **Repeat word matrix**: The same white-named word is repeated with a low-contrast outline, retaining a solid reading focus and subsequently recycled to a single word.
11. **full screen Hero take over**: A set of accurate short sentences from about 30% expand to 75%–110% The painting is wide, complete and stable, and is surrounded by characters./The object is truly occluded and then retreats to the background or becomes the structural surface of the next state; you cannot just use large characters at the end of the film.
12. **Three scale jump cuts**: The same whitelist text is not repeated at the same time, according to the medium scale →Hero→Partial cutting Hero The three levels appear in sequence; exit the previous level before entering the next level. Each level should be fully readable first to avoid residual images and piles of words.
13. **font space channel**: Accurate main text sharing a vanishing point across floor, back wall, glass or free-standing foreground panel; camera along stroke/The character tone moves forward and the complete word is restored on a new plane,Display B Leave the depth layer on the sides.
14. **Multi-column dynamic poster**: 2–4 Each window is responsible for the characters,Display A, Display B/Utility and color/material;0.25–0.45 It is adsorbed to a grid within seconds, and after it is completely established, it expands from a window to the next scene.
15. **Border ecology**: a main frame, a local corner frame and 2–5 short Marks Grow from character movements, architectural edges, paper seams, or text baselines;Utility Lock the corners so that one edge of the frame becomes occluded for the next shot/Cut edges.

Preview/AE Routes use at least three different mechanisms and form progression: former 20%–40% at least once role/proposition Hero Establish rules → middle character/Point of sale cards upgrade scale, depth or grid → The final title recycling already has a structure. You can't save the only large characters until the end of the film, and you can't just fade in, stick to the wall, or use the same scan for all text.

## 9. Four lines of font discipline

### film narrative

The font is flat and elegant, combined with the surrounding white space and true perspective; character name 18%–35%, title 32%–60%. Dynamics from people/vehicle/doors and windows/The light is blocked and the letters are not continuously flying.

Character cards and director cards use a "restrained theater cast double-layer structure". Position, identity or `STARRING / DIRECTED BY` Make a scaled-down version of the name in the same font:

- name is Display B Main floor, hosting the entire group of approx. 70%–80% visual weight; position, identity, English equivalent or `STARRING / DIRECTED BY` yes Utility, bear approx. 20%–30%. Utility The character height is usually the same as the character height of the name 22%–38%, but must remain clear and readable.
- The main and secondary layers are distinguished in at least two of the six items: font size, font type, font weight, font width, and font spacing. Recommend "High Contrast Serif Names" + Small wide spacing humanistic sans serif/italic serif identity", or "medium weight wide sans serif name + Small narrow body/"Equal-width identity"; cannot be distinguished by color depth alone.
- Each film only chooses one main arrangement method to run through all characters and director cards:`Small on the top and big on the bottom`(The identity of the small one is on top, the name of the large one is on the bottom),`Same side line and wrong level`(Shared left line, identity indented half a character width),`Side signature`(Short vertical or horizontal lines connect the small identity and the large name). The main layout method remains unchanged, only the left side is switched according to the blank space of the scene./Place right.
- When the Chinese name is the main one, complete and clear Chinese fonts can be used as the main bearing, and the English name or identity should be formed with narrower, lighter, sparser Latin characters to form a sub-layer; when it is pure English, the name can be in uppercase and lowercase or contrasting width, but the position and name should not be arranged in the same all-capital bold font.
- The main and secondary layers share a clear compositional axis or optical edge; the line spacing is tight but not crowded, and the name can be divided into two lines to create a slight scale difference, but only one maximum word is retained on a single card. Allow an unsemantic thin line, a small dot or an ambient shadow as an alignment mark, without adding new text or stacking decorative boxes.
- The name is first fully revealed with occlusion, focus or natural light,Utility Can be made in advance 0.08–0.18 A typographic anchor point is established in seconds, or appears simultaneously with the name; after completion, only a slight spacing expansion, focus exchange, or light and shadow pass is allowed, and then reading is stable. Character-by-character bouncing, continuous rotation, malfunctioning word splitting, huge three-dimensional extrusion and multi-layer repeated word arrays are prohibited.

final Prompt The selected main arrangement, name and Utility The font combination, visual weight, font size relationship, aligned edges and the only dynamic response; just writing "big name, small position" is regarded as incomplete film narrative cast design.

### Real-shot dynamic graphics synthesis

Font is the main visual event. Use at least three dynamic mechanisms, three spatial relationships, and three layers of font characters for character cards, selling point cards, and film titles; write camera tracking, perspective, occlusion, and reflection every time/Contact shadow, depth of field and motion blur. Space words cannot be reduced to wall signs, nameplates, floor stickers or ordinary subtitles.

### Imaginary world special effects

Hero Can be occupied 45%–80%, use empty/solid, wide/narrow or serif/sans-serif word contrast. Wonders, buildings, models, stars, particles or media must pass before and after the characters; the giant characters bear the world scale, but the character cards still use independent Display B, you cannot have only one giant character template for the entire film.

### Edit collage

The precise title maintains a unified font shape, and the surrounding allows for a mix of large characters, vertical layout, handwritten annotations, typewriter signatures, geometric blocks, and unreadable newspaper clipping textures. At least two font sizes and two font characters appear on each page; overprint offset, cross-paper seam, cropping and paper edge blocking only work briefly, and then accurate reading is restored.

## 10. Final title and review

- Trailer final title stable 1.4–2.0 Second;Opening Title Stablize 1.8–2.4 Second. Title and World/figure/Media co-exist, do not default to pure black Logo Page.
- The final title inherits the axes, materials, paper edges, particle trajectories, reflections or font strokes that have appeared previously, without suddenly changing to a third set of fonts.
- Are the two levels of bilingualism clear, accurate, and hierarchical?
- Whether to strictly implement the user selected `TEXT_CONTENT_MODE`, didn't you add short sentences temporarily to make up the beat?
- Each character/Do the director cards have clear main titles and subtitles mapped to fixed font roles?
- Display A, Display B, Utility Are there at least two significant differences?
- Whether to expand the skeleton, font width, font weight, kerning, and endpoints character by character/Strokes, tone, texture, color, scale, space and dynamics, rather than just abstract style words?
- Whether to also have full screen/Three text levels: nearly full screen, medium size and small size;Hero Does it appear once in the middle and early part instead of just leaving it at the end?
- COLOR SCRIPT, GRAPHIC KIT Are spatial relationships continuously reused across shots and entered into transitions, rather than changing templates for each shot?
- AE Are there three dynamic processes other than static branding and fade-in?
- Does the collage retain mixed layout, typographic textures, and accurate main titles?
- Are all names, character identities, titles, translations, capitalization, and line breaks consistent between whitelist and shot-by-shot?

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
