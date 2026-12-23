---
name: omniailab-promo-h3-visual-design-style-dark-pop-glitch
description: "Dark Film Glitch | Dark Pop Glitch" — direction guidelines for motion visual design (typographic packaging / tracking visuals / hand-drawn fusion): read only when the user selects "Dark Film Glitch," or explicitly requests dark-pop, cyber-grunge, rap MV, high-contrast black and red, underground music magazine, zine col
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Dark Film Glitch | Dark Pop Glitch

Read only when the user selects "Dark Film Glitch," or explicitly requests dark-pop, cyber-grunge, rap MV, high-contrast black and red, underground music magazine, zine collage, film scan, photocopy glitch, Logo/wordmark launch film, or model-launch visuals. This style suits people, Logos, wordmarks, model names, and visuals with a strong cover feel; it is not cheap neon cyberpunk, nor does it turn the subject into a monster.

Core goal: combine the subject texture of realistic high-fashion advertising with the print damage of underground music magazines to make an H3 typographic packaging film that is oppressive, cold, legible, and able to resolve into a cover.

## 1. Fixed Visual DNA

Write this before generating the prompt:

```text
DARK_POP_GLITCH_DNA = {
  mood: cold_controlled_danger + fashion_ad + underground_music_zine,
  palette: deep_black + saturated_blood_red + dirty_white + charcoal_gray,
  texture: 16mm_grain + photocopy_halftone + scan_misalignment + ink_bleed + exposure_burn,
  cut_language: hard_cut + jump_cut + single_frame_insert,
  glitch_rule: impact_only_then_restore,
  final_form: high_contrast_magazine_cover_lockup
}
```

- Black is not an empty background but a deep charcoal-black studio, charcoal paper surface, scan shadow, and layers of printing ink; red carries only the brand wordmark, crack light, registration offset, and the final cover accent.
- Glitch effects serve only as a 1–6-frame visual impact; after every glitch, the subject's identity, the Logo/wordmark spelling, and the main composition must be restored.
- The whole film uses hard cuts, jump cuts, single-frame inserts, and brief flashes; no fade-ins/outs, soft dissolves, dreamy glow, or a continuous RGB glitch bed.
- The reference aesthetic comes from 90s/00s independent music magazines, photocopy paper, film scans, rap MV covers, and zine collage; do not generate cyber cities, rainbow neon, game UI, or pseudo-code interfaces.

## 2. Subject and Logo/Wordmark Protection

This style is often used for `subject_mode=logo_motion_stage`, character covers, model-launch visuals, or a person + large wordmark combination. Establish first:

```text
IDENTITY LOCK:
- logo_layout_type: pure_logo | logo_with_cover_anchor | not_logo
- protected subject: [face/product/logo/name/scene facts]
- protected wordmark: [exact spelling/case if provided]
- readable moments: [time ranges where subject and wordmark are fully clear]
- permitted damage: packaging layer, shadow, background, scan layer, printed carrier
- forbidden damage: facial structure, logo geometry, letter order, product parts, scene identity
```

- The Logo, brand name, model name, and background title must appear complete, clear, and correctly spelled at least once; motion trails, overprinting, and scan misregistration are allowed, but the letter structure must not change and no gibberish may be generated.
- Determine `logo_layout_type` from the reference image first: a pure Logo goes through glyph outlines, counters, scans, materials, and recomposition; a Logo + person/object goes through "wordmark-led + cover-anchor protection." Do not make the user choose.
- People keep their facial features, hairstyle, frontal/profile identity, and restrained expression; they must not become skeletons, monsters, or robots, must not open their mouths exaggeratedly, and must not change age, gender, or facial structure.
- Products/Logos must not shatter, melt, turn transparent, or fall apart; cracks, particles, ink, and scans act only on light and shadow, the background, packaging surfaces, or reflective layers.
- If the user provides a first frame/reference image, its composition, subject silhouette, dominant color, and key wordmark must carry through; camera movement grows out of that image's space rather than starting a new background.
- When `logo_motion_stage` encounters a clear person, sculpture, animal, product, or object, treat it as "wordmark-led + cover anchor": the Logo/model name determines the type system and layout rhythm, while the subject determines the cover's sense of pressure, depth of field, and final freeze; do not squeeze the subject into a corner sticker, and do not let large type continuously cover the subject's face, silhouette, or key materials.

## 3. Type and Layout System

