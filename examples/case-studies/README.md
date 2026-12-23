---
name: omniailab-case-studies-index
description: Case Study Library Index - Six commercial-grade AI filmmaking practical reviews and staged navigation guide.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Case Studies · Index (AI Filmmaking Practical Reviews)

> **Companion Illustrations**: `examples/images/` (49 images, approx. 2.4 MB) - Directly showing the things that are hardest to explain with text alone (how character sheets are arranged, how states are divided, what spatial blocking diagrams look like, what color drift looks like, what moving objects "looking like texture mapping" look like). **For the index and keyword reverse-lookup table, see [`../images/INDEX.md`](../images/INDEX.md).****Hard Rule: Whenever citing a specific standard from a case study, you must simultaneously show the corresponding image to the user.**

What is stored here are **prompt writing methods and problem-solving solutions** verified in the public production reviews of **true commercial-grade AI short films**. They are not reference reading materials; they are **finished blocks that can be copied in their entirety**.

## Six Case Studies

| Case Study | What It Looks Like | Its Hardest Challenges | What This Library Provides |
|---|---|---|---|
| [`CASE-A_realistic-crime-film_night-scene-and-optics.md`](CASE-A_realistic-crime-film_night-scene-and-optics.md) | All-AI realistic crime short film, New York night scene + Afghanistan daylight dual timeline | **Baking darkness and lens personality into still frames**; 90% of the frame is black, performance lives entirely within a single eye | Style prefix, optical blocks, night scenes and sky cropping, complete video prompt skeleton, performance task blocks, spatial blocking diagram connectors, audio locking blocks |
| [`CASE-B_hong-kong-neo-noir_color-and-combat.md`](CASE-B_hong-kong-neo-noir_color-and-combat.md) | 1990s Hong Kong neo-noir, 2 minutes, one room one night | **Color cast battle** (cool greens repeatedly pulled into warm yellows by the model); **Three moves to master combat** (AI video naturally shatters it) | Style prefix, cool tone positive sentences, reference image "turn off" sentences, reference division of labor statement, door/scale/hand quantity checklist, stair-walking and gait locks, combat vector sentences, frame chains and one-shot timelines |
| [`CASE-C_indoor-ensemble-long-dialogue_one-room-multi-shot.md`](CASE-C_indoor-ensemble-long-dialogue_one-room-multi-shot.md) | Approx. 20-minute realistic short film, anchored by **a long four-person dialogue in a single room**, cutting sharply into genre worlds three times | **Stability in multi-shot single-room scenes**: Same room, four characters, dozens of shots—faces, voices, seating, and line of sight must not change | **A complete 14-segment finished prompt** (including segmented timing beats, line-of-sight blocks, positive locking blocks), script stress-test output sample, audio bible block, asset scene suffix, diagram-overlay shot usage |
| [`CASE-D_feature-film-grade-project_137-scenes-and-600-assets.md`](CASE-D_feature-film-grade-project_137-scenes-and-600-assets.md) | 1-hour 54-minute feature film: **137 scenes / approx. 600 assets / over 400,000 generations** | **Consistency is the entire job**: Across hundreds of scenes, faces, rooms, and voices must not change | Two dialogues written separately (image vs. video), year is a hard rule, **shot list four-group cards**, master lens + GEO spatial map + compass sentences, **full text of a real prompt in 16 segments**, ten field-of-view anchors, rule and bad-shot criteria, ten to fifteen rules, generation supervision |
| [`CASE-E_feature-film-grade-project_StylePrefix-and-performance.md`](CASE-E_feature-film-grade-project_StylePrefix-and-performance.md) | 95-minute feature film: 15 characters / budget under $500k / generated 14 days after asset readiness | The same class of consistency issues, but providing **directly copyable Style Prefixes** and **fully filled skeleton text** | **Finished Style Prefix (verbatim usable)**, a 16-segment **fully filled** real prompt, finished GEO spatial map, 'Exactly N Characters' header, four-part dialogue format restricted to audio segments, writing actions rather than feelings + split-phase blinking + three signs of living performance, giant scale anchor, threshold transition |
| [`CASE-F_animated-short_3d-previs-and-hand-drawn-backgrounds.md`](CASE-F_animated-short_3d-previs-and-hand-drawn-backgrounds.md) | 4.5-minute **hand-drawn style animated action short film**: stylized 3D characters running through a watercolor world, with road chases, pursuits, and group battles crashing in one after another (approx. 14,000 assets / five acts) | **How to make animation lines clean without blurring**: moving objects "looking like texture mapping" the moment they move, hand-drawn environments looking flat and dull, characters being invented out of thin air, still frames looking great but falling apart in motion | Medium and style **power-separation blocks**, full-film **lighting formula** (golden hour side-backlight + long shadows), **motion caliber blocks** and the five-piece animation principles, **360° turn-around video** asset specifications, **video test cards** for movable assets, storyboard split-labor annotations, five-act asset share reading method |

## When to Call Upon This Library

