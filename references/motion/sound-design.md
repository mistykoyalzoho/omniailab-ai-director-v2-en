---
name: omniailab-motion-sound_design
description: SFX selection and frame-spotting method: how to use the scene-categorized SFX library, rules S1–S4, and special handling for long samples and quiet sources.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Sound Design

Source: sound design work on the template film (`examples/motion/project/`). Rule numbers S1–S4 are defined in `aesthetic-principles.md`.

All of the template film's sound is managed in a single file (`examples/motion/project/src/demo/Main.tsx`: the `SFX[]` spotting table). Scene components contain no audio code. Sound is a timeline-level asset, not a shot-level asset.

## Contents

- Method
- BGM Selection
- SFX Vocabulary
- Sync Techniques

---

## 1. Method

**Order: picture structure essentially locked → lay the BGM first to set the energy skeleton → spot SFX beat by beat.**

1. **BGM first, to set the energy skeleton.** One BGM track runs under the whole film, with its volume envelope fading in and out at head and tail via `interpolate` (template film: `[0, 30, TOTAL-50, TOTAL] → [0, 0.34, 0.34, 0]`, i.e. a 1s fade-in and a 1.7s fade-out). Keep BGM around 0.34 to leave headroom for SFX. The track's energy curve must match the shot list's energy curve (low open → mid-section build → outro peak), and candidate tracks must be auditioned laid under the cut. Listening to a track on its own cannot tell you whether its character fits (S1). Mount the BGM `<Audio>` behind a boolean inputProp (e.g. `bgm`, default `true`); SFX are not affected by this switch. Any film scored with BGM always ships two final renders, with the no-BGM version rendered from the same timeline: `npx remotion render ... --props=props-nobgm.json` (file contents `{"bgm":false}`; the Windows shell strips double quotes from inline JSON, so a file is the safest route; on macOS/Linux you can also pass it inline as `--props='{"bgm":false}'`).
2. **Choose the vocabulary by "film genre," not by "event" (S1).** The SFX vocabulary for a product promo = whoosh (camera moves) / impact (landings) / riser (build-ups) / sparkle (light effects, directory `light/`) / transition (transitions). Game sound-pack **timbres** (synth plucks/bloops, cartoon boings) are banned. The template film's first pass chose sounds by UI event semantics (click/drop/confirmation), and the user killed it on first listen: "This sounds way too much like a game."
   **What is banned is the timbre, not the action**: if the picture really shows a click, a switch, or shattering, it should get the matching Foley (the template film itself uses `click-camera.mp3` and gives it the loudest level in the film, 0.6). But `sfx/ui/` must be auditioned file by file: it holds both real switch Foley and synthesized feedback tones, and the latter are exactly the texture this rule excludes (see the triage table in 3.3). `sfx/glass/` contains real shattering material sounds. The diagnostic question is in aesthetic-rules S1.
3. **Spot SFX beat by beat, managed in one declarative table (S2).** SFX are a `{ from, src, volume }[]` array, each entry commented with the on-screen action it serves ("hero card: whoosh up on the pop"); at render time each entry is wrapped in a `<Sequence from={s.from}>`. Never lay sound effects by feel.
4. **Beyond the general sounds, reserve "picture-specific custom" slots.** Once the vocabulary is final, distinctive on-screen actions will still need dedicated Foley (keyboard sound for a typing reveal, pops for week-by-week drop-ins). A generic swoosh cannot cover these actions (S4).

Timing lesson: audio work on the template film did not start until after roughly 30 rounds of picture changes (in the last few finishing rounds). Once, a BGM swap and a picture redo were bundled into the same round of changes; the picture kept changing afterward, and the whole SFX table had to be scrapped and respotted. **Sound always comes after picture lock** (S3); details in Section 4.

---

## 2. BGM Selection

### Evolution: three drafts (34 minutes)

