---
name: omniailab-promo-cinematic-title-sequence-case-calibration-matrix
description: "Verified Case Calibration Matrix" — detailed rules for the film and series opening title (title sequence) direction: select exactly one primary_calibration per generation.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
User manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Verified Case Calibration Matrix

Select exactly one `primary_calibration` per generation. The matrix preserves the methods that already produced the target image in user cases: medium formula, cinematography/layout, materials, typography relationships, effects chain, transition seeds and musical character. It does not preserve case-specific titles, actors, real-world works, brands or complete stories.

Calibration is not "copying the case prompt," nor is it chosen by genre words such as romance, sci-fi or campus. First determine the `OUTPUT_MODE` and the four main routes, then pick a case within that route; a user-approved realistic narrative result calibrates only `cinematic_narrative` and must not become a unified aesthetic standard for the other three routes.

## 1. The 12 Calibration Modes

| id | Main route | Verified visual result | Must inherit | Must replace/exclude |
| --- | --- | --- | --- | --- |
| `N1_bright_road_cast` | Cinematic narrative | Bright open road, a friendship of three, environmental cast credits, main title in sunset through a car window | 35mm, wide vistas, natural warm light, perspective text on sky/eaves/road, vehicle/road-sign occlusion, guitar and natural sound | Original title, names, the travel vehicle, fixed locations; for trailers, add trigger/obstacle/choice |
| `N2_period_profession_cast` | Cinematic narrative | Period ensemble of a profession, morning light in a hangar, mechanical action, a true departure | Large format, 40/50/75mm, period objects, lateral moves along structures, low-angle tracking, prop occlusion, orchestra and mechanical sound | Aviation profession, names, era-specific props; for trailers, add mission change/cost |
| `N4_sunlit_coastal_romance_cast` | Cinematic narrative | Bright coastal romance, two characters introduced separately, convergence through everyday actions, main title in open space | 35mm, cream white/sea blue/pale yellow, generous negative space, action settings such as bookshop/harbor/street, fabric/wheel/foreground occlusion, object handoffs, light cinematic score | Original title, names, the fixed couple, fixed coastal locations; reference-image scenes per Gate 3 occupy only one segment or are strictly locked |
| `V1_photoreal_impossible_world` | Speculative VFX | A giant anomaly in a real city, caustics/refraction, characters' awe and action, main title inside the medium | 70mm, traditional optical compositing, real weight, one physical law, three layers of scale, hollow/solid giant type, low strings and medium sounds | Inverted ocean, whales, original title, fixed city; never cut the spectacle in the name of "realism" |
| `G1_urban_live_action_ae` | Live action + graphics | Multi-location urban live action, multi-window characters, kinetic typography, glass/spatial layers, optical merging | Foreground/midground/background compositing, 3–5 people or a justified single lead, 5 plate types, three type layers, three type processes, tracking/occlusion/reflection, mature pacing | Original names, specific city, fixed gold palette; must not degrade into wall signage and a single heavy black typeface |
| `V2_miniature_fantasy_world` | Speculative VFX | A miniature world generated from maps/book pages, real macro, material-particle assembly, model poster | Handmade models, parchment/wood/stone/brass, warm-cool separation, material → model → interior space, page transitions, fantasy orchestra | Existing magic schools/IP, original taglines, castle designs, characters; must not become game CG |
| `C1_romcom_editorial_map` | Editorial collage | City map, character cut-outs, red relationship lines, Polaroid tabletop, romantic film poster | French New Wave, 60s–70s magazines, map folds, envelope/photo stacks, relationship lines, neo-jazz/indie pop | Original names, fixed couple's story, map place names, magazine body copy |
| `V3_retro_space_archive` | Speculative VFX | Deep-space negative space, mechanical objects, engineering surfaces, astronomical photos, ice-blue orbits, geometric deep space | 70s space-archive mood, black negative space, kraft paper, orbital particles, photo/mechanical entry points, pipe organ/piano | Existing sci-fi films, directors, characters, mission names, scores; must not become a flat archive pile or fake UI |
| `C2_anime_punk_zine` | Editorial collage | 2D anime, torn paper/Xerox/halftone, red connecting lines, mixed giant type, animated poster | Anime-film feel, punk zine, photocopy noise, halftone, overprint, scan distortion, paper-cutout parallax, train/wind/shutter sounds | Credited existing anime styles, original characters, Japanese titles, cities; must not become clean vector animation |
| `C3_youth_diary_album` | Editorial collage | Old diaries, campus photos, specimens/letters, a coming-of-age timeline, album end state | Youth documentary realism, Super 8, old paper/pencil/specimens, page flips/photos, indie folk | Original characters, school names, title, specific coming-of-age plot; must not become an ordinary romance music video |
| `G2_campus_ensemble_ae` | Live action + graphics | Campus live action, character cards, note/window compositing, ensemble quick cuts, photo-wall title | Protection of live-action characters, 6 campus plate types, a mix of notes/Polaroids/highlighters with spatial type, handwritten Marks, clear pacing | A full 20-person roster, original names, school name, fake full-cast fine print; still requires three type layers and AE binding |
| `C4_european_art_editorial` | Editorial collage | Black-and-white city/people, projector light, magazine spreads, red-black geometry, fashion film poster | European art cinema, B&W photography + warm beige paper + deep red/silver, projection/page flips, editorial serifs, neo-jazz | Real brands, original names, specific city, magazine body copy; even suspense subjects must not become an evidence board |