| Timing | What to Take From Here |
|---|---|
| **P1 Lock full-film style** | Take the writing of "Style Prefix" and criteria for "choosing film stocks to examine dark-area color casts" (CASE-A 3.1, CASE-B 2.1) |
| **P1 / P4 Resolve "shadows won't crush" or "colors drifting"** | CASE-A's "two night scene sentences"; CASE-B's "cool tone positive sentences" and "write 'turn off' for unwanted things in references" |
| **P4 Output first frame (optics and exposure)** | CASE-A's "optical block" (paste the entire block to the end of the plate prompt) |
| **P5 Write video prompts** | CASE-A's "complete skeleton" (referenced against the 16-segment block order in `PROMPT-DOCTRINE SKILL.md`); CASE-B's "physics sentences" and "walking/stairs" segments |
| **P5 Combat shots** | CASE-B Section 5: Action vector sentences, frame chains, one-shot timelines, slow motion disabled (paired with `COMBAT SKILL.md`) |
| **P5 When spatial blocking is unclear** | CASE-A's "connector block" template (paired with `BLOCKING SKILL.md` Appendix C) |
| **P5 Audio / Voiceover** | CASE-A's "audio locking block" template (paired with `ASSET-SYSTEM SKILL.md` Section 5) |
| **Running feature films / many scenes (dozens or more)** | CASE-D and CASE-E: Shot list cards, master lens + spatial map, year rules, log and iteration discipline, generation supervision |
| **Need a ready-to-use full-film Style Prefix** | CASE-E Section 1 (finished product, verbatim usable); color scheme specifications see its 60:30:10 |
| **Need a template with all 16 block sequences filled** | CASE-D Section 5 (suspenseful single shot) / CASE-E Section 2 (ensemble + giant scale) |
| **Making animation / 2D cartoons / 3D game engine rendering / 3D + hand-drawn mix** | Medium determination and division of labor criteria in `references/ANIMATION SKILL.md`; finished blocks see CASE-F Section 1 |
| **Moving objects "looking like texture mapping" upon motion, hand-drawn environments looking flat and dull** | `ANIMATION SKILL.md` Sections 2 and 3; finished blocks see CASE-F 1.1 (power separation) and 1.2 (lighting formula) |
| **Unsure which shots need 3D previs versus generation** | Division of labor criteria in `references/ANIMATION SKILL.md` Section 1; storyboard annotation block see CASE-F 1.8 |
| **Animated character cross-generation consistency is poor / characters invented out of thin air by the model** | **360° turn-around video** asset specifications in `references/ANIMATION SKILL.md` Section 4; finished block see CASE-F 1.6 |
| **Animation action looks like a "moving puppet" without rhythm** | The five-piece animation principles in `references/ANIMATION SKILL.md` Section 6; finished block see CASE-F 1.4 |
| **Severe scheduling misjudgment, unsure which act budget is spent on** | **Act-based asset share reading method** in CASE-F Section 3 (heaviest two acts consume 70%) + `FEATURE-PRODUCTION SKILL.md` |
| **Singing / rap segments, lip-sync mismatch** | `references/MUSIC-SCENE SKILL.md` (sing-first-act-later, 12-second blocks, turn off generated audio, lip-sync lock and mouth ownership) |
| **Script not finalized / want a preliminary script structure check** | Five-element engine in `references/SCENE-ENGINE SKILL.md`; output sample see CASE-C Section 2 |
| **A scene spans dozens of shots in the same room** | CASE-C: Audio bible block, asset scene suffix, segmented timing beats, line-of-sight block, positive locking block |
| **Shot focal length / perspective drifting, unsure which lens to choose** | Field-of-view anchors and result stack in `references/OPTICS SKILL.md`; finished block see its Section 4 |
| **User asks "What does XX look like" / unclear / no concept** | Keyword reverse-lookup table in [`../images/INDEX.md`](../images/INDEX.md) -> **Show image first, then explain the standard** |
| **Need to check states / character sheets / diagrams / color comparisons** | `examples/images/`: `TRG-02`, `CHB-03`, `HG-03`, `RF-03`, `PR-06`+`PR-07` |
| **Encountering a specific glitch** | Directly flip to the "Problem -> Solution" checklist at the end of the corresponding case study |

## Usage Discipline

- **Blocks can be copied in their entirety, but must be changed to your own asset tags and project facts** (named according to `@char_` / `@loc_` etc. in `ASSET-SYSTEM SKILL.md`).
- **Style prefixes, optical blocks, and color sentences are all "positive statements"** - this library provides no negative templates, because models are weak with negation (see `PROMPT-DOCTRINE SKILL.md` Iron Rule 1).
- **Proportions, durations, and model names in case studies do not go into the prompt body**, serving as descriptions only; actual parameters are set in the platform UI.
- The original text was in English; this library rewrites it following the **Chinese positive prompt** standard of this skill, removing original project and author identifiers; **methods are drawn from public production reviews**.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) - Unauthorized copying, dissemination, or secondary distribution is prohibited.
