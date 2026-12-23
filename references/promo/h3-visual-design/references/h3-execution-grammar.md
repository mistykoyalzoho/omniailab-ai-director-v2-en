---
name: omniailab-promo-h3-visual-design-h3-execution-grammar
description: "H3 Font packaging generation instruction execution syntax"—— Dynamic visual design (font packaging/tracking vision/hand-painted fusion) Directional details: This document only stipulates MiniMax H3 A visible, audible, and timeable language that can be directly executed.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# H3 Font packaging generation instruction execution syntax

This document only stipulates MiniMax H3 A visible, audible, and timeable language that can be directly executed. style knowledge from corresponding styles Reference Read, font skeleton and combine from `typography-system-library.md` Read.

## 1. input and output boundaries

- Duration:4–15 Seconds integer.
- Frame:16:9 / 4:3 / 1:1 / 3:4 / 9:16 / 21:9, confirmed by the user.
- Resolution: Default 2K; Only change if explicitly requested by the user and if the current capability summary provides available gears.
- Reference video: single segment 2–15 seconds, at most 3 segments, the total does not exceed 15 Second.
-  9 Zhang; the most reference audio 3  12 indivual.
-  `@picture1`, `@video2`, `@Audio3`
-  Prompt use `working_language`  `agent_curated`  `text_language`  `agent_recommended` `exact_user_text` 
- Target 5600–6200  7000 7000 Or prohibit display and generation of instructions when counting cannot be reliably performed. Delete duplicate adjectives first, then merge duplicate identities/

Prompt length gate: count the final string once. If it exceeds 7000 characters or cannot be counted, stop before display or execution. If it exceeds 6200, apply the defined deterministic compression order, recount once, and continue only when the result is within range.

### 

- `talking_head`, oral broadcasting fine editing, oral broadcasting subtitle packaging and subtitle packaging with dynamic effects, the final visual result must be generated and locked by the video MiniMax H3.
- Transcription only provides accurate lines, meaning, stress and time points; the transcribed words are not allowed to be SRT/ASS Or burn subtitles as the packaging result.
- Subtitle processing does not participate in visual packaging. Media compositing is only available in H3 Result after recovery/Mixing of original dialogue, precise cutting or encapsulation is not allowed in H3 before or instead of H3 Draw subtitles, cards and font animations.
- Oral broadcasting defaults to H3 Generate a small amount of tactile sound effects and keep the original dialogue priority; only turn it off when the user clearly does not want to add new sound effects. When you need to restore the exact source audio track, H3 Process the results later.
- oral broadcast 13–15 seconds must be `SPEECH_BEAT_MAP` Completed visible format: Single sentence subtitle base (only one complete meaning group is displayed at a time/One sentence, a long sentence can be folded into 1–2 row) → at least twice Keyword Hero Keyword packaging animation → at least one material pop-up with clear source/original film crop/PiP Evidence card → once the speaker shrinks to the upper left/The small head window in the upper right corner → Character/font final state;Prompt Must write source of material, lines proved by cards, stops/Exit method,mini-head location and twice 2%–3% Synthetic layer micro-motion.

## 2. final Prompt structure

Output in the following order; delete when there is no material `[Reference material description]`:

```text
[Project settings]
[Reference material description] (on demand)
[Core Creativity]
[Subject and Space]
[Font, color and layout system]
[Music and Sound]
[Copywriting System and Whitelist]
[Composition status and picture process]
[Global Continuity and Delivery]
```

`[Project settings]` Must indicate: model, duration, frame, subject type, subject mode,`Screen processing=Keep the original environment/overhead reconstruction/local mixing`, text language and music mode. The subject type does not determine whether to change the scene.

Character allocation:

| area | Suggested characters | content |
|---|---:|---|
| Projects and Materials | 300–500 | Duration, frame, mode, material usage |
| Core creativity, subject and space | 700–1000 | Identity, stage, lens, light |
| Fonts, colors and typography | 900–1300 | TYPE CAST, COLOR SCRIPT, GRAPHIC KIT, SPACE BINDING, COMPOSITION SCORE |
| music | 350–550 | style soundtrack/original sound and cue |
| Composition status and timeline | 2600–3400 | 3–5 visible status |
| continuity and boundaries | 250–450 | Uniformity and few necessary boundaries |

