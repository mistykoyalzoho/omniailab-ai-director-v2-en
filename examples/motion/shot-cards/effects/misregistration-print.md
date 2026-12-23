---
name: omniailab-motion-riso-print-hits
description: Two styles of riso misregistration hits - riso-misregistration-hit single-shot impact frame (hit-and-stop, split dual-color plates, double-shake registration) and riso-beat-pump beat pump (step-by-step scale up + progressive offset escalation).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Riso Misregistration Hit

Applicable to: Impact emphasis for titles/cards, paper-and-ink aesthetic "glitch flash"; Style A for single-shot climaxes, Style B for rhythmic consecutive hits.
Duration: Style A 4s (single-shot); Style B 4.7s (four beats).
Energy: High

## Intent
RGB chromatic aberration glitch flashes (part of Impact Feedback C) are a fluorescent screen language that clashes with the paper-and-ink tone. These two styles offer a print-edition equivalent: elements split into two monochrome plates of light gray and dark ink (`multiply` ink feel rather than `screen` fluorescence), looking like an unaligned risograph that shakes a few times and "snaps" into registration—delivering the same impact, but completely shifting the medium imagination to ink on paper. Style A is a single-shot: plate splitting instantly upon the hit-and-stop, oscillating decay, and a hard-cut snap into registration, stamping a single hit. Style B is its rhythmic counterpart: the entire frame scales up by 8% per drumbeat + title plate splitting, with misregistration escalating beat by beat, hitting harder and harder—the visual bass drum of the beat-matching section. Sharing the same technical root (oscillating decay with dual-plate misregistration), choose between single-shot and consecutive hits.

## Style Selection
| Style | Approach | Applicable To |
|-------|----------|---------------|
| A misregistration-hit Single-Shot | Title crashes in and stops at 8f, splits into two plates with opposing offsets ~32px, decays and oscillates for 44f before hard-cutting to registration + scale pulse | 1-2 hit stamps per film; the exact moment a title/large text lands |
| B beat-pump Beat Pump | Every 24f per beat: entire frame instantly jumps with 1.08 exponential decay + title misregistration escalating step by step at 8/14/22/32px towards registration | Music beat-matching sections; "hitting harder and harder" build-up consecutive hits |

## Parameter Table
| Parameter | Typical Value | Tuning Feel |
|-----------|---------------|-------------|
| Dual Plates | Light gray plate (G.mid) + dark ink plate (G.ink), `mix-blend-mode: multiply`, opposing displacements | The halftone gray produced by multiply is the "misaligned ink" look; screen blending instantly turns into a fluorescent glitch |
| Style A Offset Envelope | `offset = A·cos(2πt/18)·exp(-t/60)`, A=(16,7)px for both plates in opposite directions; hard cut to zero at frame 72 | Critical point: Registration is a **hard-cut jump** rather than a gradual fade—snapping to zero when decaying to ~14px residual creates the "snap" effect; pure gradual fade fails to read as a registration beat |
| Style A Crash-in | 8f Easing.in(cubic) crashing in from off-screen to a dead stop, splitting plates on the exact hit frame | Plate splitting must happen on the exact frame of the stop—being 2 frames late makes them read as two separate events |
| Style A Registration Pulse | 4f scale 1.03→1 at the zero-out frame | The stamp of a beat; omitting this makes the registration feel weightless |
| Style B Pump | `scale = 1 + 0.08·exp(-t/3)` (t=0 reaches full value instantly with no ease-in), precisely returns to 1 outside the 14f window | The instant jump is the essence of the "push-stop" effect—adding ease-in turns it into a generic zoom breathing effect |
| Style B Misregistration Escalation | AMP escalating per beat at 4/7/11/16px (single plate, total separation of 8/14/22/32px for dual plates), `AMP·cos(2πt/6)·exp(-t/3)` 12f window | Progressive escalation is critical (same as the hit-counter precedent): four beats of identical size fail to convey "hitting harder and harder" |
| Style B Scope | Scale applies to the entire frame container, misregistration applies only to the title | Having the entire frame split reads as a technical glitch rather than a printing defect |
| Style B Beat Reference | Bottom beat tick marks, persistent deep impact flash | Readability of beats in a muted preview environment |
| Ending | ≥40f after Style A registration / ≥20f after Style B final beat returns to zero, true stillness | R1 |

## Known Pitfalls
- The demo was tuned and approved on grayscale/placeholder assets—parameters are tuning starting points, not finalized specs for production; initial real-world use requires validation with actual assets.
- **Perceptibility precedent for misregistration magnitude (current render batch)**: The vocabulary's original proposal of ±5px is almost imperceptible to the naked eye at normal speed on a 1920-wide screen—a single plate of 16px / total separation of 32px is required as a baseline for perceptibility; when in doubt about magnitude, present an extreme version to the user (perceptibility takes priority).
- Semantic overlap between both styles and Impact Feedback C (negative impact frame)—use this card for paper-and-ink-toned films, and Style C for game/anime-toned films; do not combine them in the same film (P4).
- Style B heavily relies on audio: the hit frame must lock onto the drumbeat (sound-design §4.5); sections without a soundtrack will read as screen twitching.
- Style A misregistration direction mixed horizontally and vertically (primarily x, minor y) looks more like an unaligned plate; pure horizontal movement reads as left-right swaying.
- Style B must be followed by a sufficient hold after the four beats (≥24f)—failing to provide breathing room after consecutive hits leaves the audience's ears waiting for a fifth beat.

## Reference Implementation
reference-implementations/effects/misregistration-print/
(RisoBeatPump.tsx / RisoMisregistrationHit.tsx)

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, distribution, or secondary distribution is strictly prohibited.
