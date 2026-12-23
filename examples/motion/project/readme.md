---
name: omniailab-motion-template
description: Finished Film Template: Paper-and-Ink Morning Reading Style Product Promo (36.2s) — A fully approved engineering project. Swap the target product's screenshot assets and copy, then replace shot by shot to reproduce the exact same visual texture.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
opensource_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Finished Film Template: Paper-and-Ink Morning Reading Style Product Promo

A fully approved promo video project serving as a template for "ultra-high fidelity replication": swap out the web/desktop product's screenshot assets, replace and adapt shot by shot according to this document, and you will achieve a finished film of identical texture.

- Specification: 1920×1080 @ 30fps, 1085 frames (36.2s), SFX-only (no BGM version)
- Style: Paper & Amber Ink (paper background `#f2eee6`, ink-colored text, serif large titles, amber accent color)
- Run it: `npm install && npx remotion studio src/index.ts` (preview)
  / `npx remotion render src/index.ts DemoPromo out/promo.mp4` (render)
- QC Still Frame: `npx remotion still src/index.ts DemoPromo out/qa/f150.png --frame=150`

## I. Film Structure (AIFL_SHOTS in src/demo/Main.tsx)

Energy Skeleton: Brand opening (low) → 3× feature segments alternating with title card breathing pauses (medium-high/low) → End assembly building up to the peak of the film. Two wordmark moments (opening, closing) settle and hold for a full 1s.

| # | Frame Range | Duration | Scene File | Content | Corresponding Shot Card |
|---|---|---|---|---|---|
| 1 | 0–220 | 7.3s | live/SceneOpen.tsx | Ink-line drawing + wordmark stamping opening → dashboard panorama → spotlight protagonist card (floating + light beam sweep + return to position) | Ink-line reticle opening / Spotlight locked card (For HD rasterization technique, see Aesthetic Guidelines Q2) |
| 2 | 220–275 | 1.8s | PaperTitleCard.tsx | Title Card ① "All your team's research, one place to go." | Paper title card |
| 3 | 275–465 | 6.3s | live/SceneFlyIn.tsx | Deck of cards close-up surround → card dealing fly-in to grid → scrolling → search typing → filtering → click push-in | Card dealing fly-in / Typing filter page traversal |
| 4 | 465–565 | 3.3s | live/SceneDetail.tsx | Detail page macro close-up, row elements embedded one by one | Content row embedding |
| 5 | 565–620 | 1.8s | PaperTitleCard.tsx | Title Card ② "Paper Radar..." (including DigitRoll numeric subtitle) | Paper title card |
| 6 | 620–725 | 3.5s | live/ScenePapers.tsx | Paper radar list stacking press-in + counter settling | List stacking press-bounce |
| 7 | 725–775 | 1.7s | PaperTitleCard.tsx | Title Card ③ "Every project, linked to your weekly report." | Paper title card |
| 8 | 775–885 | 3.7s | live/SceneWbr.tsx | Weekly report page "writing itself" typewriter reveal + historical weekly reports popping into sidebar one by one | Document self-writing |
| 9 | 885–940 | 1.8s | PaperTitleCard.tsx | Title Card ④ "The whole team, on the same page." | Paper title card |
| 10 | 940–1085 | 4.8s | live/SceneOutroLive.tsx | Out of focus → element group photo assembly → lead-type wordmark slam down (riser→impact→sparkle) → 1s hold | All-staff group photo release |

Overlay Layers (all declaratively managed in Main.tsx):
- **CAPTIONS**: 6 bottom full-width narration subtitles (absolute frame number table), overlaid on feature segments; title cards and outro segments have no captions.
- **FlashCut**: 4 warm white flash transitions, `from = cut point − 5`, straddling the seam with 5f on each side.
- **SFX Anchor Frame Table**: 30+ entries of `{from, src, volume}`, each annotated corresponding to screen action; long keyboard samples truncated by context using Sequence duration (24f/44f).

## II. Common Foundation Components

