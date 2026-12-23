---
name: omniailab-promo-h3-visual-design-typography-system-library
description: "Kinetic Typography System Library | H3 Executable Rules": detailed rules for the kinetic visual design direction (type packaging / tracked visuals / hand-drawn integration). Read this file when generating the final Prompt.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Kinetic Typography System Library | H3 Executable Rules

Read this file when generating the final Prompt. It is not a list of font names. It is a "type role cast + scale hierarchy + color script + graphic kit + spatial relationships + motion grammar" that a video model can understand. A standard 15-second package uses 2–4 coordinated roles: the faces must contrast visibly, yet they are reused consistently across composition states. Never swap typefaces at random from shot to shot.

This system is independent of subject type: products, people, Logos, real estate, commercial spaces, live e-commerce scenes, natural environments and talking heads all use the same type hierarchy. Under `preserve_source_space`, treat walls/floors/glass/shelves/doors and windows/shadows/human silhouettes as type anchors; under `rebuild_editorial_space`, extend the same type roles into a new stage and camera corridor; under `hybrid_local_set`, build spatial type on only one local surface. Image treatment changes only the environment and camera permissions. It never removes TYPE CAST, COLOR SCRIPT, GRAPHIC KIT, SPACE BINDING, composition states or music cues.

## 1. Establish TYPE CAST and DESIGN SCORE first

```text
TYPE CAST:
- language: Mixed by default | English | Chinese
- Display A: [primary Hero skeleton, width, weight, terminals/strokes, counters, material, color, scale and spatial role]
- Display B: [second Hero contrasting with A in weight/width/curve vs. straight/serif/handwriting; color, scale and state usage]
- Utility: [stable small-to-mid-size skeleton; captions, real labels, secondary titles or notes]
- Marks: [outline/repeat/crop textures of whitelisted characters, or frames, dots, arrows, halftones, doodles and dashes with no pseudo-text]

DESIGN SCORE:
- scale_ladder: [full-frame 75–130%] + [mid 22–55%] + [small 6–18%]
- color_script: [background, Display A, Display B, spot color, secondary color] → [which state reverses/swaps]
- graphic_kit: [2–4 graphic carriers and their uses]
- space_binding: [at least two relationships among wall/floor/subject/frame/counter/camera entry]
- composition_states: [3–5 states; hierarchy, depth, color and inheritance for each]
- motion_cue: [per state: one main cue, one strongest motion focus, one recovery/inheritance point]
```

H3 Prompts do not name install-dependent fonts such as "use Helvetica / Futura / Didot"; describe skeleton, strokes, width, terminals and counters instead. Display A/B are the two leads reused throughout the piece; Utility and Marks supply reading and graphic rhythm. Pieces shorter than 6 seconds may use only Display A + Utility. Talking-head captions always keep one unified skeleton, but key-point words must be taken over by a clearly contrasting Display role. Do not misread "unified" as one heavy black sans for the whole piece.

## 2. English primary type systems

Write each entry as `skeleton and role; scale/layout; motion; color; use/limits`. After choosing, spell out the visible parameters in the Prompt; never write only the code.

