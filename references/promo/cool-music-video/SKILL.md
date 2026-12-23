---
name: omniailab-promo-cool-music-video
description: Cool music video (15 second horizontal screen) —— One of the directions of the promotional video line:15 Horizontal music short film in seconds: retro collage, rap and fashion performance.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **In this skill location in**: 15 Horizontal music short film in seconds: retro collage, rap and fashion performance. Depend on**Promotional video line master schedule** `references/PROMO SKILL.md` Access after determining this direction.
> **Generate caliber**: After the prompt words are compiled, they are unified in **OmniAiLab canvas** Select **MiniMax H3** Generate videos; image and asset prompt words are still executed at the main line level (`references/LIRA SKILL.md`/`references/STYLE SKILL.md`/`references/ASSET-SYSTEM SKILL.md`/`references/PROMPT-DOCTRINE SKILL.md`) .
> **relationship with trunk**: This document is the direction details of the promotional video line,**Do not change P0→P6 Trunk and confirmed access control**;When it comes to assets, performance, mood, positioning and optics, call the main line corresponding layer as usual.
> **Pause point**: Material and text confirmation → Direction and style confirmation → prompt word confirmation → generate → Acceptance; each step must be confirmed by the creator before continuing.**Not allowed to finish in one run**.
> **trigger word**:shortMV/Music Video/RapMV/Fashion performance video/Collage music video/Fifteen secondsMV

# Cool music video (15 second horizontal screen)

## entrance range door

any reference, characters, music or Prompt Deal with the scope before working on it:

- User clear and complete MV, 15 Seconds or more, specific duration, complete song, multiple storyboards, music analysis or final cut and synthesis: Exit now Skill, transfer to MV workflow.
- User clear 15 seconds or 15 within seconds MV / Music Video: Write `scope_confirmed=true`, continue this Skill.
- User only refers to MV / music video / music video, or just say a single bar but no range: use it only once Confirmation card, used verbatim:

```text
header: Filming range
Confirmation card: This music visual defaults to Complete MV Plan, or just do 15 Single test experience within seconds?
options:
- 15 more than seconds / whole MV(Recommended)|Exit this page Skill,Walk MV workflow Do music analysis, multi-segment storyboarding, generation and final editing.
- 15 Single experience within seconds|Continue this Skill,once H3 Generate a single high-energy visual music video.
```

User selection complete MV Exit immediately without reading this Skill of references, no more questions about the characters or the music. choose 15 Continue after a few seconds of experience. Stop at this door when the query is canceled, an error is reported, or the return value cannot be parsed, and the default value is not guessed.

## style reminder door

only in `scope_confirmed=true` Check the style later. current Skill The ready-to-execute master template is the "Retro Trendy Collage / zine / rap / fashion performance". As long as other visual style directions appear in the user request (such as Y2K, cyber, futuristic, dark,clean, luxury, vaporwave, lo-fi, editorial etc.), and the user has not stated "Integrate into retro trend collage" or "Just make retro trend collage", add this sub-question in the configuration inquiry process. cartoon / I won't repeat the question here about the second dimension, and leave it to the "picture form" door below to handle it.

If only style processing is missing, confirm the card Use verbatim; if there is still a lack of picture form, character source or music content, use this sub-question as the first step in the configuration inquiry process. 1 Questions, collected once, without repeated pop-ups:

```text
header: style treatment
Confirmation card: current 15 seconds short MV The template focuses on "retro trend collage" (we think it is the most stable and effective). Do you want to incorporate the styles you mentioned and focus on retro trendy collage effects, or stick to a purely external style?
options:
- Integrate it (recommended, to ensure the current effect and style)|Retain 15 Second retro trendy collage short MV The skeleton integrates the styles mentioned by users as colors, materials, fonts, props or space temperament.
- Focusing on retro trendy collage (the most stable and best effect)|Does not extend the external style, only the most stable retro trend collage effect of the current template.
- Adhere to a purely external style (on-site learning of user-specified styles, not recommended)|Continue this article Skill, but do not apply the retro collage main template, write on the spot according to the user-specified style 15 Second H3 short MV.
```

The user selects "Integrate in" and then writes `style_mode=fusion`, follow-up prompt It still uses retro trend collage as the skeleton, only writes the external style as a partial visual language, and does not declare that it has an independent style knowledge base. The user selects "Mainly Retro Trendy Collage" and writes `style_mode=retro_collage_primary`, and subsequently ignore external style words. The user chooses to "stick to a purely external style" or clearly states "no fusion" before and after the inquiry. / no retro collage / No paper cutting collage / As long as it is pure Y2K / "Pure Cyber" and other intentions that exclude the current template, write `style_mode=external_pure`, continue this Skill, do not transfer MV workflow; But it must be noted that this is a user-specified style for on-site learning, and its stability is lower than the first two. Stop at this door when the query is canceled, an error is reported, or the return value cannot be parsed, and the default value is not guessed.