## 2. Fixed Selection Order

```text
OUTPUT_MODE → main route → primary_calibration → calibration_base → project variables → shot/layout/typography/music compilation
```

1. If the user says "opening titles / cast credits / Opening Title," choose `opening_title`; if they say "a 15-second trailer / teaser / trailer," choose `single_clip_trailer`.
2. Choose among the four routes by the main image carrier: continuous live-action performance, live action + AE, speculative world/model/space, or paper/photos/magazine.
3. Pick the single closest case only within the selected route.
4. Subject matter only modifies characters, events, locations, objects and exact copy; it never changes the main medium in reverse.
5. You may borrow one local mechanism from a second case — e.g., N1 borrowing C4's motivated projector light; you may not borrow a second complete palette, typography, layout, music and end-slate structure.

### Common Ambiguities

- "Sci-fi epic" is not a route: giant anomaly in a real city → V1; handmade models/miniature stage → V2; deep-space machinery, particle orbits and 3D tunnels → V3; paper space-archive spreads → editorial collage, re-choosing the base from C1/C4.
- "Retro" is not a route: continuous period live action → N2; live action + high-end motion graphics → G1/G2; paper/photos/magazine → C1/C3/C4; 2D anime photocopy zine → C2.
- "Romance/campus" is not a synonym for collage: continuous performance → cinematic narrative; live-action characters + motion-graphics packaging → G1/G2; only when paper and photos become the main imagery → C1/C3/C4.

## 3. CALIBRATION_BASE_LOCK

| calibration | Sole base | Irreplaceable image organization |
| --- | --- | --- |
| `N1_bright_road_cast` | `live_action_road_movie` | Continuous road/journey live action, character action, environmental negative-space text |
| `N2_period_profession_cast` | `live_action_period_profession` | Continuous period live action, professional action, mechanical/architectural occlusion |
| `N4_sunlit_coastal_romance_cast` | `live_action_coastal_romance` | Continuous bright live action, characters acting separately, convergence via objects, reference scene appears once, open title composition |
| `V1_photoreal_impossible_world` | `photoreal_impossible_world` | Real space, one impossible law, character action and three layers of scale |
| `G1_urban_live_action_ae` | `live_action_multiplane_motion_graphics` | Multi-location live action, multi-window, kinetic typography, glass/geometric depth layers |
| `V2_miniature_fantasy_world` | `miniature_crafted_world` | Handmade models, macro depth of field, real materials generating space |
| `C1_romcom_editorial_map` | `map_archive` | Map/route/envelope/Polaroid relationship layout |
| `V3_retro_space_archive` | `abstract_spatial_archive` | Black negative space, mechanical entry points, engineering surfaces, star charts/orbits and deep space |
| `C2_anime_punk_zine` | `punk_anime_zine` | Anime slices, Xerox/halftone/torn paper/overprint zine layers |
| `C3_youth_diary_album` | `diary_album` | Diaries, albums, specimens, pencil and a coming-of-age timeline |
| `G2_campus_ensemble_ae` | `live_action_campus_motion_graphics` | Campus live action, character cards, multi-window, note/Polaroid AE compositing layers |
| `C4_european_art_editorial` | `magazine_editorial` | B&W photography, warm beige paper, projector light, deep red/silver geometric spreads |