- **E1 Extra-condensed Impact Grotesk | high-impact screen slam**: extra-bold condensed sans, width 55%–72%, weight 850–950, straight terminals/tight tracking/clear counters; Hero 60%–130%, Keyword 20%–35%, stacked/bleeding off edge/vertical/behind subject; presses in from frame edge in 0.12–0.24s → readable 0.55–1.0s → vertical squash to 82% for two frames → reset on hard cut; black/warm white + red/acid green/electric blue; for cool, black-screen Hero, action impacts.
- **E2 Wide Geometric Sans | bright futurism**: wide geometric sans, round O, open C/G, optional single-story a/g, weight 650–820; Hero 35%–70%, Keyword 12%–26%, horizontal long titles/central axis/tabletop perspective; tracking expands on a shared baseline → lands in 0.35s → one light-band sweep → stable exit at normal tracking; cool white/deep navy + electric cyan, or cream white/mint + deep ink; for tech particles, minimalist product spaces.
- **E3 Neutral Neo-grotesk | talking head and explanation**: neutral sans, weight 550–800, normal width, open counters, clear punctuation, same-family Regular as Annotation; Spoken Hero 18%–45%, Annotation 7%–14%, beside shoulder/lower third/edge labels; slides in 0.05–0.12s before the stress → stable while spoken → backing plate scales up 6%–10% once → fades out on the pause; high-contrast black and white over footage + coral/yellow/electric blue; for talking heads, explanation, feature callouts.
- **E4 High-contrast Editorial Serif | premium editorial**: high-contrast serif, thin horizontals and thick verticals, sharp serifs, tall x-height, Hero 650–750, secondary 400–500, paired with narrow sans labels; Hero 45%–95%, secondary 8%–16%, first letter spans the frame/two offset lines; thin strokes trace on → thick strokes fill → readable 0.8s → vertical stretch to 112% once → light wipe; paper white/ink black + burgundy/ultramarine/warm metallic gray; for art objects, collage, glass spaces.
- **E5 Slab Serif Block | mechanical blocks**: monoline heavy slab serif, rectangular feet, weight 750–900; Hero 45%–100%, Keyword 15%–30%, lands like architectural components/horizontal and vertical modules; each line slides in as a whole → snaps to a shared grid → 2–3 frame micro-shake → full hold → reverse breakout; oxide red/ivory/charcoal, or cobalt/paper white/black; for industrial, collage, mechanical spaces.
- **E6 Monospaced Technical | precision callouts**: medium-weight monospaced/semi-monospaced sans, slightly wide tracking, carries only real whitelisted labels, paired with an E2/E1 Hero; Annotation 6%–15%, along real component edges, leader-line endpoints or macro corners; thin line grows from the real component → whole word appears on arrival → one scan → line and text retract together; cool white + electric cyan/acid green on deep slate blue; for tech particles and product details.
- **E7 Rounded Soft Grotesk | fresh, toy-like**: heavy rounded sans, wide face/open counters/round terminals, weight 700–850, paired with light handwriting or same-family Regular; Hero 30%–62%, Keyword 14%–28%, above round platforms/side negative space/short arcs; slides in on an arc at 86% → 106% → settles at 100% → retracts along the same arc; cream white + deep cocoa + mint/apricot orange/coral pink; for fresh, cute and lifestyle products.
- **E8 Modular Stencil Sans | modular slotted type**: modular geometric sans, 6%–12% safe stencil gaps, weight 700–900; Hero 40%–90%, builds an independent external grid from the product axis with at least one main-stem width of clearance; nodes unfold outside the protection zone → the complete word assembles in negative space → gaps light up once → returns to the external grid, never entering seams, touching the body or dismantling the product; black and white + one high-saturation spot color; for tech and cool, not for long sentences.
- **E9 Chunky Playful Display | quirky blocks**: ultra-heavy, uneven widths, rounded corners + local sharp corners, 8%–16% height/width variance, clear counters, paired with E7 and a neutral rounded Utility; two offset lines/enlarged first and last letters/rounded frame/2×3 array; whole word drops to baseline → largest letter stretches horizontally to 115% in 0.18s → back to baseline → rounded frame takes over; purple and yellow, or cobalt/cream white/coral, or the footage's dominant color + its complement; for playful titles, young people and lifestyle content.
- **E10 Casual Marker / Brush | handwritten emotional layer**: uneven marker/short brush, visible stroke entry and exit, slanted 2°–8°, used only as a semantically distinct Display B/Marks, paired with E1/E3/E7; short words across negative space/annotations/same-source underlines; writes on in one direction → holds 0.7–1.0s → stroke extends into a frame/underline → wipes into the next state; for cute, collage, talking-head emphasis; never carries long captions, small text or random signatures.

## 3. Chinese primary type systems

