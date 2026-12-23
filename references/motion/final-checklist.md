---
name: omniailab-motion-final_review
description: Independent final review checklist before delivery — consistency with the plan, feature completeness, shot fidelity, visual and audio technical quality, data safety.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Final Review Checklist

The independent review agent uses this checklist to verify "whether the final cut meets the production baseline of the current creative mode," and checks visual technical quality against
`aesthetic-principles.md`. The review agent must have a clean context and take no part in
production; do not give it the reasoning, justifications, revision history or expected conclusions from production.

## Review Inputs

- The latest final-cut MP4 and keyframes for every shot;
- Creative mode: direct template use, autonomous free creation, or co-creation;
- The product video brief and the features that must be shown;
- The requirements-to-execution decision table;
- The visual direction, brand tokens,
  styleframe (or reason for skipping it) and prohibited styles confirmed by the user in co-creation or recorded by the Agent in autonomous free creation; in template mode, provide the original template structure and the record of actual replacements;
- Feature-to-shot mapping;
- The Gallery card names and specific variants specified by the user or recorded by the Agent in the design spec;
- The corresponding card and `style-key` records in `examples/motion/shot-cards/index.json`;
- The exact demo TSX source located by the card document;
- The corresponding Gallery reference clip, or keyframes/contact sheet extracted from it;
- The final storyboard, subtitles, page states and SFX plan;
- The selected `examples/motion/shot-cards/*.md`;
- `aesthetic-principles.md`;
- The data compliance standard.

When an input is missing, mark it "cannot verify"; do not guess the production baseline yourself. When the index, card documents,
demo source and Gallery reference clip conflict, report the sources of the conflict explicitly; do not pick one as the truth yourself.

## Check Items

### P — Product Goals

- P1: Are the product positioning, target users and core selling points clear?
- P2: Does the final cut focus attention on the feature priorities confirmed or recorded for the current mode?
- P3: Are there any claims of features that do not exist in the project, were not confirmed, or are easily misleading?
- P4: Can the execution choices in the requirements-to-execution decision table be found implemented in the storyboard, copy, page states, audio and assets?
  A fixed "audience/use → style" stereotype mapping must not replace project-specific grounds.

### F — Feature Completeness

- F1: Does every "must-show feature" have at least one clearly recognizable shot?
- F2: Does every shot provide new information? Are there repeated features or repeated taglines?
- F3: Do the page states let the viewer understand the feature, rather than being decorative motion only?

### V — Visual Direction

- V1: Do the typography, palette, materials, corner radii, lighting feel and information density match the confirmed or recorded visual direction?
- V2: Do motion speed, overshoot, holds and energy curve match the confirmed or recorded motion personality?
- V3: Does it deviate from the production baseline, drifting into paper-and-ink morning reading, cyber neon or other unrelated styles?
- V4: Are prohibited colors, effects or brand traits used?

### S — Shot Cards and Gallery Variants

- S1: Do the shot cards in the feature mapping actually appear in the corresponding shots?
- S2: When the user names `Card Name · Style Name`, do the `style-key`, exact demo TSX and Gallery
  reference clip point to the same variant, and does the final cut use that variant?
- S3: Compared against the exact demo TSX and Gallery reference clip, are the recipe card/demo's motion
  grammar, key timings, easing relationships and mask timing preserved?
- S4: Are any of the card's flagged "known pitfalls / critical points" violated?
- S5: Do the adapted product screenshots, coordinates and brand tokens look natural?
- S6: Were styles marked "reference only, requires custom implementation" explicitly named by the user, with their
  implementation risk noted in the report? Do styles marked "preview missing" avoid claiming to match a motion sample?

Pixel-level parity with the Gallery sample is not required. What is checked is whether the motion grammar and key parameters are faithful, while
allowing screenshots, coordinates, copy, brand visuals and necessary composition to be adjusted for the target product.

### B — Storyboard Consistency

- B1: Do shot order, durations and feature information match the confirmed or recorded final storyboard?
- B2: Are the main actions, page states, asset sources, subtitles, transitions and SFX consistent?
- B3: Is the brand wordmark hold at least 1 second, and does each batch motion ending rest still for at least 0.5 seconds?
- B4: After the final storyboard was signed off, were key shots removed, replaced or added without grounds?

### D — Data and Asset Safety

- D1: Is the real-data, fictional-data or anonymization standard followed?
- D2: Is any client, personal, key, internal address or other sensitive information exposed?
- D3: When showing real product pages, are real screenshots used rather than low-quality hand-built replicas?
- D4: Are screenshot states, fonts, images and dynamic data fully loaded?
- D5: Do public demo data have verifiable public attributes? Have client, personal, internal, key, real-time
  or other sensitive data been fictionalized, anonymized or frozen?

### A — Audio and Rhythm

- A1: Does the BGM match the confirmed or recorded audio direction, and does its level leave room for SFX and optional voiceover?
- A2: Are SFX pinned to real action keyframes? Is there any obvious misalignment?
- A3: Is the cut-point error for strongly rhythmic music no more than 3 frames?
- A4: Do the ending energy peak and the riser→impact→sparkle phrase work (if the storyboard uses them; the sparkle beat comes from `sfx/light/`)?
- A5: Have all long samples (>5s, 21 in the library) been given an explicit `durationInFrames`? Does any sound effect keep ringing after the action ends?
- A6: Is every SFX actually audible in the **rendered output** (not the preview — the preview clamps volume to 1.0)? Assets recorded quietly (peak < -12dB, 7 in the library) may still be buried by BGM even at 1.0; have they been swapped, pre-normalized or given enough gain >1, with max_volume not clipping after render?
- A7: Are UI sound effects real-object textures rather than synthetic feedback tones (the S1 diagnostic question)? If synthetic sounds in `sfx/ui/` such as `ui-confirm-*` `ui-*-tone` `ui-notify-*` appear in the final cut, is there a narrative reason of "the system is speaking," written into the project notes (see the per-file texture table in sound-design 3.3)?
- A8: For pieces with BGM, were two final cuts delivered — with BGM and without BGM (SFX kept),
  both from the same timeline (the no-BGM version's picture and SFX match the BGM version frame for frame)?
- A9: For beat-synced/SFX-dense pieces, were the output audio track offset and source peak
  lag measured on the final cut and compensated (sound-design §4.6)? Does the compensation constant come with a measurement record (the four elements of the render pipeline,
  probe, method, date)? Are source analysis values and output offset accounted for separately (SOURCE_BEAT0
  not contaminated)? Does the post-render re-test error table show no systematic same-direction offset (music-beat-sync §5b)?

### Q — Visual Technical Quality

Execute `aesthetic-principles.md` in full. At minimum, check text sharpness, composition, rounded-corner masks, 3D texture
clarity, element placement, camera shake, transition seams, cheap-looking light effects, readable duration and deterministic rendering.

## Report Format

Number every conclusion, and attach frame numbers or screenshots to issues:

```text
P1 ✓ Product positioning and core selling points are clear.
F2 ✗ Frame 340: the confirmed knowledge-graph feature does not appear in the final cut.
V3 ✗ Frame 420: large areas of amber paper material deviate from the confirmed deep-blue tech direction.
S2 ✗ Frame 515: user selected whip-pan; implemented as flash-cut.
Q2 ✗ Frame 615: body text goes soft after the 3D push-in; see keyframe f615.png.
```

Finally, list must-fix items, suggested improvements and unverifiable items by severity. Do not replace item-by-item checks with an unsupported
"looks good overall," and do not mark everything as passing just to make the report look good.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