`[Copywriting System and Whitelist]` Use fixed structures. Bundle `SCENE_PACKAGING_COPY` as music skill Lyrics manuscript: first form a continuous semantic, and then separate the text of different font levels from the same manuscript. You cannot list the keywords first and then spell them out into an introduction:

```text
COPY_MODE: user_supplied | grounded_editorial | concept_fiction.
FACTS_FOR_COPY: [Already fromsu-cai/User description confirms the subject category, visible form, material, action, scene and purpose; unknown items are written unknown. ]
SCENE_PACKAGING_COPY: [40–120 A complete product of a word/Scene introduction words, like narration or lyrics, have clear objects, specific characteristics, relationships and viewing focus. write first FACTS_FOR_COPY, and then you are allowed to add conceptual imagination, sensory metaphors or visual worlds that are consistent with the subject; no production instructions are written. You can press "What is it → what specific characteristics/Relationship is worth watching → This piece of packaging imagines how it will be seen" 2–4 sentence.]
COPY_BRIEF: core_subject=[main body]; content_angle=[from SCENE_PACKAGING_COPY Refined unified content perspective]; concrete_cues=[3–6 clues]; tone=[copywriting tone]; language_mix=[agent_recommended / Chinese / English / Mixed]; recommendation_reason=[choose Agent A person's reason for recommendation]; truth_boundary=[Items that cannot be fictionalized]; creative_boundary=[Which are conceptual divergences and which are confirmed facts].
COPY_DECK:
- id=[T1...] | text="[Accurate on-screen text extracted from the introduction or rewritten closely to the original sentence]" | source_span=[continuous phrases in introductory words/sentence] | language=[Chinese/English] | role=[master / secondary / editorial_label] | semantic_job=[Set the topic/Expand/turning point/pack/specific anchor point] | basis=[introductory words/user intent/Lines/Visible facts].
COPY_TRACE: T1→[What is the first sentence of the introduction?/which phrase]; T2→[...];each id Must be able to refer back to SCENE_PACKAGING_COPY Factual anchors or conceptual divergence paragraphs cannot be improvised from font movements, packaging materials or generalized style words.
TEXT_WHITELIST: [Itemize COPY_DECK All accurate text of]. different id Use different words and different semantics; the same word can only be changed in scale, material or cutting within its own character, and cannot be synonymous, word-for-word translation or production process wording.
```

`SCENE_PACKAGING_COPY` First answer "What is the audience looking at and what are its specific characteristics?"/"Relationship, what this package imagines", at least have a natural main sentence and a clear object relationship. You can diverge freely when there is no product information, but it should be written as a conceptual narrative or sensory metaphor, rather than disguised as real specifications, measurement data, user testimonials or functional promises; fictional numbers, models, brands, awards, test results and verifiable performance are prohibited. "Noun + empty verb", abstract concept stacking and random style words are still prohibited.`COPY_DECK`  `COPY_TRACE` 

 Prompt  Reference

```text
[Project settings]
MiniMax H3=2K|[duration]|[]|[]|[]=[Keep the original environment/overhead reconstruction/local mixing]|[]|[]
[Reference material description][ @picture/@video/@]
[Core Creativity][/]
[Subject and Space]
IDENTITY LOCK: [].
[] PRODUCT PROTECTED LAYER: [ Logo].
STAGE/WORLD: [].
CAMERA/LIGHT: []; [//].
[Font, color and layout system][whole TYPE CAST / COLOR SCRIPT / GRAPHIC KIT / SPACE BINDING / COMPOSITION SCORE]
[Music and Sound][Mode / Profile / cue map / Mix]
[Copywriting System and Whitelist][whole COPY_BRIEF / COPY_DECK / TEXT_WHITELIST]
[Composition status and picture process][ COMPOSITION STATE]
[Global Continuity and Delivery][]
```

## 3.

### 

```text
@video1[/action/][space///] Logo
```

### 

```text
@video1 Shot.
```

### 

```text
@picture1[/structure/Material/color///clothing/ Logo //color///key objects]. If the screen processing=Retain the original environment, maintain the original composition, space skeleton, key objects, perspective and light, and only add the packaging layer; if the picture is processed=Overhead reconstruction, ordinary source background will not be used as the final stage; if the picture is processed=Local blending, explicitly preserving regions with local surfaces allowing reconstruction.
```

### font/style pictures

```text
@picture2: Font and typography reference. Only read the glyph skeleton, role contrast, scale hierarchy, color role, graphic carrier, spatial relationship and sporty temperament; do not copy the brand, characters, copywriting or watermarks.
```