- **C1 Ultra-heavy Square Hei | full-screen type slam**: square center of gravity, monoline strokes, tight face, clear radicals, weight 850–950; 2–4 characters horizontal/vertical, 55%–120%; the whole group presses in → fully readable → 3–5 horizontal slices once, resetting within 2–4 frames; black/warm white + red/blue/acid yellow; for cool and poster headlines.
- **C2 Geometric Rounded Hei | fresh and cute**: rounded monoline, square face, open counters, 2–6 characters; one or two offset lines, 2°–4° angle variance per character with a clear baseline; pops in by semantic group and forms the complete word within 0.4s, the whole word bouncing back only once; cream white, deep cocoa/forest green, mint/apricot orange/pink; for lifestyle, parent-child, food, everyday goods.
- **C3 Modern Song (Songti) | editorial and art**: thin horizontals and thick verticals, triangular/wedge stroke endings, airy face, paired with a neutral Hei at 25%–35% height; 2–6 characters vertical/two offset lines/spanning a paper seam while protecting radicals; thin strokes appear → thick strokes fill → stable 0.8s → paper/glass wipe; paper white/ink black + burgundy/ultramarine/metallic gray; for collage and the quiet passages of cool pieces.
- **C4 Condensed Hei | tech and vertical space**: Chinese Hei compressed horizontally by at most 12%–15%, weight 700–850, keeping radical proportions; 2–8 characters stacked vertically on both sides/narrow columns; a scan line reveals whole characters → one contour pulse after completion, no stroke-by-stroke flicker; dark background + cool white + electric cyan/ice blue; for tech particles and 9:16 product side titles.
- **C5 Heavy Song / Square Hei mix | poster titles**: the main title uses only one of ultra-heavy square Hei or heavy Song; the other skeleton serves only as 1–3 secondary characters, never switching fonts character by character; main title 60%–110%, labels 12%–22% on paper strips/color blocks; main characters snap to the grid → labels slide in from lower nodes → spot-color outline misregisters for 2–3 frames; for collage and experimental posters.
- **C6 Humanist Hei | talking head and explanation**: natural strokes, open counters, medium-high weight, readable at small sizes without becoming calligraphic; base captions advance one at a time with speech pace, showing only one complete phrase/sentence at once, short sentences on one line, long ones wrapping to 1–2 lines; key short phrases sit beside the shoulder/in the label zone, entering as a whole on the real stress and holding steady, with only the backing plate/underline responding once; high-contrast black and white over footage + one accent color; for talking heads and feature explanation.
- **C7 Quirky Heavy Hei | uneven playful titles**: slightly uneven weight, rounded corners + short sharp corners, radicals exaggerated 6%–12% while strokes/center of gravity stay intact, usable as Display A or B, paired with C2/C6; 2–6 characters in two high-low offset lines, one character enlarged to 130%–170% + a short handwritten note; lands in sequence over 0.35s → largest character bounces once → doodle grows out → all retract together; for food, everyday goods, pets, travel, light talking heads.
- **C8 Heavy Brush Handwriting | emotional Hero**: heavy brush, uneven weight, visible stroke entry/exit and local dry-brush streaks that never break radicals, slant ≤8°; Display B or a 2–5 character single-glyph Hero, paired with C1/C2/C6; spans the frame/offset on both sides/follows the action direction + handwritten circles and dashes; appears with the same stroke momentum → readable → extends into a frame/underline → wipes out/becomes the next cut edge; for cute, collage, talking-head emphasis and character emotion.
- **C9 Geometric Outline Hei | spatial tech support**: square geometric Hei in single/double-line outline with clear internal space, used only as Display B/background repetition/Marks while Display A stays solid; perspective on walls and floors/cropped on four sides/3×2 array/offset 4%–8% from the solid type; long line from a real edge → complete hollow characters → partial fill → type portal or back to outline; for tech, cool and Logo geometry fields.
- **C10 Modern Fine Handwriting | annotation breathing layer**: medium-fine strokes, natural writing, loose tracking, light slant without cursive joins, used only as Utility/Annotation, paired with C1/C2/C3/C7/C8; beside shoulder/product edge/above paper strip/short notes on the Hero + same-source lines; line arrives first → short word fades/writes in as a whole → stable 0.8–1.2s → line and text retract together; for cute, editorial collage, lifestyle and talking heads.

## 4. Mixed Chinese-English system

Non-talking-head pieces default to mixed Chinese-English. Assign a main language and an editorial language, each taking Display A, Display B or Utility. The two languages share one content angle but each adds different information; do not translate line for line, and do not fill the layout with isolated English nouns:

```text
Mixed hierarchy: Display A [main language] height = 100%; Display B or Utility [secondary language] height = 22–45%. Keep separate baselines and one shared alignment edge. A later composition state may promote the secondary language to a 55–85% Display B while the main language becomes Utility. Do not fuse two scripts into one unreadable glyph block.
```

Recommended pairings:

- Chinese ultra-heavy square Hei Display A + English condensed sans Display B + neutral Hei Utility: high impact, cool art.
- English heavy condensed Display A + Chinese ultra-heavy square Hei/condensed Hei Display B + semi-monospaced Utility: dark film glitch, Logo/model launch covers.
- English high-contrast serif Display A + Chinese modern Song/neutral Hei Display B + condensed Utility: editorial collage.
- English wide geometric Display A + Chinese condensed Hei Display B + monospaced Utility: tech products.
- Chinese quirky heavy Hei or rounded Hei Display A + English chunky/rounded Display B + handwritten Utility: fresh and cute.
- English neutral grotesk / Chinese humanist Hei stable captions + one quirky or handwritten keyword Display B: talking head.

## 5. Type and color pairing library

Every palette assigns roles; never write "colorful and vibrant":