Internally write the `calibration_base` first, then compile. If a cross-row combination appears — C4+map_archive, C1+magazine_editorial, V2+abstract_spatial_archive, V3+pure tabletop collage, etc. — stop and re-select; "fusion" cannot be used to bypass the base lock.

## 4. OUTPUT_MODE_ADAPTATION

The same case uses different information density depending on mode:

| Main route | Opening Title | Single-clip Trailer |
| --- | --- | --- |
| Cinematic narrative N1/N2/N4 | No shot count; text per `TEXT_CONTENT_MODE`; complete action, cast readability, world and departure take priority | No shot count; text per `TEXT_CONTENT_MODE`; merge trigger, obstacle, action, escalation and choice into the fewest necessary complete performances and natural cut points |
| Live action + AE G1/G2 | 5–8 states; text per `TEXT_CONTENT_MODE`; character cards and visual identity take priority | 8–11 states; text per `TEXT_CONTENT_MODE`; characters, graphics and story events escalate continuously |
| Speculative V1/V2/V3 | 5–8 states; text per `TEXT_CONTENT_MODE`; physical law and spectacle take priority | 7–9 shots; text per `TEXT_CONTENT_MODE`; add affected characters, cost, action and an unresolved choice |
| Collage C1–C4 | 6–9 states; text per `TEXT_CONTENT_MODE`; cast/layout assembly takes priority | 8–12 states; text per `TEXT_CONTENT_MODE`; trigger material, relationship change, action, cost and poster resolution |

Do not use the fact that a case was originally an Opening Title as a reason to write a user-requested trailer as only credits and a title; nor use the trailer as a reason to break the case's verified medium chain.

## 5. VISUAL_PAYLOAD_LOCK

Each primary calibration must inherit the full verified chain from the corresponding style Reference, then be made concrete shot by shot:

```text
CASE CALIBRATION
primary=[single id]
calibration_base=[single base]
output_mode=[opening_title or single_clip_trailer]
inherit=[medium formula, cinematography/space, materials/color, typography relationships, transition seeds, musical character]
scene_or_state_density=[per OUTPUT_MODE_ADAPTATION]
text_content_mode=[basic_cast / basic_cast_plus_hook / user_exact; use the user-confirmed exact text card by card]
hero_effects=[4–6 motivated, memorable hero effects]
support_effects=[8–14 physical/material/compositing feedback effects]
replace=[project characters/subjects, events, world, exact text, project palette variables]
exclude=[case-specific entities, existing IP, a second complete visual system]
```

Cinematic narrative does not enforce a shot count; complete performance and causal readability come first. `multi_scene` must establish at least 3 instantly distinguishable locations/action settings, which can be carried by longer continuous performance or natural cuts, without fragmenting cuts just to hit a number. Live action + AE, speculative VFX and editorial collage must form at least 5 instantly distinguishable environments/scales/layouts, using the state density of their respective References. Adjacent segments must change at least three of: location/carrier, shot size/viewpoint, light and color, character action, material, typographic process.

For each Hero effect, write its visible source, path, contact object, result and end state; each major shot also gets 2–3 supporting feedback effects. Film grain, color grading, ordinary shadows, depth of field and "premium feel" cannot serve as Hero effects.

## 6. TYPOGRAPHY_CALIBRATION

A case locks only the "typography relationships," not a single family for all text:

- N1/N2/N4: Environmental cast credits are restrained, but Display A, character-card Display B and Utility still need a clear hierarchy.
- G1/G2: Choose one three-layer scheme from `typography-and-credits.md`; at least three type processes and three spatial relationships. Gold spatial type is only an optional material, not the default answer.
- V1/V2/V3: The giant Hero type and character/selling-point cards must differ in width, weight, solid/hollow or serif relationship; never use just one giant typeface for the whole piece.
- C1–C4: The exact title stays stable; around it may mix large type, vertical text, handwriting, typewriter, editorial serifs and Marks; never collage the exact title from random clippings.

Language follows only the confirmed result of Gate 2: for Chinese-English bilingual, design the Chinese primary layer and English secondary layer separately in structure, weight, tracking and scale; for English only, keep only English. English/Japanese in a case belongs to the case content only; it cannot override the language Gate, nor choose for the user when the Gate fails.

