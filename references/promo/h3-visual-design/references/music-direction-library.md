---
name: omniailab-promo-h3-visual-design-music-direction-library
description: "Stylized Music and Sound Direction Library | H3 15-Second Execution Rules" — direction guide for motion visual design (typographic packaging / tracking visuals / hand-drawn fusion): read when the final video needs to keep the original audio, use user-uploaded audio, or the user wants music that matches the packaging style.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Stylized Music and Sound Direction Library | H3 15-Second Execution Rules

Read when the final video needs to keep the original audio, use user-uploaded audio, or the user wants music that matches the packaging style. Music here is not a theoretical description; it is a set of "sound materials + rhythm nodes + type/camera response" rules for H3.

## 1. Determine the Music Mode First; Add No Default Questions

```text
MUSIC_MODE = preserve_original_audio | style_generated_instrumental | use_uploaded_audio_as_rhythm_reference | no_music
```

- Uploaded video and the user hasn't asked to change the music: `preserve_original_audio`; original dialogue, ambient sound and edit rhythm take priority.
- Uploaded video with an explicit "add a score": `style_generated_instrumental`; dialogue and key actions stay clear, and the music serves only as a non-diegetic bed.
- Uploaded audio as a reference: `use_uploaded_audio_as_rhythm_reference`; read only BPM, beat points, accents, pauses and the energy curve; do not copy unauthorized lyrics or melodies on your own.
- Image/text-only generation with no user sound material: default to `style_generated_instrumental`; generate a short instrumental bed with no lyrics and no brand slogan. When the user says no music, use `no_music`.
- Fictionalized or AI-reconstructed images of products, people, logos or scenes count as newly generated video, so do not write `Audio: N/A`; by default generate an instrumental in the confirmed style and let the cues drive the type roles, graphic carriers and composition states.
- Talking-head style: keep the original audio by default and add no new music by default; but by default generate 3–5 spaced-out, restrained tactile sound effects serving the opinion headline type, evidence cards, subtle push-ins and layout swaps. Disable them only when the user explicitly says "no added sound effects"; all new sounds give way whenever someone is speaking.

## 1A. Simple Classification

First sort all music into four types by feel, still kept within this single reference:

- Opening-hook type: gives a memorable point in the first 0.0–1.5 seconds, responsible for "having a head." Suited to titles, the first key visual, the first subtitle or the first landing.
- Beat-driven type: maintains a clear groove from 1.5–10 seconds, responsible for "moving the middle forward." Suited to recurring type, layout swaps, subtle camera moves and footage switches.
- Closing-landing type: must end cleanly at 13.5–15 seconds, responsible for "having a tail." The last beat must have an end-board landing, a landing point or a sense of closure; it cannot simply stop dead mid-groove.
- Breathing-room talking-head type: dialogue/subtitles take priority; music adds only short sound effects on stresses, cards, subtle push-ins and the final close, never letting music bury the whole piece.

Simple mapping:

- Fresh Cute style: opening hook + light drive + soft landing
- Tech Particle style: scan opening + precise drive + clean landing
- Cool Art style: refraction opening + event drive + dark-field landing
- Dark Pop Glitch style: low-frequency pressure opening + hard-cut glitch drive + cover landing
- Poster Collage style: paper-strip opening + layout drive + paper-texture landing
- Talking-head packaging style: breathing-room opening + voice drive + light-touch landing

## 2. Unified 15-Second Music Timeline

All styles follow this first, then apply their style-specific sound:

```text
0.0–1.5s  HEAD / establish the stage and product; sparse sound, one clear hook, no full-impact hit.
1.5–5.0s  BODY 1 / one clear pulse or texture entry triggers the first Hero or camera move.
5.0–10.0s BODY 2 / one contrast or layer change supports the second angle, macro or Keyword.
10.0–13.5s PEAK / strongest but short accent aligns with the main readable Hero; leave a readable hold.
13.5–15.0s TAIL / final landing or end-board landing; remove extra layers, let the final product and exact text settle; no advertising sting.
```

Bind each major text event to only one music trigger: `beat/downbeat/impact/texture swell/speech stress/gesture contact`. Don't make every character jump on every drum hit. When there is no reliable musical beat, trigger on action or an explicit time point.

Write the music as a `COMPOSITION CUE SCORE`, not just a BPM:

```text
COMPOSITION CUE SCORE:
- cue 1 / establish: [time]; establish the subject, the Display A skeleton and the first Carrier.
- cue 2 / takeover: [time]; trigger the first full-frame Hero or color-field takeover.
- cue 3 / space change: [time]; trigger a subject/text foreground-background swap, panel expansion or the camera passing through a letter counter.
- cue 4 / contrast: [time]; Display B or the second color state takes over.
- cue 5 / resolve: [time]; all layers retract, Display A/subject coexist stably.
```

