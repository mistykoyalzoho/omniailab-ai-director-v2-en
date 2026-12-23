---
name: omniailab-motion-spectrum-morph-ui
description: A title underline breaks into vertical spectrum bars, animates to the music for two bars, then collapses into a line; audio visualization integrated into the UI.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Spectrum-morphing interface

Applicable to: Music-driven highlights (chorus entries or dense drum passages); title underlines and chapter dividers.
Duration: ~ 4.7s (split 8f + jump 64f + collapse 12f + still 39f)
Energy: Medium

## Intent
The library's text-to-sound technique A already pulses word weight to music. This card instead turns
an unobtrusive UI component into an equalizer for two bars: the underline
splits into 28 spectrum bars, then **reassembles exactly into its original form**. That borrow-and-return structure
gives the effect its purpose: the audience first recognizes an underline, sees it transform, then
watches it return. Starting with spectrum bars would make this an ordinary music visualization. Restore
the original 8px line with pixel-perfect alignment.

## Core animation
- Anchor all 28 bars to the underline's original y; they **grow upward only**. At collapse, bar widths and gaps
  must reconstruct the full 720px line (gap 0 ↔ 6px; when gap < 1, add 0.5px to bar width to prevent seams).
- Outside the spectrum segment, conditionally render the original solid line and remove the bars entirely.
  Pixel-perfect stillness requires unmounting the bars, not merely setting their heights to zero.
- The demo uses simulated FFT: |sin(i·0.7+f·0.31)| × seed-hash jitter updated every 4 frames ×
  a low-frequency-tall/high-frequency-short envelope × an amplitude ramp; deterministic for each frame.
- **Use real FFT in production**: call visualizeAudio() from @remotion/media-utils
  and map its spectrum to bar height. The simulated FFT is only a timing stand-in for the grayscale demo.

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| Bar count/width | 28 bars; about 20px wide at gap 6px | Above 40, the spectrum becomes noise; below 16, it resembles a histogram |
| Peak amplitude | AMP=92; measured peak 75–85px | The specified 62 produced only ~55px and lacked impact; amplitude was increased 1.5× after review |
| Envelope | Taller on the left, shorter on the right (low/high frequency) | Uniform height looks like a fence, not a spectrum |
| Update cadence | Update seed every 4 frames | Every frame looks like electrical noise; 8f or more looks slowed down |
| Timeline | Split 8f out-cubic / animate 64f (two bars) / collapse 12f | Less than 1 bar reads as a brief glitch |
| Final hold | After collapse, hold ≥ 39f with zero pixel difference | Further movement breaks the borrow-and-return structure |

## Known pitfalls
- The demo uses grayscale or placeholder assets; treat these parameters as a starting point for production tuning.
  Revalidate with actual assets on the first production use.
- **Sound is essential**: the spectrum segment must follow audible music. Without a track, it reads as
  a UI fault. In production, align visualizeAudio() to the BGM; never deliver the simulated FFT.
- Use this once per film and borrow only one component. Animating both a title underline and a card divider
  turns the equalizer into wallpaper (P4).
- This belongs to the same audio-reactive family as text-to-sound synchronization. Choose one per sequence:
  pulsing text and a bouncing spectrum underline compete for attention.
- The stillness after reassembly completes the return. Allow ≥ 35f and do not cut away early.

## Reference implementation
reference-implementations/rhythm/spectrum-ui/
 (SpectrumMorphUi.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
