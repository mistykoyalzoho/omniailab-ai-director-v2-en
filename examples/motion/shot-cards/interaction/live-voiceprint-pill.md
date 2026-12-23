---
name: omniailab-motion-voice-waveform-live
description: Real-time voiceprint in recording capsule - 64 thin vertical bars fluctuate as "speaking" occurs, towering in the middle and shrinking to a dotted line during pauses, with waveforms scrolling from right to left; speak -> pause -> speak -> submit collapse complete performance
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Real-Time Voiceprint Capsule

Applicable to: Functional shots of voice input/AI assistant "listening to you speak" features; segments with no UI content to display but requiring continuous activity to sustain the visual frame
Duration: ~5s (150f: entrance 12f + speak 1.4s + pause 0.8s + speak 1.4s + submit collapse 0.8s)
Energy: Medium (functional activity, not for showing off)

## Intent
The only waveform in the library is the Spectrum UI—where the title underline splits into spectrum bars as **decorative** music visualization. This card features a **functional** voiceprint: the real-time receipt of "listening to you speak." The distinction lies in causality: the spectrum dances with BGM as packaging; this card dances with "user speech" as a product feature itself. The waveform towers when speaking, shrinks to a row of dotted lines during pauses, and history scrolls off to the left—the audience reads from the waveform fluctuations that "it is truly listening," sustaining a 6s+ shot entirely on this activity without needing any other content. Division of labor with the Gauge Display: the gauge is a mechanical ritual of "reporting a value," while this card is the vital sign of "continuous listening" with no final value.

## Motion Core
- **Frame-determined pseudo-randomness is the lifeline**: mulberry32 sampling values by integer sample points + smoothstep neighboring interpolation (value noise), without Math.random—rendering is reproducible and adjacent frames are continuous
- Scrolling sensation: sample time for the i-th bar = f - (N-1-i)·1.6, the rightmost bar is "now," and history flows leftward; it is not the bars panning, but each bar reading the signal at a different moment
- Bar height = speech envelope (trapezoidal seg speak/pause dual modes + syllable noise 0.55 + 0.45·noise) × spatial weight of the middle section sin^0.8 × per-bar jitter (0.35 + 0.65·noise); silence is clamped to a 5px dotted line
- Submission: button compresses scale 1 -> 0.82 -> 1 with a 3f bounce, waveform collapses to 0.06 over 12f with Easing.in, and microphone glow brightens/dims with the envelope

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|-----------|---------------|-----------------|
| Bar count/gap | 64 bars, 6px gap (1320px wide capsule) | Fewer than 40 bars reads as an equalizer; denser than 90 bars makes individual bar fluctuations unreadable |
| Scroll rate | 1.6 frames/sample point | Too fast and history brushes past like a glitch; too slow and the "scrolling sensation" disappears, turning into stationary shaking |
| Speak-pause envelope | seg trapezoid rise 5f / fall 7f; demo speaks 15–57f, pauses 80–124f | The pause segment must truly collapse into a dotted line—without the contrast of "pause," "speak" holds no ground |
| Syllable noise | 0.55 + 0.45·noiseAt(t/4.5) | Without the syllable layer, the waveform is a smooth hill, making the "cadence of a sentence" unreadable |
| Middle weight | sin^0.8 spatial envelope | Without weight, the whole field has equal height like an equalizer; with an exponent >1.5, the center stands out alone like a single jump |
| Silence clamp | max 5px dotted line | Clamping to 0 causes the waveform to vanish and read as a disconnected line; the dotted line represents "listening but you are not speaking" |
| Submit collapse | 12f Easing.in to 0.06 + button compression and bounce 3f | Collapse represents "this speech has been taken away"; fading out fails to convey the submission semantic |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not finalized production specifications; first-time deployment requires verification against real assets
- **When a soundtrack is present, the waveform must follow the human voice**: If the film is equipped with a real narration/voiceover, the speak-pause segments of the envelope must align with the speak-pause of the audio track; a one-second misalignment will break the illusion. A purely synthesized envelope can only be used for music-only tracks without voices
- Can coexist in the same film with the Spectrum UI (one is functional, one is decorative), but do not use the exact same bar visuals—height, color, or corner radius must differ by at least one tier, otherwise the audience will read it as the same element intruding randomly
- The demo's glassmorphism capsule (backdropFilter blur 24px) features a raycast dark-field style; for bright-toned films, simply switch to a solid-background capsule while keeping the voiceprint parameters unchanged
- The microphone using an emoji plus a grayscale filter is a placeholder—replace with an SVG icon in production
- Sound: The visual of this card is the "shape of sound," which pairs best with human voice; the submit button should feature a light pop sound + collapse paired with a short downward pitch bend

## Reference Implementation
reference-implementations/interaction/live-voiceprint-pill/
(VoiceWaveformLive.tsx)
Original film source: raycast-teams 19.5–26.0s

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, propagation, or secondary distribution is strictly prohibited.
