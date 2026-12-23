---
name: omniailab-motion-type-rhythm-sync
description: Audio-synced text styles - font-weight-pump (strokes thicken and spring back to the beat) and karaoke-fill-sync (words light up one by one with the voiceover)
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open Source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Audio-Synced Text

Applicability: Sections where titles/slogans are strongly bound to audio tracks; A binds to the rhythm (drum beats), B binds to speech (voiceover word-by-word)
Duration: Single style 4–5s; A takes a 10f decay window per beat, B takes 15–35f per word based on speech rate
Energy: A High (rave feel) / B Medium (read-along guide)

## Intent
Previously, the text motion library only contained "how to enter the scene," with nothing managing "how text present on screen stays alive with the audio."
These two styles fill that gap: A turns the title into a rhythmic organ - strokes twitch and thicken with the kick drum before springing back,
with the text raving, suitable for high-energy visual subwoofer sections; B turns the slogan into read-along subtitles -
whichever word the voiceover reads fills and lights up from left to right, pulling the gaze along, suitable for voiceover/
slogan emphasis sections. The commonality is **text stays still, attributes move**: no displacement, no entrance/exit,
purely font weight/color breathing on the audio beat points.

## Style Selection
| Style | Method | Applicability |
|----|------|------|
| A font-weight-pump | Strokes instantly thicken on hit frame (stroke + font weight jump), ~10f decay to spring back; accent beats get an extra 8% width expansion | Music-driven high-energy sections; title acts as a subwoofer |
| B karaoke-fill-sync | Dark color fills and brightens each word from left to right, progress matches speech rate, stays lit after reading; active words feature a reading guide underline | Voiceover/speech emphasis sections; gaze guidance for multi-word slogans |

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|------|--------|----------|
| A Pulse Envelope | `env=(1−t/10)^0.8` (t=frames after hit, ≥10f precisely returns to 0); `-webkit-text-stroke: 10px·env` + fontWeight jumps between 400↔900 in the env>0.15 window | Continuous stroke decay + discrete font-weight jump must be combined to read as "continuously thickening"; using fontWeight alone has only two levels, using stroke alone changes too subtly |
| A Rhythm | One beat every 20f; accent beats additionally `scaleX = 1+0.08·env` (transform scaling does not alter layout) | Beat distance must be > decay window (20>10); overlapping beats read as twitching |
| A Rhythm Reference | A row of small beat markers at the bottom of the screen, the matched marker flashes dark and enlarges | In silent environments (preview/still frames) without these markers, it fails to read as "following the beat" |
| B Word-Level Timeline | Word-by-word [start,end] frame intervals, linear fill within words; 4–10f pause between words (breath) | Timestamps in practice come from the voiceover cue sheet; uniform distribution reads like machine reading |
| B Fill Implementation | Dual-layer identical text stacking per word: bottom layer light gray + top layer dark color `clipPath: inset(0 X% 0 0)`, X=(1−p)·100 | Independent layers per word avoid measuring word width percentages; single-layer row-wide clips require precise pixel tables and drift easily |
| B Reading Guide | 8px dark underline under active word, width = p·100% | 4px light gray is invisible at 1080p thumbnails (a pitfall in actual rendering this batch); finished words leave no line |
| Ending | A true standstill for ≥20f after the final beat's decay reaches zero / after the final word is fully filled | R1 breathing ruling |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets - parameters are a tuning starting point, not a finalized production spec.
  Initial production runs must be verified against real assets.
- Both styles are **audio-dependent** techniques: Style A hit frames must synchronize with drum beats; Style B fill intervals must
  align with voiceover word boundaries (pinned frames following sound-design §4.5 relative start points) - without audio, Style A reads as
  spazzing out and Style B reads as random color shifting. Do not use in sections without audio tracks.
- Style A production requiring true variable-font continuous weight (wght axis interpolation per frame) first requires confirming font loading
  and renderer support; the demo's stroke + jump fallback has no font risk, and the effect is perceptible.
- Style C [Note: kept as A in original structure context] ≤1 section per film (P4) - title raving steals the spotlight; two sections in the same film cancel each other out.
- Style B word count ≤6 per screen: fill progress becomes unreadable with more words; split across lines or shots.

## Reference Implementation
reference-implementations/typography/text-sync-to-voice/
(FontWeightPump.tsx / KaraokeFillSync.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) - Unauthorized copying, dissemination, or secondary distribution is prohibited.