| Palette | Background | Hero | Spot color | Secondary type | Best for |
|---|---|---|---|---|---|
| Ink Signal | `#050505` | `#F4F2EC` | `#FF2B2B` | `#9A9A9A` | Cool art |
| Blood Zine | `#050607` | `#F4F1EA` | `#E82018` | `#77706B` | Dark film glitch / Logo launch |
| Acid Night | `#07090D` | `#F6F5EE` | `#C7FF2E` | `#8D96A3` | Tech/art |
| Electric Lab | `#071726` | `#EAF6FF` | `#22D3EE` | `#6F91A6` | Tech particles |
| Cobalt Paper | `#F2EBDD` | `#101010` | `#2457D6` | `#6D665B` | Poster collage |
| Brick Print | `#F7F5EF` | `#111111` | `#D94A3A` | `#81796F` | Editorial poster |
| Mint Cream | `#FFF6E8` | `#173F36` | `#78DCC6` | `#FFAA73` | Fresh and cute |
| Coral Milk | `#F7FBFA` | `#3A2C2A` | `#FF7F96` | `#FFD86B` | Fresh and cute |
| White Gallery | `#F4F4F0` | `#151515` | `#275DFF` | `#777777` | Minimalist product/talking head |

When the subject or source environment already has a high-saturation dominant color, sample the spot color from the footage first and keep other added packaging colors neutral black/white/gray. When the subject is white, build its outline with the spot color of the surrounding graphic layer; never recolor the subject or source environment.

A 15-second piece need not hold a single type-color relationship from start to finish. Keep one set of 3–5 colors, but write 2–3 state changes:

```text
COLOR SCRIPT:
- State 1: background=[base], Display A=[light], Display B=[accent], Utility=[neutral].
- State 2: background becomes [accent]; Display A reverses to [dark/light]; Display B becomes [base]; subject color stays unchanged.
- State 3: return to [base] with one [accent] frame/underline; all roles settle to the final palette.
```

Color changes happen through color-block takeovers, paper flips, light wipes, full-screen Heroes or occlusion cuts, not random filter swaps.

## 6. AE-grade typographic layout mechanism library

Choose 2–4 of the mechanisms below for each 15-second piece and set their order; do not stack them all at the same moment.

### M1. Full-frame Hero takeover

```text
"[TEXT]" expands from 30% to 110% frame width over 0.25 seconds, becomes a full-screen foreground plane, remains complete for 0.55 seconds, then the product passes in front through a real silhouette mask. The word moves behind the product and settles at 65% width in the background.
```

### M2. Subject/type depth exchange

```text
Start with the real subject or architectural edge in the foreground and "[TEXT]" in the background. In rebuild mode, use a controlled camera orbit; in preserve mode, keep the source camera fixed and move only the type layer with matched parallax. The word crosses an independent carrier or architectural negative-space opening into the foreground; product structure and product negative space never become the portal. The subject briefly occludes no more than 30% of the word. End with the complete word in front and the subject readable.
```

### M3. Scale ladder

```text
Show the same whitelist word only once at a time: 18% Keyword → hard cut to 65% Hero → hard cut to 115% cropped Hero. Each size holds complete for at least 0.35 seconds. The previous size exits before the next enters; no echo copies remain.
```

### M4. Split-stack assembly

```text
Divide the exact phrase into 2–3 semantic lines. Line 1 slides from the left, line 2 from the right, and both snap to one shared grid. After the complete phrase is readable, the two lines move together as one block and exit along the product motion direction.
```

### M5. Contour wrap

```text
Place "[TEXT]" on one independent flat plane beside the product. Keep at least one main-stem width of visible clearance from the complete product silhouette. A thin baseline follows no more than one-quarter of the outer contour on an offset path; the letters remain front-facing, stay on their own depth layer, and do not attach to the product or wrap into unreadable 3D. The baseline detaches from the contour and straightens before exit.
```

### M6. Counter-rotation

```text
The product rotates clockwise by 90° while the Hero block rotates counter-clockwise by only 6° around its own center. The Hero remains front-facing and readable; when the product stops, the type returns to 0° and locks to the stage grid.
```

### M7. Material transition

```text
The solid word "[TEXT]" is readable first. A product-generated light/airflow/paper edge crosses the word once, changing only the passed area into [outline/particle/ink/transparent glass]. The effect stops at the far edge, and the entire word returns to one solid material before exit.
```

### M8. Typographic portal cut

```text
The counter of a real letter in "[TEXT]" grows to fill the frame while the word remains readable for the first half of the move. The camera passes through that opening and cuts to the next product angle. The same word does not reappear immediately after the cut.
```

### M9. Baseline as motion trail

```text
The product movement leaves one light/ink trail. The trail straightens into a baseline, the exact word grows upward from it, holds complete, then collapses back into the baseline and returns to the product's motion endpoint.
```