For multiple materials, give a main purpose one by one; do not write "refer to all contents".

## 4. Core creativity and main space

For core creativity 1–2 Write the sentence clearly:

```text
[duration], []. [main body]exist[Preserved real environment/local mixing space/rebuild the stage]Finish[clear event];use[], [Screen processing]and[main style],form[3–5]dynamic posters that inherit each other/Spatial composition state; during overhead reconstruction, the camera is[Clear starting point→path→end point]Connect the whole picture, multiple angles and details, and change it to[Original camera anchor point + font layer motion path]; Fonts, graphics, lights and music all come from the same action/cue Trigger; content packaging rather than point-of-sale advertising.
```

`[Subject and Space]` Must write:

```text
IDENTITY LOCK: [Really visible identity characteristics].
STAGE/WORLD: floor=[Material/color]; back_plane=[Material/color]; depth_layers=[forward/middle/background]; vanishing_direction=[direction]; subject_anchor=[Location/axis]; transition_surface=[edge/wall/on paper/Glass/shadow/accent].
CAMERA: [lens/sense of focus/Starting point of scenery] → [truck/orbit/push/rise/pass-through] → [end]; Each time the angle is changed, a new real structure or spatial relationship is revealed.
LIGHT: key=[direction/Soft and hard]; rim=[direction/color]; moving_highlight=[Source → passing part → stopping point]; type_response=[Which layer of fonts responds to].
```

Keep the original environment without rebuilding STAGE/WORLD: video writing `PRESERVE_ORIGINAL_FOOTAGE`, picture write `PRESERVE_SOURCE_FRAME`. Both need to make up for the ground in the original environment./wall/Glass/shelves/shadow/Disappearance direction, font layer depth of field, safe area, and available occlusion edges; these are packaging anchor points, not environment modifications.

## 5. Fonts, Colors and Typography Systems

final Prompt The following blocks must be expanded and cannot just say "Advanced Font Design":

```text
TYPE CAST:
- Display A: [language/Accurate text role]; [Glyph skeleton]; [Character width/Font weight/endpoint/Character tone or character of strokes]; [solid/Stroke/Paper and other materials]; [main color]; [full screen/background/Space title purpose].
- Display B: [and A visible contrast]; [Secondary copy with different semantics/English editorial title/state transition sentence]; [color and scale];Do not reuse Display A text.
- Utility: [Stable skeleton of small and medium fonts]; [and A/B Different uses of real labels, phrases, part names or subtitles].
- Marks: [Duplicates formed only by whitelisted characters/contour/Crop texture, or border without text/arrow/dots/outlets/short term/Graffiti].

COLOR SCRIPT:
- state 1: [background/Display A/Display B/spot color/Subject color relationship].
- state 2: [].
- final: [].

GRAPHIC KIT:
- [2–4 ]: [shape//color/starting point/typography/].

SPACE BINDING:
- relation 1: [/land/Glass/on paper/].
- relation 2: [Who is in front of the subject or the text, who is covering whom, how long it will be covered, and when it will be restored to full readability.].
- relation 3: [accent//].
- relation 4/: [/].

COMPOSITION SCORE:
- [3–5 ]
```

15  2–4 /middle/13–15  `agent_curated` of `COPY_DECK` use 1 Article main title,2–4  3–6  Display A/B/Utility `exact_user_text` 

## 6.

13–15  3–5 9–12  3–4 6–8  2–3 4–5  1–2 indivual.

```text
COMPOSITION STATE N|[start–end]
Frame/subject: [Subject posture, space, lens starting point → process → end point; product complements the real angle/structure].
Type stack: Display A=[master id/precisewen-zi/scale/Location/depth of field/color]; Display B=[different secondary id/precisewen-zi/scale/Location]; Utility=[different editorial_label id/precisewen-zi/]; Marks=[].
Graphic carrier: [///color block//outlets/]from[][][Location].
Space binding: []; [main body/typography/]; [Camera Parallax or Lens Travel].
Motion cue: [music/action/] Hero exist[]Complete and readable; the strongest movement only works[]
Effect chain: [] → [] → [] → [/] → [/].
Resolve/transition: []; [/land//camera entrance].
```

A state can contain both 3–6 There are several synergy layers, but there is only one strongest movement focus. Don't understand "only one main action in a paragraph" as "only one element can appear in a paragraph."