### External style fusion writing method

`style_mode=fusion` Do not rewrite the external style as a new main template, nor write "pure Y2K / Pure cyber". Processed according to "retro paper-cut collage is the structure, user style is the surface language":

- Color: Convert user style to 2–3 A main color or light, and then fall to the paper, overprint, background partition and font layers. For example Y2K Silver-blue, pink-purple, and transparent plastic highlights can be used; for dark black, black-red, dirty white paper edges, and low-saturation flash can be used.
- Material: Retain tear-off paper, copy, dot, overprint, tape, and scan offset; the external style only changes the surface texture of the paper, such as metal film, digital screen, glass plastic, magazine coated paper, or matte black paper.
- Font: Still pressed Typography Layer A/B/C Make readable English characters, action characters and lyrics characters; the external style only affects the font temperament, for example Y2K bubble / chrome type, cyber UI type, luxury editorial serif.
- Props and space: Put the external style into the props and space sections of the same collage world, such as flip phones, digital cameras, neon screens, editorial department proofs, nightclub poster walls, and show backstage. Do not randomly replace them with completely different worlds.
- Animation: still by vocal, snare, hi-hat, 808 and character actions trigger tearing, overprinting, frame skipping, and black text; external styles only change the visual results after triggering, for example Y2K Starburst stickers pop up, cyber scan lines are misaligned, and dark ink bleeds out.

`style_mode=external_pure` Do not transfer the copy Skill, but don't force the visual matrix of retro paper-cut collage. Keep this copy Skill of 15 seconds, single H3, music synchronization,8–10 Mirror, verbatim generation instructions and complete prompt Structure; the style itself is learned on-site based on the user's description. If the user only gives one style word, the model's general understanding will be used to supplement the color, material, font, space and motion effects. Don't promise to have a knowledge base dedicated to the style, and don't write it off as a retro collage fusion.

## 15 second front door

only in `scope_confirmed=true` Then check the following three items; at the same time, include the unresolved style processing in the "Style Reminder Gate" into the configuration inquiry. Used only once when multiple items are missing confirmation card process, don't play multiple cards in a row. This process should appear as a pop-up window / Multiple numbered sub-questions in an inquiry process, rather than squeezing everything into one long question; presented in order:

1. Style handling (only appears when a non-main template style is present and not explicitly selected)
2. Picture form (unspecified real person) / Real person combined with animation / Appears during pure animation)
3. Character source (appears when the protagonist source is missing)
4. Music content (appears when music content is missing)

When actually presented, each number is the same pop-up window / Each sub-card or sub-question in the same process has its own options; do not merge all questions into one long question, and do not pop up multiple windows in a row. When only one item is missing, the corresponding numbered title will still be used; when multiple items are missing, collect them all at once and then continue reading. references. If the user cancels, reports an error, or any required sub-question cannot be parsed, it will stop at this door and do not guess the default value.

### Picture form

The user has uploaded a clear real person, clear real person / Realistic / Real shot / live-action / photoreal / fashion performance, it has been clarified that "anime style is integrated into retro collage", or it has been clarified that "pure animation / Pure two-dimensional MV / anime character MV"passed. Only when the user explicitly wants a 2D game PV, draw cards PV, role promotion PV, character awakening PV or gaming activities PV Only when Skill change `anime-game-pv`.

if only 15 seconds or less MV It has been confirmed, but the user does not know the screen form, so this sub-question is added to the configuration inquiry process. If only the screen form is missing, confirm the card Used verbatim:

```text
header: Picture form
Confirmation card: This one 15 seconds short MV Do you want live action, live action combined with animation, or pure animation? / Two dimensions?
options:
- Real shots / Realistic fashion performance (recommended)|Continue this Skill, executed with real skin, real clothing, stylish character movements and camera space.
- real person + Anime style fusion|Continue this book Skill, real-life performances and retro paper-cut collages are still the skeleton, and only the animation feeling is put into partial lines, posters, clothing patterns, stickers, fonts and surface animations.
- pure anime / Two Dimensions|Continue Skill, executed according to anime characters, two-dimensional drawing texture and retro paper-cut collage packaging.
```

The user selects "real person" + Anime style fusion" written later `visual_medium=anime_fusion`, and equal to `style_mode=fusion` Execution; don't write the finished film as a pure 2D animation. The user selects "Pure Animation" / Written after "two dimensions" `visual_medium=anime`, continue this Skill, write the protagonist as a stable anime character, and do not require real skin or real-life photography. Stop at this door when the query is canceled, an error is reported, or the return value cannot be parsed, and the default value is not guessed.