### M10. Annotation choreography

```text
A line starts at a visible product component, reaches the label position, then the exact label appears. The line and label hold together for 0.8–1.2 seconds. The label disappears first; the line retracts to the same component. No additional UI is generated.
```

### M11. Spatial type corridor | type space corridor

```text
Place the exact Display A word across the floor and back wall as two connected flat planes sharing one vanishing point. The camera starts above the first full readable word, travels forward between its enlarged strokes or counters, then reveals the same word complete on the rear wall. Display B remains on a side plane; one frame edge from the floor becomes the next state's border.
```

### M12. Multi-panel poster state | multi-panel kinetic poster

```text
Build one full-frame composition from 2–4 panels: one subject panel, one Display A panel, one Display B/Utility panel and one color/texture panel. All panels snap to one grid over 0.25–0.45 seconds. Hold the complete poster state, then let one panel expand to full frame and become the next scene's wall or background.
```

### M13. Repetition field | repeated type array/pattern field

```text
Repeat only one whitelist word or one verified Logo/name in a 2×3 or 3×4 grid. Use outline or low-contrast copies as Marks and keep one solid copy as the reading focus. The grid follows one plane and vanishing direction. A subject or color block wipes through the grid, leaving one enlarged solid word for the next state.
```

### M14. Glyph-to-graphic transformation | glyph becomes graphic

```text
Show the exact Chinese character/English word complete first. Enlarge one real stroke, counter or outer contour until it becomes a frame, divider, floor line or mask; keep enough of the word visible to preserve identity during the move. The enlarged shape carries the camera into a new poster state, where the complete word returns in a different scale or color role.
```

### M15. Frame ecology | frame and mark system

```text
Generate one thick frame, one partial corner frame and 2–5 short marks from a visible subject edge, baseline or paper seam. Display A may cross one frame edge; Utility locks to a corner; Marks follow the subject motion direction. The full frame closes once, then one side becomes the wipe boundary for the next state.
```

### M16. Playful doodle dialogue | playful doodle response

```text
Use 2–5 content-related non-text doodles such as citrus wedges, airflow arcs, stars, dots, eyes or short arrows. Each doodle starts from a visible object/action edge, responds to Display B or a hand-drawn Hero, and joins one border/baseline before exit. Pair a stable rounded or bold Display A with one irregular hand-drawn Display B and one small handwritten Utility.
```

### M17. Talking-head evidence card | talking-head source/evidence card

```text
Keep the speaker visible in one protected panel or a corner mini-head inset. When a source video exists, build at least one editorial popup card from a source-derived crop/PiP or a real frame detail; otherwise use an uploaded image/chart, exact quote, verified number, real step or comparison. State which spoken phrase it proves. Match card form to meaning: quote/definition card, large-number card, numbered-step stack, split comparison, process connector, or verified location/architecture detail. Use a 1:1 or 4:3 card with one Display keyword, one Utility line and one shared border/accent color. The card enters on a paper flick, restrained UI click or hand-gesture cue, holds 0.8–1.4 seconds, then one edge becomes the next layout divider. Never invent data, names, screenshots, logos or stock B-roll.
```

### M18. Talking-head layout swap | talking-head layout swap

```text
REVEAL: one caption unit appears by a directional mask in 0.12–0.24 seconds, carrying only one spoken sentence or one complete semantic beat; short units stay on one line and long units may wrap to two lines, never stacking multiple spoken sentences at once. EMPHASIS: one real stressed phrase becomes a contrasting Display role and performs one 106%–112% pulse, width stretch or foreground step with a tactile cue. SWAP: the Display phrase takes a full-frame/side-column/behind-speaker position while the caption clears; a source-derived popup card or divider inherits the old baseline, and the speaker may shrink into a 12%–22% top-left/top-right mini-head inset while remaining lip-readable. SETTLE: all roles return to a shared grid and hold complete for 0.55–1.0 seconds. For every swap, specify outgoing action → transition type and 0.12–0.35 second duration → semantic relationship → incoming composition and viewer focus. Do not animate every character independently, keep one rounded box throughout, or write only "smooth transition".
```

### M19. Architectural axis transfer | architectural axis carried across cuts

```text
For each preserved-space clip, identify one real axis or edge and one attach plane. Choose one shared geometric motif across the sequence. Reveal the master title from clip 1's real axis, lock it to the plane and track the original camera with matched perspective and parallax. Let one real foreground object occlude part of the title, then transfer only the axis/edge/light path—not a floating sticker—through a 0.12–0.35 second match cut into clip 2's corresponding structure. Repeat the same motion spine once, then settle the title into clip 3's architectural grid. Use one master title, one medium label and one Utility role; no independent bounce routine per room.
```