| Draft | Track | Source/License | Why it was replaced |
|---|---|---|---|
| v1 | Kevin MacLeod – *Inspired* (warm ambient piano bed); the alternate *Deliberate Thought* was downloaded in the same batch but never used | incompetech, CC-BY | User: "Switch the BGM to something with more rhythm, more energetic and upbeat." Ambient piano lacked energy |
| v2 | Kevin MacLeod – *Life of Riley* (upbeat folk-pop) | incompetech, CC-BY | User: "Both the music and the sound effects sound way too much like a game. Find me something with strong drums and a strong rhythm." Upbeat ≠ promo character |
| v3 (final) | Mixkit tech-house drum bed (`bgm-tech-house.mp3`), volume raised to 0.34 | Mixkit license | Never replaced again; carried through to the final cut |

v1→v2 was rejected again only 22 minutes later, which shows the tracks were never heard in the context of the cut. **Candidate tracks must be auditioned laid under the cut before deciding** (S1 self-check item).

### Selection criteria (reverse-engineered from the user's own words)

- **Strong drums, strong rhythm**, with electronic beds (tech-house and the like) preferred; "pleasant/upbeat" is not a criterion.
- The character benchmark is "a typical product promo video": with eyes closed, listening to the audio alone, it should sound like a product launch teaser, not a mobile game (S1).
- The energy curve must carry the whole film's structure: a steady drum bed suits layered SFX, while a track with an overly busy melody will fight the Foley.

### Free-license source list