`visual_medium=anime` time, retro trend collage, musical structure, dynamic fonts, torn paper, overprinting, frame skipping and 8–10 All mirror structures are retained; only the character media is changed to anime characters / 2D rendering / cel-shaded Or comic magazine texture. like references If real-person photography, real skin texture or real-shot words appear in the content, the form of this picture shall prevail. It shall be adapted to the consistency of anime characters, line drawing edges, color block shading, paper layering and printing dots. It will not be transferred out of this book. Skill.

### Character origin

The user has uploaded a clear protagonist and selected AI Pass if the character is original, has a complete character text setting, or clearly does not need a character. In other cases, just ask:

- Upload character reference (recommended): Wait for real pictures.
- AI Original characters: Automatically design pioneering fashion characters, clothing and temperament.

If the character in the picture is clear, register directly; if there are multiple pictures and the protagonist is indeed unclear, ask which one is the protagonist. No scene graph or font graph does not block.

### music content

The user has uploaded the audio, provided the lyrics and specified the song, and specified the original song./Purely instrumental music/Passed if there is no music, or the music style and vocal form have been given. In other cases, just ask:

- Original songs (recommended):H3 Simultaneously generate arrangements, vocals and complete micro-songs.
- Purely instrumental music BGM: H3 The soundtrack is generated simultaneously, without vocals or lyrics.
- Upload reference music: Wait for real audio.

Do not confirm after selection Hook, lyrics, screen words, frame or duration; the style and image form are only executed according to the completed reminder door. Default echo:`MiniMax H3|16:9|15s|Retro trend collage|Realistic reality|Screen text English only`. like `style_mode=fusion` or `visual_medium=anime_fusion`, the echo is changed to:`MiniMax H3|16:9|15s|Retro trend collage × Fusion of user styles|On-screen text English only`. like `visual_medium=anime`, the echo is changed to:`MiniMax H3|16:9|15s|Retro trend collage|Pure anime characters|Screen text English only`.

## Conditional read

Read after passing the range and front door:

- All items:`references/prompt-blueprint.md`, `references/style-guide.md`, `references/methods.md`, `references/typography.md`
- There are characters:`references/performance-and-space.md`
- Original songs, purely instrumental music or uploaded audio:`references/music.md`

like `style_mode=external_pure`, must still be read `references/prompt-blueprint.md` to guarantee 15 Second,8–10 mirror,H3 whole prompt and verbatim generation of instruction locks;`style-guide.md`, `methods.md`, `typography.md` only as "writing density" / Lens integrity / "Font Level Integrity" check list, do not force the content of the main template such as retro paper-cut collage, tearing paper, copying, overprinting, etc. into the final prompt. The exterior style itself is learned live as described by the user.

Real attachments are only bound according to their clear purpose; the character map locks the identity and shape, the scene map locks the space and light color, the font map locks the glyph and layout, and the audio reads the real structure first. Write when there is no real attachment AI Original, no fictitious paths, nodes or reference content.

## English visual packaging

Book Skill The screen dynamic text default **English-only**, do not follow `working_language`. `working_language` Used only for implementation instructions, communication to users and structure section titles. visible on screen Hero word, Lyric type, Action type, marginalia, blackfield words and Typography `Exact text` By default, lyrics, film titles, character states, spatial conflicts and emotions are extracted or translated into 3–6 English short words/Short sentences; do not use Chinese screen characters to replace English packaging, and do not generate random small characters, fake brands, garbled characters or irrelevant slogans. User text is retained only if the user explicitly specifies that the exact text must appear on the screen.

## Generate vs. verbatim generation instructions

according to `references/prompt-blueprint.md` write only `final_h3_prompt`. It must completely contain the seven-section structure, the actual music/lyrics or BGM statement,8–10 indivual Shot, shot-by-shot action—space—mirror movement,Typography Layer A/B/C, Rhythm/Cut and global build lock; target 5700–6500 characters, legal range 5200–6800.

Eventually only one will be created H3 Video generation task. Music, songs, vocals, lyrics, sound effects and graphics are provided by default H3 Generated simultaneously within the same video; separate music is prohibited unless the user explicitly requests a separate audio file Agent.

First `final_h3_prompt` Completely displayed to the user; the displayed string is H3 The final prompt word. Use the same string in a subsequent video generation, keeping it character-level consistent and not summarizing, shortening, translating, rewriting, rearranging, polishing, or appending any text.

Check before generating instructions: pass through two front doors; true refs Consistent with the prompt word slot; lyrics/The voice line is consistent with the character; at least 8 indivual Shot, 4 a coherent space segment,5 an action family,2 A design-led shot; most text shots have shot-by-shot Layer A/B/C;The music has changes and a clear ending; the actual number of characters is legal; the character level of the display string and the execution string are consistent. If it fails, only the current string will be revised, and the summary version will not be sent.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