### 15 Minimum visible delivery in seconds

- 1 Sub-full screen or nearly full screen Hero(about 75%–130% screen width);`preserved_architecture_scene` Covered once 55%–85% space Hero, does not use the screen-level title board.
- big/middle/Small third text size.
- 2 More than one glyph character contrasts in different states.
- 1 Sub-subject prospect/wen-zibackground to text foreground/Interchange of levels in the middle ground of the subject.
- 1 A system of borders, columns, strips, color blocks or pattern arrays.
- 1 The secondary font becomes the wall, floor, picture frame, space entrance or lens passing object.
- 1 Secondary spot color inversion, background color switching or black and white relationship inversion;`preserved_architecture_scene` No forced inversion, just take a spot color from real space and keep the environment continuous.
- 1 Second-rate Hero full stable stay 0.55–1.0 Seconds; Chinese long and short press readability is extended.

## 7. Minimum delivery of body and space

This document does not repeat the main rules. Start with `subject-packaging-system.md` Select the spatial strategy and subject branch, and write the identity lock, camera permissions, spatial boundaries and exclusive inspections one by one into the final Prompt;Reuse this document section 5–6 Sections complete the font system and composition status. When the main rules conflict with the current style, the stricter identity protection and original film permissions shall prevail.

## 8. Font and special effects events

Single text layer:

```text
TRIGGER → ENTER → FULLY_READABLE → REACT → DEPTH_OR_LAYOUT_CHANGE → EXIT_OR_SETTLE
```

Combination status:

```text
CUE → CARRIER ENTERS → DISPLAY A/B LOCK TO GRID → UTILITY/MARKS SETTLE → HERO READABLE → ONE FOCAL RESPONSE → ELEMENT BECOMES NEXT STATE
```

Small special effects:

```text
SOURCE → PATH → CONTACT/RESULT → DESTINATION
```

The source can be the subject edge, real highlight, gesture, mirror edge, paper seam, glyph baseline, audio retake; the destination can be the same source, text edge, stage surface, or graphic component of the next state. Don't use `or NO EXTRA EFFECT` Omit packaging for the model; after selecting the style, write at least one specific effect chain.

## 9. language execution

Create the same one first `content_angle`: Complete first `FACTS_FOR_COPY → SCENE_PACKAGING_COPY → COPY_TRACE`, and then let the main title set the topic, and the secondary copywriters start the actions respectively./A relationship, a specific observation, a transition or a conclusion, a label anchors a real object, part, material, place, sound or state.13–15  1 Article main title (Chinese usually 6–14 word, english 3–8 word),2–4 Article sub-copy (Chinese usually 8–22 word, english 4–10 words) and most 3 bar edit tag;9–12  5–8 different words,4–8  3–6 strip. Different layers may not be rewritten synonymously, translated word-for-word, or simply replaced with an adjective.

Execution of every copy `HUMAN_SPEECH_CHECK + POSTER_READ_TEST`: There are clear objects and relationships, and they still look like real titles, observations, feelings, attitudes or labels without animation; no fictitious identities, data, functions, prices, awards, places of origin, experiences or specific events are allowed.`Still life with light / approach gently / structural priming / Bass on line / Wind sense online` This kind of pseudo-poetry without complete relationship/fake product words, and `GALLERY / ROOM / FUTURE SPACE / FLOW / GRID / LINK` This type of English fill-in-the-blank without context must be rewritten. You cannot just replace one word and continue the sentence pattern. Protection rule words (such as "structural integrity, component relationships, transparency maintenance") can only be left for internal inspection and cannot be entered. `SCENE_PACKAGING_COPY`, `COPY_DECK` or `TEXT_WHITELIST`.

- All English is not allowed `FUTURE MATTER / ENTER THE UNKNOWN / QUANTUM GALLERY / PARTICLE FIELD 01 / REALITY RECONSTRUCTED / THE FUTURE IS HERE` A kind of universal future cliché without the support of exhibition items; the English editorial layer must also be in `COPY_TRACE` Explain the corresponding Chinese facts in/Relationships or confirmed English names cannot be added just because they look like design words.
- Spatial sequence copywriting uses "a main title to determine the topic → Different sentences illustrate spatial relationships and viewing paths → Chinese and English labels anchor real objects/Material/area/"Light", don't write an unrelated poem for each space.
- `exact_user_text` Keep it verbatim; you can repeat, trace, crop or texture your character, but the key readable state must be complete, and no text is added to make up the quantity or mix it up.

