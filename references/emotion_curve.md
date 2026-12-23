---
name: omniailab-emotion-curve
description: P0A automatic full-film emotion curve visualization — an audience-tension curve with 8–14 nodes.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Automatic Full-Film Emotion Curve Visualization

## 1. Trigger and Role

Runs automatically exactly once, only after the first 9 text-analysis items of P0A are all complete, as item 10 of P0A; it is not generated during the P0 project-intake stage, nor shown before the first 9 items of P0A. Do not ask the user separately before generating. The chart lets the creator see the film's breathing, escalation, climax, reversals and aftershock at a glance; it is not an asset master plate and does not replace script approval.

Recompute automatically when the script's act structure, key turning points, peak or ending change; reuse it when only dialogue wording changes and the beats stay the same. If image generation fails, first show the text node table and the complete copyable prompt; do not block subsequent analysis.

## 2. Curve Calculation

Use a single composite curve to represent "audience tension / emotional impact", ranging 0.0–10.0. Nodes come from real dramatic changes and do not mechanically equal each scene: external threats, decisions, failures, reveals, physical danger, relationship reversals, false safety, release and aftershock can all become nodes.

- Normally use 8–14 nodes, at most 16; when there are too many, merge adjacent beats moving in the same direction.
- Number consecutively from 1 in story order; each node has a short name and an intensity to 1 decimal place.
- Also mark the act segments, the film's highest peak, major reversals and the closing aftershock. The opening and ending are not forced to zero.
- Keep at least 1 genuine breathing zone; do not invent a release without textual basis.
- BGM key points mark only the nodes that need music to drive, reverse, bridge, build or release emotion; do not list every node as a music cue.
- "Breathing zones" and "BGM key points" must reuse the numbers and short names of main-curve nodes; do not invent unnumbered events.

## 3. Automatic Image Generation

Call an available image generation tool to create a new infographic, without stills or character references. 16:9 landscape, a matte-black director's working chart: deep charcoal background, slight paper or film grain, low-contrast grey grid, and an intensity gradient curve running from deep slate blue to desaturated amber to dark red; clarity of information takes priority over decoration.

The chart always contains:

1. Top-left title: `"Project Name" Full-Film Emotion Curve`; subtitle: `Audience Tension / Emotional Impact · 0–10`.
2. Vertical axis: `Emotional Intensity`, ticks 0, 2, 4, 6, 8, 10, labeled `Calm`, `Unease`, `Suffocation`.
3. Horizontal axis: divided according to the script's actual act structure, with act names.
4. Main curve: each node shows `No. Short Name  Value`; the highest peak, key reversals and truth reveals may carry one small note of no more than 6 words.
5. Top-right legend: `Setup  Tighten  Escalate  Suffocate  Release  Aftershock`.
6. Three bottom lines: `Breathing zones: No. Node name`; `BGM key points: No. Node name`; `Film principle: one directorial judgment`.

All text uses the script's main language, laid out horizontally with ample safe margins, no overlap and no truncation. No characters, scene illustrations, photographs, brand marks or watermarks. If node labels are too long, shorten the names first rather than shrinking them to illegibility.

## 4. Delivery

After generation, display it inline directly as item 10 of P0A. The image itself has no separate approval gate; after display, you must ask the creator whether they approve the full P0A including this chart, and only after approval proceed to P1. If the beats change substantively, generate a new version rather than overwriting the one already shown.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
