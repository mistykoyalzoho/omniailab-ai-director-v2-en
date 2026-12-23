---
name: omniailab-motion-brand-ink-open
description: Ink line crosshair stroke drawing -> Wordmark letterpress stamping -> Typewriter subtitle -> Full 1-second hold before floating up and dissolving
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Ink Line Crosshair Opening

Applicable to: Brand openings; any title sequence requiring "establish the name first, then introduce the product"
Duration: Approx. 2.8s (83f)
Energy: Low (Starting position, leaving room for subsequent shots to climb)

## Intent
Deliver the brand memory point on the first beat: the audience clearly sees and remembers the name before any product footage appears. Quiet, paper-and-ink texture, with a complete moment of stillness.

## Motion Core
- SVG crosshair stroke drawing (pathLength dashoffset), vertical line first then horizontal, fades out upon completion
- Wordmark letterpress: scale compressed from large to 1 + blur→0, with a short glint slash passing through the word-bottom accent color (amber in the template)
- Kicker subtitle appears character by character via typewriter, with the accent color block cursor blinking periodically
- Lockup holds completely still for a full 1 second, then collectively floats up + scales down + fades out, handing off to the dashboard

## Parameter Table
| Parameter | Typical Value | Adjustment Feel |
|------|--------|----------|
| Crosshair Drawing | Vertical line 0→9f, horizontal line 8→18f, fade out 24→34f | Must fade out after drawing completes; residual crosshairs will compete with the wordmark for focus |
| Wordmark Letterpress | i-th character delay = 10 + i·3, 12f duration; scale 1.6→1 (origin center bottom) + blur 6px→0 | "Opacity + translation/scale + blur→0" is the standard formula for the film's entrance trio; lacking blur makes it look harsh |
| Kicker Typewriter | 0.7f/character (starts 28 ~ ends 43.4), cursor blinks every 2f cycle, stops blinking at 74f | 0.7f/character is only suitable for decorative subtext; main body interactive typing requires 3f/character (reference: typewriter filter page-turn, users complained it was too fast and required rework) |
| Brand Hold | Frames 46→76, exactly 1 second | Hard baseline: users explicitly requested twice to "extend the stay by 1 second after appearance" (R1); shorter than 1s will definitely result in rework |
| Exit | 7f upward float 40px + scale down 12% + fade out | Exit faster than entrance—the audience has already finished reading, dragging it out leaks energy |

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