| Source | License | Good for | Notes |
|---|---|---|---|
| [Mixkit](https://mixkit.co/) | Mixkit License (free for commercial use, no attribution) | BGM + cinematic SFX (whoosh/impact/riser/sparkle) + all kinds of Foley | Main source of the template film's final BGM and SFX; metadata is often stripped after batch downloads, so **record the track name/URL at download time**, or it cannot be traced back later (the template film's `bgm-tech-house.mp3` can no longer be matched to a specific track in the Mixkit library; verify before commercial use) |
| [incompetech](https://incompetech.com/) (Kevin MacLeod) | CC-BY 4.0 (attribution required) | BGM; large library, filterable by mood | Source of template film v1/v2; mind the CC-BY attribution obligation |
| [Kenney](https://kenney.nl/assets) (sound packs) | CC0 | Game projects | **Banned for product promos** (S1). Brought into the template film and then deleted wholesale; listed here only for license records |

---

## 3. SFX Vocabulary

### 3.0 Directory structure and how to find sounds

```
examples/motion/assets/
  bgm/                5 tracks  BGM alternates (tech-house drum bed + house/hip-hop)
  sfx/<category>/   149 files  split into 16 categories by scene/material
```

**To find a sound, pick the category first, then the timbre.** Look up the on-screen action you need to score in the table below, then audition in the matching directory.

How the five S1 vocabulary words map to directories (**the directory for `sparkle` is named `light/`; there is no `sparkle/` directory in the library**):

| Vocabulary | whoosh | impact | riser | sparkle | transition |
|---|---|---|---|---|---|
| Directory | `transition/` | `impact/` | `riser/` | **`light/`** | `transition/` |

whoosh and transition both live in `transition/` (camera-move and transition timbres overlap by nature); the other 11 categories are the **Foley layer** outside the vocabulary (S4's "picture-specific custom" slots).

| Category | Count | Contents | When to go to this directory |
|---|---|---|---|
| `transition/` | 23 | whoosh / sweep / swoosh / wind | Camera moves, scene changes, elements flying in and out |
| `impact/` | 14 | impact / thud / stomp / bass hit | Landing hits, downbeats, slams |
| `riser/` | 1 | Rising build-up | Energy build before the finale / a big shot |
| `camera/` | 10 | Shutter, lens, zoom | Photo feel, crash zoom, focus, iris |
| `ui/` | 18 | Clicks, switches, notifications, pops | UI feedback, theme toggles, list drop-ins |
| `text/` | 13 | Typewriter, keyboard, writing | Typing reveals, line drawing, underlines |
| `paper/` | 10 | Paper, page turns, printing | Page-turn transitions, tearing, papercraft, riso |
| `film/` | 8 | Projector, film, tape, vinyl | Trailer grammar, film strips, rewind speed ramps |
| `light/` | 10 | sparkle, light effects | Light sweeps, lighting up, afterglow flashes |
| `data/` | 13 | glitch, electricity, data | HUD, streaming output, skeleton screens, glitches |
| `scifi/` | 5 | Tech, space, room tone | Space camera moves, system room tone (long-sample beds) |
| `mech/` | 8 | Mechanical, industrial, locks | Part assembly, locking, morphing |
| `glass/` | 4 | Glass, shattering | Shatter transitions, hard-cut impacts |
| `fluid/` | 5 | Ink, water, fluid, particles | Ink openings, particle fills, bubbles |
| `crowd/` | 3 | Crowds, applause, breathing, heartbeat | Group-photo endings, launch-event feel, tension |
| `counter/` | 4 | Counters, gauges, clocks, countdowns | Number rolls, readouts, timelines |

Per-file sources and licenses are in `examples/motion/assets/license-notes.md` (a full table of paths and URLs for the 149 SFX + 5 BGM tracks).

Note: categories are **an index for finding sounds, not a criterion for scoring**. Selection still follows the genre-vocabulary discipline in Section 2. Material sounds such as `glass/` `crowd/` `fluid/` are "picture-specific custom" slots (S4); generic transitions should still prefer `transition/` `impact/`.

### 3.1 Base layer: the 14 files actually used in the template film

The table below is the batch used in the template film's final cut. **"Typical spot position" is the only sound data in this repo with real-production frame numbers**; when reusing, take the relative meaning, not the absolute values (30fps, 1085f total). Durations come from ffprobe. The path column gives the post-restructure location.

| File | Directory | Duration | Use case | Typical spot position (template film) | Source and license |
|---|---|---|---|---|---|
| `bgm-tech-house.mp3` | `bgm/` | 288.7s | Full-film drum-bed BGM, electronic tech-house | Bed under the whole film, volume envelope 0→0.34→0.34→0 | Mixkit (cannot be traced to a specific track; verify before commercial use) |
| `transition-soft.mp3` | `sfx/transition/` | 1.27s | Soft transition: brand settle, scene entry | f12 / f277 / f475 / f623 / f779 (one hit on each new scene) | Mixkit |
| `whoosh-fast.mp3` | `sfx/transition/` | 1.76s | Fast camera moves, batches of elements flying out | f78 brand→dashboard, f340/356 card-deal acceleration, f435 filter grid flying out | Mixkit |
| `whoosh-big.mp3` | `sfx/transition/` | 2.32s | Large camera moves: pop-up, pull-out, swing back | f127 hero card pop-up, f308 orbit pull-out, f388 swoosh back to search bar | Mixkit |
| `sparkle.mp3` | `sfx/light/` | 4.55s | Light-effect reveals: scan beams, closing flash | f141 hero card beam, f1005 closing rule flash | Mixkit |
| `transition-snap.mp3` | `sfx/transition/` | 0.57s | Short snap for settling/snapping back into place | f204 hero card impact reseat | Mixkit |
| `swoosh-quick.mp3` | `sfx/transition/` | 0.78s | Unified sound for title-card entrances, light push-ins | f220/565/725/885 four title cards, f455 push-in after click | Mixkit |
| `keyboard.mp3` | `sfx/text/` | 19.6s | Real keyboard typing Foley (long sample, trimmed per passage) | f401 search box input (trimmed to 24f), f781 weekly report page "writing itself" (trimmed to 44f) | Mixkit |
| `click-camera.mp3` | `sfx/camera/` | 0.35s | Click confirm/shutter feel (loudest in the film, vol 0.6) | f451 click card into detail, f648 papers counter settles | Mixkit |
| `riser-cine.mp3` | `sfx/riser/` | 4.81s | Cinematic rising build into the finale | f945 start of outro group-photo assembly | Mixkit |
| `impact-cine.mp3` | **Deleted from the library** | 4.06s | Cinematic accent hit (vol 0.55, the film's SFX peak) | f980 wordmark stamp landing | Mixkit |
| `pop.mp3` | `sfx/ui/` | 0.48s | Short pops for list items dropping in one by one | f840–865 weekly report week list, 6-hit run, one every 5f, volume stepping down 0.40→0.25 | **Source unverified** |
| `impact-transition.mp3` | `sfx/impact/` | 4.87s | **Dead asset: never referenced in the film**; backup impact downloaded in the same batch as the final SFX | None | Mixkit (same batch), not wired in |
| `typewriter.mp3` | **Deleted from the library** | 0.22s | **Dead asset: never referenced in the film**. The document page reveal actually uses `keyboard.mp3` trimmed to 44f; this file was downloaded but never wired in | None | **Source unverified** |

Summary: 12/14 actually sound in the film; 2 dead assets (`impact-transition.mp3` kept in the library, `typewriter.mp3` deleted); `pop.mp3`, whose source is unverified, is still in the library.

**Handling of the two deleted files (2026-07-27 cleanup)**:

- `impact-cine.mp3` was deleted from `examples/motion/assets/`, but **the template film still renders normally**: Remotion reads an independent copy in `examples/motion/project/public/audio/` (`staticFile('audio/...')`), which is still there, so `Main.tsx:86` needs no change. When a new project reproduces the three-beat outro phrase, use `sfx/impact/impact-deep-whoosh.mp3` instead: it is **byte-for-byte identical** to the original `impact-cine.mp3` (md5 `ce27fd2f`, see 3.2), the same Mixkit asset, Cinematic whoosh deep impact.
- `typewriter.mp3` was deleted (it was a dead asset anyway; typing reveals actually use trimmed `keyboard.mp3`). For single-keystroke Foley, use `sfx/text/typewriter-hit-single.mp3` or `typewriter-hit-hard.mp3`.

### 3.2 Same asset, different names: 4 pairs of byte-identical files

A library-wide md5 comparison on 2026-07-27 found that 4 pairs across the base layer and the first expansion batch are **the same Mixkit asset downloaded twice and saved under two names**:

| Pair | Actually the same asset | Status |
|---|---|---|
| `transition/transition-soft` = `transition/air-zoom-vacuum` | Air zoom vacuum | Both present |
| `transition/swoosh-quick` = `transition/sweep-fast-small` | Fast small sweep transition | Both present |
| `impact/impact-transition` = `impact/impact-epic-trailer` | Movie trailer epic impact | Both present |
| `impact/impact-cine` = `impact/impact-deep-whoosh` | Cinematic whoosh deep impact | `impact-cine` deleted, `impact-deep-whoosh` kept |

**These pairs cannot be used for the "two-sample alternation" in 4.2**: the bytes are identical, so alternating them changes nothing and the machine-gun effect remains.
For real two-sample alternation, pick files from the same category that are close in timbre but different (e.g. `text/typewriter-hit-hard` + `text/typewriter-hit-soft`).

Lesson: same-asset duplicates in the library are the inevitable result of "judging duplicates by filename after batch downloads." **Run an md5 dedupe before adding new SFX to the library**; don't trust names:
```bash
find assets/audio -name '*.mp3' -exec md5 -r {} \; | sort | awk '{print $1}' | uniq -d
```

A by-product of the comparison was recovering the original URLs of 7 base-layer files (see `ATTRIBUTION.md`), which previously could not be traced because metadata was lost in batch downloads.

### 3.3 The `ui/` directory must be auditioned file by file, never cleared wholesale

`ui/` is the only category in the library with **mixed internal textures**: it contains both real object Foley and synthesized UI feedback tones, and the latter are exactly what S1 excludes. Checking the original Mixkit name is the quickest way (`tone` / `bleep` / `alert` / `notification` are strong signals of a synthesized sound):

| File | Original Mixkit name | Texture |
|---|---|---|
| `switch-light` | Light switch sound | ✅ Real light switch |
| `switch-tap` | On or off light switch tap | ✅ Real light switch |
| `switch-click-quick` | Quick switch click | ✅ Real switch |
| `pop` | (source unverified) | ✅ Used in the template film's final cut (6-hit run on the weekly report week list) |
| `hitech-touch-magnet` | Hi-tech touch with magnet | ⚠ Magnetic snap texture, leans synthetic but has physicality; decide by the film's tone |
| `chime-crystal` | Crystal chime | ⚠ Crystal wind chime; a light-effect/decorative sound rather than UI feedback, can also be used like `light/` |
| `pop-electric` | Electric pop | ⚠ Electronic pop; usable in rapid runs, slightly synthetic as a single hit |
| `ui-select-click` | Select click | ⚠ Interface click, cleaner than the ones below |
| `ui-click-tone` | Cool interface click tone | ❌ Synthesized tone |
| `ui-confirm-bleep` | High tech bleep confirmation | ❌ Synthesized bleep |
| `ui-confirm-tone` | Confirmation tone | ❌ Synthesized tone |
| `ui-tone-quick` | Digital quick tone | ❌ Synthesized tone |
| `ui-success-soft` | Success software tone | ❌ Synthesized tone (the "success" semantics are exactly the kind the S1 precedent rejected) |
| `ui-notify-tech` | Technology notification | ❌ Notification sound |
| `ui-message-pop` | Message pop alert | ❌ Notification sound |
| `ui-popup-dry` | Dry pop up notification alert | ❌ Notification sound |
| `ui-option-select` | Interface option select | ❌ Synthesized interface sound |
| `ui-select-modern` | Modern technology select | ❌ Synthesized interface sound |

Usage:
- ✅ tier can be used directly as Foley for interactive actions (the switch in a `theme toggle`, the detent change in a `segmented control close-up`).
- ⚠ tier **must be auditioned in the context of the cut** before deciding; don't judge it in isolation.
- ❌ tier is not used in product promos by default. **Exception**: when the film deliberately tells a "the system is speaking" story (HUD announcements, AI confirmation receipts, error demos), it is an intentional stylistic choice. Per the aesthetic-rules usage guidelines, any deliberate rule violation must be written into the project brief.

The same file-by-file audition discipline applies to `data/` and `scifi/` (which are naturally full of synthesized sounds), except that those two categories exist for a "digital/tech texture" in the first place, so they are not mistaken for general interaction Foley the way `ui/` is.

## 4. Sync Techniques

### 4.1 Spotting method

- **Declarative central registry**: `SFX: { from, src, volume }[]`, each entry commented with its on-screen action; the render layer iterates the array and wraps each entry in `<Sequence from={s.from}>`. Keep the frame table and the shot list (`AIFL_SHOTS`) in the same file for cross-reference (S2).
- **Truncate long samples with Sequence, don't cut the audio files**: `keyboard.mp3` (19.6s source) gets a `durationInFrames` of 24f or 44f depending on context; everything else gets a uniform 90f so that ≤3s sources play out naturally. Audio duration must match the on-screen action exactly (S4). **21 files in the library are longer than 5s and must be given an explicit `durationInFrames`**; at the 90f default they keep sounding after the action ends (see the table below).
- **Volume layering**: BGM sits at 0.34 as the bed, with SFX in a normal range of 0.2–0.6. The click confirm is loudest at 0.6 and the tail of the pop run is quietest at 0.25, using loudness to express "how important this beat is" (the 0.14 that once appeared came from the deleted v2 pluck run and is not part of the final range). **But the 0.2–0.6 range assumes the source peaks near 0dB**: `volume` is a multiplier, not a target level. The 7 files in the library that were recorded quiet (peak <-12dB) may still be buried by the BGM even at 1.0. First choice is to swap the source or pre-normalize; if necessary you can apply >1 gain (Remotion supports it, but the preview clamps to 1.0, so peaks must be verified on the render). The list and three fixes follow below. After spotting, audition the render; don't trust the numbers alone.

#### Long samples that need explicit truncation (>5s, 21 files)

| File | Duration | Usage |
|---|---|---|
| `scifi/scifi-computer-ambience` | 23.5s | Room tone, bed under an entire shot |
| `film/projector-spin-antique` | 21.7s | Room tone/loop, trim per passage |
| `text/keyboard` | 19.6s | Typing passages; template film trims to 24f / 44f |
| `text/write-blackboard` | 13.9s | Line-drawing passages, trim to stroke duration |
| `mech/mech-robotic-futuristic` | 9.6s | Full assembly/morph |
| `camera/camera-autofocus` | 9.6s | Focus; usually only the first 10–20f |
| `paper/paper-book-browse-fast` | 9.3s | Continuous page turns, trim by page count |
| `scifi/space-intro-futuristic` | 8.1s | Opening build-up |
| `light/light-spell` | 8.0s | Full light-up |
| `impact/impact-cine-big` | 7.9s | Landing with a long reverb tail; cutting the tail sounds dry |
| `scifi/tech-hum-futuristic` | 6.0s | Room tone |
| `transition/wing-flutter` `swoosh-slow` `wind-pass-vibrate` | 5.0–5.7s | Camera moves, fit to move duration |
| `paper/paper-wind-blow` | 5.5s | Full paper scatter |
| `mech/metal-drop-scifi-small` | 5.5s | Settle, with tail |
| `light/light-aura` `light-transition-magic` | 5.1–5.5s | Light-effect afterglow |
| `impact/impact-movie-epic` | 5.1s | Landing, with long tail |
| `data/power-up-electronic` | 5.0s | Full power-up/light-up |
| `crowd/applause-rhythmic-loop` | 5.0s | Loopable applause |

Rule of thumb: **room tone/loop types** (ambience, hum, projector) are laid to shot duration; **action types** are trimmed to action duration; **impacts with long reverb tails** (`impact-cine-big` `impact-movie-epic` `metal-drop-scifi-small`) should decay naturally, since a hard cut sounds dry.

#### Files recorded quiet (peak <-12dB, 7 files)

**Get one thing straight first: `volume` is a multiplier, not a target level.** `volume={1}` just means "play as-is": a source at -24.6dB is still -24.6dB at 1.0. The BGM peaks near 0dB and sits around -9.4dB as a bed at 0.34, so even at the 1.0 ceiling `data-load-os` is still 15dB below the BGM and **gets buried by the drum bed all the same**. Advice to "cap the volume at 1.0" is useless.

| File | Peak | Below BGM (-9.4dB) by | To cut through the BGM (about -6dB) needs |
|---|---|---|---|
| `data/data-load-os` | -24.6dB | -15.2dB | ~8.5x |
| `text/pencil-write-short` | -22.7dB | -13.3dB | ~6.8x |
| `text/write-fast` | -20.0dB | -10.6dB | ~5.0x |
| `transition/wing-flutter` | -17.9dB | -8.5dB | ~3.9x |
| `camera/ui-zoom-in` | -14.3dB | -4.9dB | ~2.6x |
| `counter/clock-knob-spin` | -14.0dB | -4.6dB | ~2.5x |
| `counter/clock-tick-single` | -13.9dB | -4.5dB | ~2.5x |

Three fixes, in priority order:

1. **Swap the source (first choice)**. Find an alternative in the same category that peaks near 0dB: `data/` has 12 other options, `counter/` has 3, `text/` has 12. Boosting a quiet source also boosts its noise floor; swapping in a well-recorded one is less work than rescuing a bad one.
2. **Pre-normalize** (when you want to keep this timbre). Normalize with ffmpeg before adding it to the library; one clean pass, and at spotting time you can use the normal 0.2–0.6 range:
   ```bash
   ffmpeg -i in.mp3 -af "loudnorm=I=-16:TP=-1.5" out.mp3   # or -af "volume=8.5"
   ```
3. **Give `volume` a gain above 1**. Remotion **allows** `volume>1` and genuinely amplifies. Measured in this repo: `data-load-os` at `volume={4}` outputs -12.7dB and at `{16}` outputs -0.7dB (i.e. 4x≈+12dB, 16x≈+24dB, consistent with the 20·log₁₀ conversion). Verified against the Remotion source: `validateMediaProps` only rejects `volume<0`, not >1; the Web Audio path writes the value straight into `gainNode.gain` with no clamping.
   Two caveats you must know:
   - **The preview clamps to 1.0**: `Math.min(volume, 1)` appears only in the legacy `<audio>.volume` fallback path (Safari / Web Audio disabled). In other words, **what you hear in preview may be quieter than the final render**; judge by the render.
   - **Boosting gain raises the noise floor too, and may clip**. Always check peaks after rendering; if `max_volume` approaches 0.0dB, back off the gain or switch to fix 1/2:
     ```bash
     ffmpeg -hide_banner -i out.mp4 -af volumedetect -f null /dev/null 2>&1 | grep max_volume
     ```

Conversely: most files in the library peak near 0dB, so 0.6 is already "the loudest beat in the film" territory. When adding new SFX to the library, note the peak while you're at it:

```bash
ffmpeg -hide_banner -i <file>.mp3 -af volumedetect -f null /dev/null 2>&1 | grep max_volume
```

### 4.2 Pitch variation and avoiding the machine-gun effect

**This repo has no evidence of playbackRate pitch shifting** (a repo-wide `grep playbackRate` on the template film returns zero hits). Rapid runs of similar elements avoid the machine-gun effect with a combination of three techniques (S2), not pitch shifting:

1. **Two-sample alternation**: rapid runs alternate between two similar samples (the template film's 8-hit deck-deal alternates pluck_002/pluck_001).
2. **Stepped volume decay**: decay linearly along the sequence to create a "sense of distance"; the final 6-hit pop run goes 0.40/0.37/0.34/0.31/0.28/0.25.
3. **Spacing follows the animation curve's acceleration**: hit spacing tightens with the picture's accelerating rhythm (8f→3f); when it gets so dense it blurs together, **deliberately let the sound fade into a single swoosh** instead of scoring each hit. The ear, like the eye, cannot pick out individuals in a blur.

Target feel: a rapid-run passage should be "a rhythm you can count," not mechanical repetition (S2 self-check item).

### 4.3 riser→impact: the shot-closing phrase

The fixed three beats for a big shot (especially the outro):

```
riser-cine (start of assembly/build-up) → ~35f later impact-deep-whoosh (main subject stamp lands, the film's loudness peak) → 25f later sparkle (afterglow light effect)
```

Template film f945→f980→f1005: the only phrase that was never changed after the final sound direction was set (in the template film the middle beat's file is named `impact-cine.mp3`, now deleted from the library; the library equivalent is the byte-identical `impact-deep-whoosh.mp3`, see 3.1). Energy build, accent hit, and afterglow landed as a set on the first try. Other reusable small phrases: scene change = one `transition-soft` hit; title-card entrance = unified `swoosh-quick`; click confirm = `click-camera` (given the film's highest SFX level).

### 4.4 Rework lesson: accounting for three respots

The template film's entire SFX table was respotted three times, and **two of those were purely knock-on costs of picture rework** (S3):

| # | Cause | Nature |
|---|---|---|
| 1 | Wrong timbre direction (game sound pack → cinematic vocabulary) | Rework of the sound itself, unavoidable |
| 2 | Picture timeline change (total length 1020→1085), every from value in the table shifted | **Knock-on cost of spotting sound before picture lock** |
| 3 | Animation added to the weekly report section's picture; that section's SFX rewritten | Same as above (local) |

As a rule: **do sound after picture lock; any change that alters shot duration/order always ends with "re-sync every SFX frame number in the table"** (S3). Counterexample: once, a BGM swap and a deck-deal picture redo were stuffed into the same commit; the picture changed again afterward, and the sound effects were spotted for nothing.

### 4.5 Always spot relative to the shot start, never to absolute frames (hard rule)

The template film's SFX table spots **absolute frame numbers**. A single-file array makes shifting the whole table easy (the 2nd respot was one diff), but absolute frames mean zero structural reuse: change the duration of any one shot and every entry after it becomes invalid.

Practice: write spots as `SHOTS.<shot>.from + offset` (an offset from that shot's start; for beat-synced films write `beatF(n)`, see music-beat-sync.md). That way, as long as the beats inside a shot don't change, changing the duration of an earlier shot only requires one update in the shot list and the SFX follow automatically, which eliminates the vast majority of respots. Start every new project with relative spotting; never write bare frame numbers.

### 4.6 Compensate two offsets for audio-picture sync (hard rule)

The design intent is "the source's peak lands on the target beat frame." Between intent and the final cut sit two offsets, and
if neither is compensated they stack. In this repo the heaviest hit was measured 0.27s late, which clearly reads as out of sync;
in a beat-synced film, being off by 2–3 frames is enough that the audience can't hear "this hit is on the drum," and a well-motivated beat-synced
move reads as random jitter (S5 precedent). Unified formula (compute in floating point, round only in the last step):

```
Sequence.from = target peak frame − source peak lag frames − output audio track offset frames
```

**Offset one: final output audio track offset (measured per render pipeline).**
The entire audio track of the rendered film has a fixed lag relative to the video. The root cause is in the **output encoding/muxing
chain**, not in the behavior of `<Audio>` or `Sequence.from`: AAC encoders add
encoder priming (warm-up samples padded at the head), typically 2048 samples at 48kHz
= 1.28f@30fps. In this repo's DemoPromo, click measured a 2032-sample lag and
impact 2066 samples (≈1.27–1.29f), matching the priming fingerprint; and the render's
(demo-ref.mp4) audio track edit list (elst media time=0) does not declare trimming of this
head padding, so after decoding it shows up as a real offset. Remotion is officially tracking the same family of issues:
remotion-dev/remotion#7099.

- **Record per pipeline, not per "film"**: the offset is determined by four factors, Remotion version + audio codec +
  sample rate + container, and measured values are filed together with all four; if none of the four change
  the value can be reused, and if any one changes it must be remeasured. Priming size varies by encoder (ffmpeg's built-in
  aac ≈1024, fdk-aac 2048, Apple ≈2112 samples), so no constant can be assumed.
- In the promo-ink era an offset of **4f** was measured (≈133ms/6400 samples), far larger than
  priming can explain, with the root cause unverified. It is kept only as a warning that "old constants cannot be carried across pipelines,"
  not as a statement of mechanism.

Measurement method (done after rendering; one accurate measurement serves the whole pipeline):

```bash
ffmpeg -i out/promo.mp4 -vn -acodec pcm_s16le /tmp/render-audio.wav
```

Take the **original files** of 2–3 sharp SFX and run a normalized cross-correlation against the rendered audio track (numpy
`np.correlate` is enough); the peak position minus the designed frame number is the offset. Only when the residuals of several probes
agree is the measurement accurate; measuring a single point may collide with the source's own peak lag.

**Offset two: the source's own peak lag (measured per file).**
In many sources the energy peak is not at the file head (crescendo attacks, leading breaths), so aligning by file head means
arriving late. Measured examples: brush-write 2f, paper-slide 10f, ink-char as deep as 24f.
Locate the peak with the audio energy envelope, and record it alongside max_volume when adding new SFX to the library
(see 4.1; the same principle as music-beat-sync §4, "align sources by their internal peak, not by the file
head").

Render-layer implementation: the SFX table keeps the `{ from, src, volume }` schema from §4.1 unchanged,
and the three-term breakdown happens inside the `from` expression (a complete audit trail; never hand-edit frame numbers entry by entry):

```tsx
// Measured on this pipeline: Remotion 4.x + AAC 48kHz mp4, 2026-08-23, click/impact dual-probe cross-correlation
const OUTPUT_AUDIO_OFFSET_F = 1.28;
const PEAK_F: Record<string, number> = { 'impact-deep-whoosh.mp3': 2 /* measured per file */ };
const sfxFrom = (targetPeakF: number, src: string) =>
  Math.max(0, Math.round(targetPeakF - (PEAK_F[src] ?? 0) - OUTPUT_AUDIO_OFFSET_F));
// In-table usage: { from: sfxFrom(SHOTS.outro.from + 35, 'impact-deep-whoosh.mp3'), src: ..., volume: 0.55 }
```

Two edge cases to note:
- **Don't add the offset to durationInFrames**: once the whole window shifts earlier, its start and end points move back into place together
  perceptually; lengthening the window of a truncated SFX (a long sample trimmed with explicit durationInFrames)
  plays content that should have been cut.
- The `Math.max(0, ...)` floor means spots within roughly the first 2f of the film cannot be fully compensated;
  log the residual in the acceptance sheet, and avoid designing accent hits in the first 2 frames.

The BGM side works the same way, but the bookkeeping lives elsewhere: the source music grid constant `SOURCE_BEAT0` keeps the analyzed
true value untouched, and the output offset gets its own constant that feeds into the `beatT` conversion; see music-beat-sync
§5b. Both places share the same cross-correlation measurement method.

Acceptance: re-render after compensation and rerun the cross-correlation on 2–3 probes; residuals ≤0.5f pass.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution, or redistribution is prohibited.