## 7. Type rhythm and density

- For 13–15 seconds, build 3–5 complete `COMPOSITION STATE`s, not 3–5 isolated words. Each state uses 3–6 layers drawn from subject + Display A/B + Utility/Marks + Carrier.
- The Hero is not an end title: it takes over full-screen/near full-screen at least once within the first 20%–40% of the runtime; afterwards it can become a background wall, floor type, mask or repetition field, and the ending returns to a stable layout.
- Display A/B alternate dominance across states, for example: narrow heavy headline → high-contrast serif/handwritten emotional type → Utility/Marks take over the transition → Display A returns.
- Each state has at most one strongest motion focus, but can hold one Hero, one mid-scale secondary title, one stable Utility and 1–3 text-free graphic components at the same time.
- After a strong impact, leave 0.35–1.0 seconds of complete readability; breathing room comes from stable composition, not from clearing all packaging.
- For each state write `cue → carrier enter → type cast locks → readable hold → focal response → depth/layout change → inherited transition`.
- 4–5 seconds: 1–2 states, 1–2 type roles; 6–8 seconds: 2–3 states, 2–3 roles; 9–12 seconds: 3–4 states; 13–15 seconds: 3–5 states, 2–4 roles.
- A 13–15 second talking head uses at least three of `single-sentence caption base → key-point Hero state → source popup/evidence card state → final state with mini-head inset/speaker and type coexisting`; never just swap text inside the same black rounded box. Stable captions use E3/C6; Display picks one of E4/E9/E10/C1/C3/C7/C8 by content; card Utility uses E3/C6/C10, sharing one alignment edge and spot color.
- Architectural/interior source footage favors `E2/E4/C3/C6 + E3/C10 Utility`: one medium-weight geometric/humanist sans for spatial titles, one modern Song/high-contrast editorial serif for contrast, and one stable small face for real labels. Main type is 20%–55% in normal states, with a single 55%–85% Hero for the whole piece. No thick black-and-white outlines, short hard shadows, bubble sticker type or an ultra-heavy rounded Hei Hero per segment; on bright backgrounds, solve contrast with local semi-transparent architectural planes, single-color solid type, faint soft shadows and real occlusion.

## 8. Pre-generation selector

```text
Select typography system by content:
- real-estate / architecture with preserved environment → Display A E2/E4/C3/C6 + one contrasting E4/C3 role + Utility E3/C10; use M2/M10/M15/M19 on real walls, floors, glass, axes and vanishing lines. One master title, one motion spine, at most one 55–85% Hero; no thick outline, sticker shadow or generic room labels
- e-commerce / retail / lived-in scene with preserved environment → Display A E1/E7/C1/C2 + Display B E4/E10/C3/C8 + Utility E3/C10; use M2/M3/M12/M13/M15 without replacing the scene
- general image/video creative rework → choose roles from content mood; keep M1/M11/M12/M14/M15, then select preserve, hybrid or rebuild camera permissions
- cool art → first read `style-cool-art.md` and use one fused type family across all states: Display A combines E2/E8/C1/C4 modular geometric structure; Display B uses E1/E3/C6 width/italic/curved neo-grotesk variants; Utility uses E6/C6. The same roles flow through plastic refraction, subject type morph, 3D event poster and dark scan fracture; use M11/M12/M14/M15 so type occupies floor/wall/glass/foreground planes and camera perspective, not a side label; do not select separate chassis or return to "condensed + serif/brush + generic glitch".
- dark-pop glitch / logo launch → first read `style-dark-pop-glitch.md`; infer `logo_layout_type` from the reference. Display A is the verified Logo/model/title in E1/E8/C1/C4 heavy condensed or modular black type, Display B uses a different editorial phrase only when provided or semantically grounded; otherwise use glyph counters, outline crops, scan slits and low-contrast repetition as non-readable Marks. For `pure_logo`, design from glyph geometry and reassembly. For `logo_with_cover_anchor`, keep the anchor protected and central while the Logo remains the typographic owner. Use M1/M11/M12/M13/M14/M15 as hard-cut magazine-cover states; include one logo-only/abstract scan state before final cover, allow 1-frame negative flash, 2–4-frame scan tear and red/black registration offset, but restore exact wordmark spelling and anchor visibility immediately. No RGB neon, random letters, fake issue data, persistent giant text pasted over the anchor, or body/logo deformation.
- precise technology product → Display A E2/C4 + Display B E8/C9 + Utility E6/C6; M5/M9/M11/M13
- editorial / art object → Display A E4/C3 + Display B E1/C8 + Utility E3/C10; M2/M12/M14/M15
- industrial / mechanical → Display A E5/E8/C1 + Display B E1/C9 + Utility E6/C6; M4/M6/M9/M15
- friendly lifestyle product → Display A E7/C2/C7 + Display B E9/E10/C8 + Utility E3/C10; M3/M12/M15/M16
- talking-head / explanation → stable E3/C6 single-sentence caption base + one contrasting E4/E9/E10/C1/C3/C7/C8 keyword role + Utility E3/C10; M10/M15/M16/M17/M18. Require two keyword packaging hits with tactile SFX, one verified popup card/PiP, one speaker mini-head corner inset, two layout states and reveal → emphasis → swap → settle; never default to one black rounded caption box.
- poster collage → the standard editorial route uses Display A E1/E4/E5/C1/C3/C5 + Display B E10/C8/C9 + Utility E3/C10; the enhanced retro paper-cut collage route switches to Display A E1/E5/C1/C3 + Display B E4/C5/C9 + Utility E3/C10 and grounds M4/M7/M12/M13/M15 in paper-scrap snapping, seam crossing, repetition fields and info cards, without falling back to a single black-white-red headline poster or importing the cute variety-show default bubble/starburst decorations
- logo packaging → first infer `logo_layout_type`; verified Logo/name as Display A + outline/repetition/glyph-crop Display B + stable Utility only when semantically grounded. `pure_logo` uses real glyph contour/counters/spacing as the motion skeleton; `logo_with_cover_anchor` keeps Logo as typographic owner and the anchor as protected cover center; M11/M12/M13/M14/M15
```