| File | Purpose | Key Points |
|---|---|---|
| live/PageCam.tsx | 2.5D page camera — the foundation of all "real page" shots | Full-page screenshot + keyframes `{frame,cx,cy,zoom,rotX/Y/Z,persp}` interpolated camera movement; children positioned in page CSS px (same coordinate system as layout.json); **3D mode uses CSS `zoom` for layout-level scaling** (transform scale downsamples first then scales up, causing blurry text — for the root solution, see Aesthetic Guidelines Q2); optional dof top gradient blur band |
| PaperTitleCard.tsx | Title card breathing pause | Serif large text enters word by word, accent words in amber; can attach DigitRoll numeric subtitle |
| FlashCut.tsx | Warm white flash transition | Covers only 10f on both sides of hard cuts, not used as decorative lighting effects |
| Caption.tsx | Bottom full-width narration | Monospace small text + letter spacing, with subtle pushes on entry and exit |
| DigitRoll.tsx | Odometer number rolling | Digit-by-digit rolling to a settle |
| live-layout.json | Page element coordinate table | Each element `{x,y,w,h}` (full-page CSS px coordinate system) + pageH per page; scene code imports it to determine flight target positions/mask locations |

## III. Asset Checklist (public/)

- `textures/live/*.png` — Full-page 2x screenshots (projects-full / detail-full / papers-full / wbr-full), element slices (card1–10, paper1–5, float-*, nav), empty board (projects-empty), high-definition close-up card (card4-hires, 4x individual crop)
- `audio/*.mp3` — 11 SFX used in this film (Mixkit, licensing see ../assets/ATTRIBUTION.md)

> Note: The screenshot assets in this template come from an internal research management tool (data is fictional demo data). Before distributing the finished film externally, be sure to completely replace them with the target product's own screenshots.

## IV. Product Swap Replication Guide (Shortest Path to Quality)

1. **Capture Assets** (for specific capture methods, see ../gong-zuo-liu.md Phase 4; the template route only borrows the capture methods and does not execute free creation phases 0–3):
   Copy `../scripts/capture-template.mjs` into the target product project, modify BASE_URL and selectors, and output the trinity set — full-page 2x screenshots, element transparent background slices, and layout.json.
   Align asset naming with this template (projects-full/detail-full/...), which can directly overwrite public/.
2. **Swap Layout Coordinates**: Replace `src/demo/live-layout.json` with the new layout.json.
   All flight target positions/mask positions/floating parts in the scene code read from it; once coordinates change, the animation follows.
3. **Shot-by-Shot Adaptation** (order follows the table in Section 1):
   - For each shot, **first read the full text of the corresponding shot card + scene source code** to understand parameter meanings before modifying;
   - Must-modify items: PageCam keys (cx/cy/zoom reset according to the new page composition), element slice filenames, card count/slot loops, copy;
   - Do not modify: Easing curves, duration ratios, hold frame budgets, SFX anchor frame structure — these are where the texture lies, modifying them equals re-doing the tuning.
4. **Copy**: PaperTitleCard's words array, CAPTIONS table, outro brand name/tagline.
5. **Quality Control**: After modifying each shot, use `npx remotion still` to output still frames for self-inspection (at least three frames per shot: entry mid-point / action peak / post-settle); after modifying the whole film, render and use ffmpeg to extract frames for review; finally, go through the checklist against ../aesthetic-principles.md.
6. **Duration Scaling**: When adding/removing shots, globally shift the `from` values of AIFL_SHOTS (it is the single source of truth), and the absolute frame number tables of CAPTIONS/SFX/FlashCut will shift accordingly — it is recommended to finalize the new timeline before touching the SFX table (every screen movement requires rearranging the entire anchor frame table).

## V. Texture Checklist (Hard Metrics for Replication)

- Text must be sharp under 3D/scaling: 2x full-page texture + PageCam layout-level zoom + 4x individual screenshot of the close-up element, all three are indispensable.
- Must breathe after settling: Wordmark hold ≥30f, batch animation ending ≥15f static.
- Only one animation technique plays the protagonist per film.
- Flying elements must land in real page slots (layout.json coordinates), not float.
- SFX uses cinematic terminology (whoosh/impact/riser/sparkle/transition), game UI timbres are forbidden; closing fixed formula: riser→impact→sparkle.
- If BGM is added to the replica film, final rendering must deliver two versions: BGM version + BGM-free version (SFX retained). The BGM `<Audio>` is wrapped by the `bgm` inputProp, rendering the BGM-free version from the same timeline: `--props=props-nobgm.json` (content `{"bgm":false}`; inline JSON on Windows will have quotes stripped by the shell, so use a file).
- Deterministic rendering: No Math.random/Date.now, all pseudo-randomness uses fixed seeds.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, propagation, or secondary distribution is strictly prohibited.