### English

By default, the English in the mix must be a natural editorial phrase, action sentences or specific tags, and add new information that is not available in the Chinese layer to the entire copy; do not translate the Chinese word for word, do not use isolated noun piles or pseudo UI Column. The all-English mode has at least two normal and complete phrase, no more than half of the word tags; after deleting the main body, it can be applied to any technology video stock futurism, fictional exhibition area name/serial number/coordinate/The system status is considered failed. Write down the capitalization, width, weight, endpoints, accents, and spacing; once you've spelled it out completely, you can cut, stretch, stroke, or repeat it within your own character.

### Chinese

The Chinese main title and secondary copy should be written like real people would speak or editors would write: there should be clear objects, actions, relationships or observations, and no "nouns" should be written. + "empty general verb" AI verse. Write clear square black, round black, rough Song Dynasty, modern Song Dynasty, humanistic black, handwriting/Visible structures such as writing skeletons; maintain radicals, stroke intersections, and square centers of gravity. Horizontal, vertical, staggered lines, full-screen single characters, and thickness comparison are available, and extreme English narrow-body compression is not applied.

### Mixed

Used by default for non-oral broadcasting. Specify Chinese main content and English editing layer, or reverse the primary and secondary according to user requirements; the two languages ​​are composed of different Display/Utility Role taking, separate baselines, font sizes and reading order. Two languages ​​revolve around the same `content_angle`, but must express different information, and do not do bilingual translations one by one.

## 10. Music and cue

music modes, style recipes and cue Quantity based on `music-direction-library.md` as the sole source. This document only specifies the final output block:

```text
MUSIC / AUDIO:
Mode: [preserve_original_audio / style_generated_instrumental / use_uploaded_audio_as_rhythm_reference / no_music].
Profile: [BPM, time signature, sound material, energy curve, no lyrics].
Cue map: [4–6 exact point in time] → [camera/main body/Carrier/Display A/B/Recycle].
Mix: [dialogue/ambient sound/Product details priority].
Talking-head only: `SFX MAP` = [accurate time] → [Keyword Hero / Evidence Card / punch-in / layout swap] → [a short touch sound effect] → [dialogue suppressed/recover];At least 3–5 indivual cue, two of which correspond to different Keyword Hero, a corresponding Evidence Card.
```

Pictures or plain text are generated without writing `Audio: N/A`. Each composition state is bound to a main cue;Don't click on each word one by one.

## 11. continuity and delivery

`[Global Continuity and Delivery]` Write forward continuity first:

```text
Subject identity is consistent at all angles; stage material and disappearing direction are continuous;Display A/B/Utility The glyph roles are not interchanged; the color roles are COLOR SCRIPT switch; every Carrier/Light effects have a source and a destination; at least one element from the previous state enters the next state.
```

Write down the few boundaries this project really needs: don't make up selling points/price/CTA, no readable text outside the whitelist will appear, and the identity of the subject will not be destroyed; the content of the original film will not be changed when the original film is locked. Don't repeat dozens of synonymous negative sentences.

## 12. Check before generating instructions

- Whether the settings all come from user confirmation, whether the reference ratio is only for information; whether the resolution is not clear when changing files. `2K`.
- Whether Chinese is used in the end, whether it is counted character by character and `<=7000`; Whether the target falls on 5600–6200, whether exceeding the hard cap has prevented instructions from being generated.
- Does it have TYPE CAST, COLOR SCRIPT, GRAPHIC KIT, SPACE BINDING, COMPOSITION SCORE.
- 13–15 Is there any non-verbal broadcast in seconds? 3–5 indivual `COMPOSITION STATE` and 2–4 font character.
- Whether to include large, medium, small and full screen Hero
-  `FACTS_FOR_COPY` `SCENE_PACKAGING_COPY` unknown
- `COPY_DECK`  id  `source_span` and `COPY_TRACE`
- `COPY_BRIEF` 13–15 Is there any non-verbal broadcast in seconds? 1 2–4  3 
- Display A/B/Utility  UI 
-  phrase
-  `COPY_DECK`.
- 
-  effect chain  `NO EXTRA EFFECT` 
- picture/typography/ cue/
-  H3  H3 
- / Keyword Hero/crop/PiP / mini-head  `SFX MAP`.
- 
-  `subject-packaging-system.md` This body check and the current style Reference Exclusive inspection.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