The final Prompt must write the selection as visible parameters, not just codes: the model does not know what `E1` or `M3` means.

## 9. Translating case references into execution rules

- [RCA Visual Communication](https://www.rca.ac.uk/study/programme-finder/visual-communication-ma/) places type design, sound, performance, moving image and VR side by side. Translation: type is more than a label; it can be a foreground plane, background structure, occluder and camera transition. Keep a readable moment every time depth changes.
- [RCA Typographic Abstraction](https://www.rca.ac.uk/news-and-events/news/in-session-typographic-abstraction-the-shift-from-semantics-to-spectacle/) discusses typography's shift from semantics to spectacle. Translation: allow full-screen Heroes, scale jumps, counters becoming transition portals and material transformations, but whitelisted text must first appear complete.
- [RISD Graphic Design](https://www.risd.edu/academics/graphic-design) publicly lists offset typography, grid, 3D display, projection, package design and title sequences in its curriculum. Translation: lock a shared grid and one spatial axis first, then do overprinting, 3D hierarchy, projection and title transitions.
- [UAL MA Graphic Media Design](https://www.arts.ac.uk/subjects/communication-and-graphic-design/postgraduate/ma-graphic-media-design) emphasizes research-led graphic practice and puts print, photography, emerging technologies, 3D production and sound in one production context. Translation: the type system must define print texture, photographic depth of field, spatial/3D hierarchy and sound triggers together. Do not just write "kinetic type"; write which plane it lands on, how the product/light occludes it and how it returns to the layout.
- [Mat Voyce — Type in Motion](https://abduzeedo.com/type-motion-mat-voyce-animates-experimental-kinetic-typography-stickers/): modular grids, bounce/warp/stretch and glyphs as characters. Translation: rounded type lands on a shared baseline and bounces only once; at small sizes, prioritize clear counters.
- [SVGator kinetic typography examples](https://www.svgator.com/blog/50-kinetic-typography-examples/): snap, stack, pulse, hard cut, fluid type. Translation: each text event picks one main motion and one short response; a hard cut is a beat boundary, and fluid changes keep the whole word readable.
- [TechSmith Talking Head Video](https://www.techsmith.com/blog/talking-head-video/) recommends pairing talking heads with annotations, images, lower thirds, simple graphics, B-roll, zoom and transitions. Translation: choreograph lines and visual material on the same timecodes; an H3 talking head has at least stable captions, a key-point Hero and one clearly sourced source/evidence card. When the source footage is locked, use only uploaded material or source-derived PiP, and never fabricate B-roll.
- [FontsArena Kinetic Type](https://fontsarena.com/blog/kinetic-type-for-the-rest-of-us-a-practical-guide-for-designers/) stresses that hierarchy comes from weight, scale and easing, and that motion settles back into a stable readable state. Translation: talking heads consistently use `reveal → emphasis → swap → settle`, edit-layer punch-in/parallax stays within 2%–3%, and text never floats continuously.
- [SEGD — Wayfinding Is Where Place Meets Information Design](https://segd.org/resources/wayfinding-where-place-meets-information-design/) stresses that architecture is people's first spatial cue, that graphic systems should disclose information progressively at key nodes, and that they should stay supportive of and in harmony with the architecture. Translation: find the source footage's main axis, turns, entrances and exit edges before placing text; each state shows only the information needed right then, and decoration never upstages the space.
- [SEGD — The Field Guide to Supergraphics](https://segd.org/resources/field-guide-supergraphics-big-graphics-urban-landscape/) sums up successful large environmental graphics as a strong concept, interaction with architecture/light/space, and a relationship with the viewer. Translation: for multi-segment spaces, find one shared motif and motion spine first; large type must change or explain the spatial relationship, not be a giant caption stuck on a wall.
- [Pentagram — Philadelphia Museum of Art](https://www.pentagram.com/work/philadelphia-museum-of-art-2/story) and [Bibliothèque nationale du Luxembourg](https://www.pentagram.com/work/bibliotheque-nationale-du-luxembourg/story) use restrained, modular wayfinding that echoes colonnades/stone blocks/spatial proportions, with three type sizes covering different viewing distances. Translation: interior packaging keeps a three-tier type scale and architectural white space; carrier sizes, axes and proportions come from real architectural components, avoiding over-intervention.
- [Adobe — Tracking 3D Camera Movement](https://helpx.adobe.com/after-effects/desktop/work-with-3d-composition/3d-camera-tracker-effect/tracking-3d-camera-movement.html) extracts camera motion and scene data so text composites correctly into 2D live action. Translation: an H3 Prompt must write camera vector, attach plane, vanishing direction, perspective foreshortening, parallax and occlusion per segment; missing any one means it is not spatial attachment.
- [TypeFlow kinetic typography](https://www.typeflow.studio/kinetic-typography-maker): flip, wave, scanline, spring, scale, odometer reveal. Translation: reveal mechanisms are mutually exclusive; state direction, completion time and reset, and never stack every template at once.
- [MiniMax H3 kinetic poster case](https://www.xiaohongshu.com/discovery/item/6a6b4b5e0000000008013c1b): the same person moves between paper-white, black-red, halftone, silhouette and warm-orange states; `MiniMax / H3 / 001` is not a side label but the full-screen compositional skeleton, with the person repeatedly passing through the letterforms. Translation: write 3–5 complete poster states for 15 seconds; type, person, color field and halftone swap positions together, and at least once the text moves from background to foreground.
- [Chinese-style (guofeng) H3 glyph-to-graphic case](https://www.xiaohongshu.com/discovery/item/6a6d8add0000000021021369): heavy-stroke Chinese glyphs first become a full-screen abstract structure, then reassemble into a red-black-white modular layout. Translation: use M14, enlarging real strokes into frames, columns or masks; the complete Chinese character appears first and returns in the next state.
- [Empty studio person + spatial type camera move](https://www.xiaohongshu.com/discovery/item/69d9cce30000000022003dbc): large type laid across the floor and back wall, with the camera traveling along the type's perspective before revealing the person. Translation: use M11, writing the shared vanishing point, floor/wall connection, camera start and end, and the complete text after the pass-through; never stick type beside the person.
- [Playful type motion compilation](https://www.xiaohongshu.com/discovery/item/67d189f3000000002803c611): width stretches, cubes, repetition fields, arced type, colored-background reversals and multi-column layouts cutting in sequence. Translation: use a fixed TYPE CAST and COLOR SCRIPT, rotating E7/E9/E10 or C2/C7/C8 across states instead of using one rounded face.
- [Quirky Chinese typeface collection](https://www.xiaohongshu.com/discovery/item/69861f05000000001a01e9d4): visible uneven weight, mixed round and sharp corners, exaggerated radicals, handwritten brush, combined with stable Hei and small annotations. Translation: fresh and cute does not mean a single rounded face; prefer `C2/C7 Display A + C8 Display B + C10 Utility + M16 Marks`.
- [Talking-head fine cut with fashion-editorial polish](https://www.xiaohongshu.com/discovery/item/6a1c285e000000003601daed): the public title defines the goal as retiring the conventional talking head in favor of a magazine-cover-style fine cut. Translation: talking-head packaging must not degrade into bottom captions; large type, speaker, cards, columns, gentle push-ins and tactile SFX must form a multi-state editorial layout while keeping the real lines and the speaker's performance.

Shared principle: `Type roles contrast and are reused consistently; each state is a complete combination of subject, type, graphics, color and space; scale and spatial hierarchy are bold; motion has a trigger, completion, inheritance and reset; complexity never comes from random fonts or pseudo small text.`

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