```text
TYPE CAST:
- Display A: [exact brand/model/title]; bold condensed sans-serif, compressed grotesk, modular square bold, or heavy Chinese bold sans; carries the giant background wordmark, full-screen Hero, and the cover's main title.
- Display B: [different exact phrase]; black-white-red magazine subtitle, vertical short phrase, sidebar heading, or high-contrast editorial type; carries impact states and local macros.
- Utility: [real short labels]; small semi-monospace/neutral condensed type, writing only real or user-approved short labels, numbers, and edge scan marks.
- Marks: crop marks, scan numbers, halftone dots, registration crosses, edge print marks, black ink, film scratches; Marks never fabricate data.
```

- Display A must first be fully legible before entering slicing, overprinting, trails, or occlusion; do not scatter the type from the very start.
- In mixed Chinese-English typesetting, Chinese carries the main information or emotional hook, and English serves as independent editorial labels; do not translate the same sentence line by line, and do not fill the layout with isolated English words.
- The final cover layers only a small amount of information: such as the user-provided model name, a real number, a launch label, or a short label permitted by the brief like `NEW VIDEO MODEL`; do not fabricate prices, dates, awards, media names, or CTAs.
- If the whitelist contains only a handful of words such as the Logo/model name, do not pile the same word repeatedly across Display A/B/Utility to fill the frame; Display B can instead become local counters, outlines, a low-contrast repeat field, or non-legible graphic slices of the same wordmark; Utility can be omitted, with density carried by Marks and shot changes.

## 4. Glitch Art Action Library

Choose only 1–2 glitch actions per state, and specify the trigger, duration, and reset:

- `Negative flash`: insert 1 frame of high-contrast black-and-white negative, then hard-cut straight back to the main shot.
- `Scan tear`: split the packaging layer of the person/wordmark into ultra-thin horizontal slices, offset them for 2–4 frames, then reset; the subject's structure is unchanged.
- `Registration offset`: offset the red/black/white registration once, by a small amount, restoring clarity on the next frame or the next drum hit.
- `Photocopy rip`: use torn photocopy edges, scan strips, or ink layers as a transition, tearing only the packaging surface — never the face, Logo, or product.
- `Halftone macro`: hard-cut for 2–4 frames to a macro of the eyes, wordmark edge, material texture, or halftone dots, then cut back to the main composition.
- `Exposure burn`: a local red/white exposure burn for 0.10–0.25 seconds, sweeping only across highlight edges or title edges without swallowing the subject.
- `Particle recoil`: black grain or glowing red dust bursts from shadows, cracks, or background type edges, then is sucked back in reverse; the subject ends up intact.

Prohibited: continuous full-film glitching, full-screen gibberish, random HUDs, RGB rainbow ghosting, prolonged strobing, blood and gore, cartoon rendering, and drift in subject identity.

## 5. 15-Second State Structure

```text
STATE 1 | 0.0–3.0s | STILL PRESSURE
Carry over the first frame/main composition for 0.6–1.2 seconds, then enter one logo-only or local wordmark abstraction state: counters, horizontal scans, red energy lines, or an inverted wordmark become the main image. The subject/cover anchor may temporarily recede into shadow or be hard-cut away, but its identity does not change. 1 frame of black-and-white negative may be inserted at 2.0–2.8s.

STATE 2 | 3.0–6.0s | SCAN TEAR / WORDMARK SHOCK
The first downbeat triggers a scan tear: the packaging layer slices horizontally, misaligns, and quickly resets. Hard-cut to a detail of the subject, the Logo edge, or a wordmark macro; red cracks/registration offset appear once on the beat, then return to a medium close-up. If Display A becomes a 75%–110% Hero, it lasts only 0.55–0.8 seconds, fully legible, then immediately retreats to the background or the edges, never pressing down on the cover anchor for long.

STATE 3 | 6.0–10.0s | ZINE COLLAGE ATTACK
Use 2–4 ultra-short hard cuts to insert halftone macros, photocopy rips, black-and-white flash photos, wordmark details, and material textures; each 2–4 frames. Photocopy paper and halftone dots may only be inserts or local carriers — do not turn the whole section into a bright collage poster. The main camera may orbit slightly or push in gently, creating real spatial parallax; the subject remains the cover anchor, and the main wordmark can still be found.

STATE 4 | 10.0–13.0s | RED IMPACT
On the music's strongest beat, red cracks, title trails, particle bursts, or exposure burn erupt together once. Display A is briefly stretched by the shockwave but stays recognizable; the subject/cover anchor must return to center or the stable main depth plane, establishing the causal link of "the wordmark event strikes the subject." A short user-approved voice line or on-screen title may be added, with minimal movement and a calm tone.

STATE 5 | 13.0–15.0s | MAGAZINE COVER FREEZE
All particles hover or retract; the music drops out, leaving only a low-frequency aftershock. The camera pulls back close to the first frame/main cover composition; the subject, Logo/wordmark, Display A, a little Utility, and print marks lock into a high-contrast magazine cover, held steady for 1.0–1.4 seconds, landing on the final beat.
```