13–15 seconds usually gets 4–6 cues; 6–8 seconds gets 2–3. One cue can make the Hero, Carrier and lighting land together as a synchronized group, but with only one strongest sound transient. The last cue must correspond to the landing / end board, not keep stacking new layers.

## 3. Style-Specific Music Recipes

### Fresh Cute

```text
Music profile: light 4/4 instrumental, 100–118 BPM, soft marimba or plucked mallet, muted hand clap, small bell sparkle, warm rounded bass, no lyrics.
Energy: low at intro → gentle lift at first Hero → one buoyant accent → soft release.
Cues: soft pluck establishes Display A and the rounded frame; one rounded clap triggers a full-frame Hero/color-state takeover; a short mallet run lets Display B/doodles become the next panel; tiny bell only when dots/starbursts touch the exact word; final warm bass note settles the type cast.
Mix: keep transient accents short; no dense hi-hats, no aggressive sidechain, no childish vocal syllables.
```

Music and picture: the product landing on its platform / gently floating up corresponds to one soft low-frequency hit, a dot or sticker bounce corresponds to one short beat, and at the end let the melody's tail and the text retract together. Recommended: `softbox sweep + sticker pop`; do not layer multiple sound effects.

### Tech Particle

```text
Music profile: precise 4/4 electronic instrumental, 110–128 BPM, tight kick, controlled sub pulse, short metallic tick, granular noise sweep, one cold synth tone, no lyrics.
Energy: restrained pulse at intro → denser pulse during orbit → one clean impact for particle convergence → immediate decay.
Cues: rim scan establishes the spatial plane; particle convergence hits one downbeat; a short high-frequency tick switches solid Display A to outline Display B; one cold impact opens the type/frame portal; all particles return before the resolve cue.
Mix: preserve product detail and dialogue; avoid continuous glitch noise, fake HUD beeps and wall-to-wall distortion.
```

Music and picture: a short tick enters when the cold cyan rim light sweeps across a real component, and only one clean impact is given when the particles converge into the Hero; do not give every particle its own sound.

### Cool Art

```text
Music profile: fused editorial electronic, 112–124 BPM, filtered air, restrained foil/plastic flex, thin glass tick, clean dry beat, muted sub, one tile-click cluster, one metallic tape snap, one deep 3D block hit, one narrow scan zap and one dry fracture crack, no lyrics or chanting.
Energy: sparse refractive establish → clean rhythmic subject/type interaction → dense event impact → brief silence and dark scan climax → low sub/glass release.
Cues: 0.0–2.6 foil flex + glass tick reveals the fold/card; 2.6–6.0 clean beat + tile clicks merges the mosaic and curves Display B; 6.0–9.2 tape snap + one block hit folds type into the event poster; 9.2–12.1 brief silence → scan zap → fracture crack triggers the dark scan response; 12.1–15.0 sub tail + glass settle locks the fused poster.
Mix: play these cues sequentially, never simultaneously; every transient belongs to one visible fold, tile, type block, scan line or subject contact. No continuous glitch bed, wall-to-wall distortion, crowd chant, trailer boom or generic cinematic riser.
```

Music and picture: the sound follows the same "crease → grid → type block → scan → final version" chain; the Hero is first fully readable, and before the sound transient ends, all glitches, refractions and pixel offsets return to stability.

### Dark Pop Glitch

```text
Music profile: dark-pop / cyber-grunge instrumental, 78–96 BPM half-time or 120–144 BPM trap feel, deep descending synth, distorted 808, tape hiss, close breath, film projector rattle, dry industrial metal hit, short reverse inhale, narrow scan zap, one exposure-flash hit, no lyrics except user-confirmed spoken line.
Energy: still pressure → first heavy scan tear → zine hard-cut attack → one red sub impact → empty low-frequency aftershock and cover landing.
Cues: 0.0–3.0 low synth descent + tape hiss establishes the still frame and readable wordmark; 3.0–6.0 distorted 808 + scan zap triggers one 2–4-frame tear and restores; 6.0–10.0 dry metal hit + film rattle supports 2–4-frame inserts; 10.0–13.0 strongest sub impact + exposure flash triggers red particle/registration shock; 13.0–15.0 music drops out to sub tail, then one dry camera/flash hit locks the magazine cover.
Mix: keep every glitch sound short and tied to a visible cut, scan, offset, particle burst or cover lock. No continuous glitch bed, EDM riser, crowd chant, trailer boom, neon synth arpeggio or random stutter.
```

Music and picture: glitch sounds are not an ambient bed but "triggers." Each scan zap, 808, metal hit or flash hits one clear visual event, and when the event ends the subject, logo/wordmark and main title all return to clarity. If the original video audio is kept, new sounds are layered at low level only on the packaging layer.

