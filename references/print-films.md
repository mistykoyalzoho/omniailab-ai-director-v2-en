---
name: omniailab-print-films
description: Film print stock style presets (R01–R02).
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Film Print Stock Styles

Read this file only when the user specifies Kodak 2383 or Fujifilm 3513, enters `Rxx`, asks for the print stock menu, or needs the look of a theatrical release print.

A print stock style describes contrast, black levels, highlights, color separation and density at the final presentation stage. It can be used on its own or layered on top of a camera negative stock.

## Presets

### R01 Kodak VISION Color Print Film 2383

- Visual character: rich, stable blacks; solid theatrical contrast; neutral highlights; clean color separation; full but controlled color density.
- On-screen effect: strengthens tonal structure and the projected-print feel, keeps skin tones natural, and gives highlights clear gradation.
- Best for: narrative features, urban night scenes, commercial cinematic looks, and scenes that need dense blacks and classic theatrical color.
- Prompt wording: `Kodak 2383 film print look, rich blacks, neutral highlights, clean color separation, solid yet controlled theatrical contrast`

### R02 Fujicolor Positive Film ETERNA-CP 3513DI

- Visual character: clean color separation, balanced neutral grays, controlled contrast, translucent color, the release-print feel of Fuji motion picture positive stock.
- On-screen effect: preserves shadow detail and color distinction, for clean, refined, big-screen final color.
- Best for: character dramas, East Asian cityscapes, natural environments, and scenes that need subtle color gradation with balanced contrast.
- Prompt wording: `Fujicolor ETERNA-CP 3513DI motion picture positive look, clean color separation, balanced neutral grays, controlled contrast, refined and translucent theatrical print color`

## Combining

- When only a print stock is selected, describe the final color and contrast directly; there is no need to add a camera negative name.
- When combined with `Cxx`, treat `Cxx` as the base image response and `Rxx` as the final print presentation.
- `S1` slightly adjusts black levels and color density, `S2` gives a natural theatrical print look, and `S3` intensifies print contrast and color separation.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