Short-duration compression: 6–8 seconds keeps `Still pressure → Scan tear → Red impact → Cover freeze`; 9–12 seconds keeps four segments; 13–15 seconds executes all five.

## 6. Source Footage / Image-to-Video Permissions

### Locked Source Footage, Packaging Only

- Keep the source footage's shots, edit, speed, people, Logo, color grade, and sound; added black-and-red titles, halftone, scan layers, print marks, and brief glitches cover only the packaging layer.
- Do not alter text in the source background, and do not reshoot the source content as a different MV; every glitch must reset within 2–6 frames.

### Derivative Work from Video / Speculative Reconstruction / Image-to-Video

- You may build a charcoal-black studio, underground magazine paper, a giant background wordmark, a slight orbit, and a final cover, but you must inherit the subject's identity, the first-frame composition, the wordmark spelling, and the dominant color relationships.
- Image-to-video treats the reference image as the exact starting frame; the 0-second image must look like the reference first, and subsequent motion is a slight push-in, hard cuts, scans, grain, and the cover landing — no sudden scene change.
- Speculative reconstruction does not mean repeating the same complete cover for 15 seconds. In the first half, it must leave the complete cover at least once to enter a wordmark detail, abstract scan, energy line, macro, or negative state; then gather them back into the final cover.

## 7. Sound and Picture Sync

Read the dark film glitch branch of `music-direction-library.md`. Sound must act like triggers in the edit:

```text
0.0–3.0s: low synth descent + tape hiss + close breath / room pressure.
3.0–6.0s: distorted 808 hit + scan zap + short reverse inhale, tied to scan tear.
6.0–10.0s: dry industrial metal hit + film projector rattle, tied to hard-cut inserts.
10.0–13.0s: strongest sub impact + exposure burn + particle blast, then immediate space.
13.0–15.0s: low-frequency aftershock + one final dry flash/camera hit for the cover freeze.
```

If the source footage has dialogue or specified sound, keep the original audio in front; added sound effects appear only briefly at glitches, hard cuts, and the cover landing, never covering the voice or brand name.

## 8. Lock Block Ready to Paste into the H3 Prompt

```text
DARK POP GLITCH LOCK:
Build a realistic dark-pop / cyber-grunge editorial packaging video, combining high-fashion subject lighting with underground music zine print damage.
PALETTE: deep black / charcoal gray / saturated blood red / dirty white. No rainbow neon and no cheap RGB glitch.
TYPE: Display A is the exact Logo/model/title in heavy condensed sans or modular bold black type; Display B is a different editorial phrase; Utility contains only verified short labels.
SPARSE TEXT RULE: if the text whitelist contains only Logo/name/model text, do not duplicate it as multiple large readable layers in every state; use glyph counters, crop fields, scan slits, silhouettes and non-readable print marks for density.
ANCHOR RULE: when a visible person/object cover anchor exists, keep it as the protected center of pressure and depth; type may briefly pass foreground but must restore clear anchor visibility.
GLITCH: use hard cuts, jump cuts, 1-frame negative flash, 2–4-frame scan tear, red/black registration offset, halftone macro, photocopy rip and short exposure burn. Every glitch restores subject identity and exact wordmark spelling immediately.
IDENTITY: preserve face/product/logo geometry, first-frame composition, hair/silhouette/material/color and all exact text. Do not mutate into skull, monster, robot, random letters or new background words.
FINAL: resolve into a high-contrast magazine cover freeze with readable subject, readable wordmark, small print marks and one clean final beat.
```

## 9. Pre-Generation Checklist

- Does it explicitly use black / charcoal gray / blood red / dirty white, rather than neon-colored cyberpunk?
- Are the Logo, model name, background wordmark, and all required text fully legible and correctly spelled at least once?
- Do the person/product/Logo keep their identity, without becoming monstrous or robotic, melting, falling apart, or changing structure?
- If a person/object cover anchor exists, does it always serve as the center of pressure or the final cover center, rather than being pushed out of frame by large type for long stretches?
- Does the first half enter a wordmark detail / abstract scan / energy / macro state at least once, rather than repeating the complete cover for 15 seconds?
- Is sparse text kept from being duplicated into frame-filling large type, with density carried by non-legible Marks, counters, crops, scans, and shot states?
- Are the glitches brief, countable, and reset, rather than continuous noise or gibberish?
- Does it use hard cuts, jump cuts, single-frame inserts, and macros, rather than soft transitions?
- Is there a cover freeze at 13–15 seconds, a little real Utility, and a final landing beat?
- Does image-to-video start precisely from the reference image, using its composition, subject, and wordmark as the anchor for the whole film?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