## 7. Verified Camera Movement and Transition Seeds

First inherit the primary calibration's seed, then use `cinematography-and-transitions.md` to fill in the start point, path, end point, cut point, inherited elements and sound bridge:

- `N1`: Low-angle lateral move/side tracking → vehicle foreground occlusion → road-sign/building occlusion → shutter or sunlight exposure → car-interior/doorway frame → title revealed in glass reflection.
- `N2`: Lateral move along mechanical structure → occlusion by large components → toolbox/hatch closing → low tracking along wheel assemblies → dust/steam dispersing → true departure into a large space.
- `N4`: Establish via coastal traffic/foreground occlusion → characters separately complete actions and name cards in their everyday spaces → per Gate 3, the reference environment appears by default in only one of those scenes → fabric/doorframe/mast/wheel occlusion swaps into at least two divergent locations/action settings → object handoff and convergence → resolve on the title in open space, without forcing a replica of the reference image's composition.
- `V1`: Ground-level push-in → anomalous shadows/caustics lead → follow the eyeline tilting up → rise/descend/pass through the medium → occlusion by giant object/water surface → stable title reveal inside the medium or at a new scale.
- `G1`: City descent/architectural axis → multi-window slicing and expansion → passing through glass → text revealed by reflection/depth-of-field exchange → type-block recomposition/stroke transition → optical merging of multiple plates.
- `V2`: Overhead on real materials → descend into the model → book page/map hard transition → particles assemble along materials → pass through the model interior → pull back into a model poster.
- `C1`: Map folds into an envelope → photos collide into Polaroids → photo stack expands → red line becomes mask/baseline → materials flow into the poster.
- `V3`: Mechanical/record circular entry → engineering surfaces/photos create depth → orbital particles pull → pass into photo/tunnel → particle lines or title strokes slice → end slate in celestial/character/text space.
- `C2`: Torn paper/photo slides in → ink marks/scan bars → magazine page flip/film strip sweeps past → mixed large type and overprint → animated poster freeze.
- `C3`: Leaf/paper mask → textbook closes → push into photo/eye/tree grain → album page flip and sunlight exposure → memory poster freeze.
- `G2`: Campus aerial establishing → multi-window/note character cards → match-on-action cuts between clubs and locations → highlighter/sticker/spatial type escalation → ensemble photo wall merges with the title.
- `C4`: Projector light establishes → circular light wipe from a film reel → hard cut to city poetry → magazine page overlay → red-black-silver geometric alignment → photography and type freeze into an art poster.

You may add one graphic match, match on action, causal cut or sound bridge to a seed; you may not replace the main medium, the entire transition chain or the final end-slate approach.

## 8. Music Inheritance Boundaries

Inherit only the case's main character and 2–4 timbral anchors; do not copy existing melodies, and do not lock BPM, time signature, key, chords or second-by-second orchestration. Regardless of whether the case was originally written as ambient, it must ultimately compile into a complete 15-second short cue: opening motif → mid-section build → late variation/added layers/brief drop-out → title climax and a clear ending. Ambient sound, page flips, machinery, wind, water and whooshes serve only as sync layers and cannot replace the BGM.

## 9. Pre-Generation Calibration Check

- Was OUTPUT_MODE and the main route decided first, then a single case chosen; was the route not misled by genre words like "sci-fi / romance / campus / retro"?
- Is only one complete base inherited, with a second case contributing at most one local mechanism?
- Do user-approved N1/N2/N4 realistic results affect only cinematic narrative, without turning AE, speculative and collage all into restrained live action?
- Was the full verified chain of the corresponding style Reference read, rather than just copying the summary words in the matrix?
- Do shots/states match the output mode; does text strictly match `TEXT_CONTENT_MODE`; does the trailer use imagery to fill in the causal story without breaking the medium?
- Does cinematic narrative change scenes only when the action setting, obstacle or outcome changes; do the other three routes have at least 5 different environments/scales/layouts? Are there 4–6 Hero effects and 8–14 supporting feedback effects?
- Does typography inherit the case relationships while still having 2–4 distinct roles; is the default language Chinese-English bilingual?
- Is the transition seed preserved, with start point, path, cut point, inherited elements and new landing point filled in?
- Does the music keep the case's character but become an original 15-second short cue with a clear arc and a definite ending?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