### Poster Collage

```text
Music profile: tactile 4/4 instrumental, 90–108 BPM, dry drum break, muted bass, paper rustle, typewriter or print-click texture, one brass/wood hit, no lyrics.
Energy: measured tabletop rhythm → layered print accents → one strong collage snap → quiet paper release.
Cues: paper strip/panel assembly follows a short drum fill; full-frame Display A landing makes one dry thump; a small brush/brass hit introduces Display B; registration shift uses a tiny click; one panel expands on the strongest collage snap; final paper/frame retracts on the last bar.
Mix: keep paper and print textures local and quiet; avoid cinematic orchestra, generic riser and continuous vinyl crackle.
```

Music and picture: use a short drum fill when a paper strip slides out of an existing paper seam, use only one click for the registration offset, and let the paper friction sound fade naturally as the torn paper edge retracts. The music must not turn the product into a flat illustration.

### Talking Head

```text
Music profile: no new music by default. If the user explicitly asks for music, use an optional low-density instrumental bed at 80–100 BPM with soft pad or muted pluck, no competing melody, no lyrics and no vocal chops.
Sound palette: choose 3–5 total cues from soft tick / paper flick / muted thump / air swipe / restrained UI click. Keep every transient short, tactile and quieter than speech.
Energy: stable under the voice; one accent only at a real spoken stress, card arrival, editorial punch-in, layout swap, mini-head corner inset or visible gesture; leave clean breathing gaps.
Cues: each of the two or more Keyword Heroes must have one audible muted thump/click 0.05–0.12s before the speech stress; Evidence Card must have one paper flick or restrained UI click; the mini-head corner inset may use one short air swipe or soft tick; 2%–3% punch-in may use one short air swipe; frame/divider settle may use one soft tick. Write the exact event→time→cue map and do not score every word.
Mix: dialogue and original room tone stay in front; duck all non-diegetic sound under important words, preserve the original voice character, and do not add an advertising sting.
```

If the original footage is locked, the original music and dialogue are left unchanged, and only 3–5 low-level short sound effects are layered on the packaging layer; if it is a derivative edit that keeps the original audio, new music lays only a light bed in the gaps. Subtitles, opinion headline type, cards, subtle push-ins and layout swaps must be driven by real speech timing, not by music forcibly cutting off lip movement. When the user explicitly asks for no added sound effects, add no non-original transients at all.

## 4. Executable Mapping from Sound to Type/Camera

```text
MUSIC_CUE_MAP:
- cue_source: [downbeat / snare / impact / texture swell / speech stress / gesture contact]
- time: [exact time]
- camera_response: [one camera change or preserve original camera]
- product_response: [one visible product/light response or N/A]
- type_response: [combined entry, scale, slicing, stroke or scan of Display A/B/Utility/Marks]
- carrier_response: [entry or takeover of frame/panel/strip/grid/color field]
- reset: [exact time or musical decay where all extra layers settle]
```

Correct example:

```text
At 3.6s, one dry kick lands with the product's 3/4 turn. The Hero "[TEXT]" is already fully readable; compress its width by 10% once, hold the complete spelling, then restore by 4.2s. The kick tail fades; no second type event starts.
```

Incorrect examples:

- "Add a really hype track and make all the text explode to the beat."
- "Randomly add drum hits, sound effects and electronic noise."
- "Give every particle its own sound."

## 5. Final Prompt Music Block

```text
MUSIC / AUDIO:
Mode: [preserve_original_audio / style_generated_instrumental / use_uploaded_audio_as_rhythm_reference / no_music].
Profile: [style-specific BPM range, meter, instruments/textures, energy curve, no lyrics].
15-second cues: 0.0–1.5 [intro]; 1.5–5.0 [first cue]; 5.0–10.0 [second cue]; 10.0–13.5 [Hero cue]; 13.5–15.0 [release].
Sync: bind each major type/camera event to one cue_source and exact time. Keep dialogue, room tone and product detail audible. No invented lyrics, brand sting, CTA or random sound effects.
```

For talking heads under `Mode=preserve_original_audio`, append: `Editorial SFX MAP: [exact time] → [Keyword Hero / Evidence Card / editorial punch-in / layout swap] → [soft tick / paper flick / muted thump / air swipe / restrained UI click] → [dialogue ducking and recovery]`. 3–5 audible low-level short sound effects across the whole film, two of which must correspond to different Keyword Heroes and one to the Evidence Card; dialogue sits at least one clear mix layer above every cue; no per-word sound effects.

If there is no music or the user explicitly doesn't want it, write: `MUSIC_MODE=no_music. Non-diegetic music: N/A. Do not add background music.`

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
