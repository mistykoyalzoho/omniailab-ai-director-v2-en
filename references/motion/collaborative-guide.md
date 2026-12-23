---
name: omniailab-motion-guided_creation
description: Guided process for co-creation mode — confirming the product brief, requirement decisions, visual direction, shot mapping and final storyboard with the user stage by stage.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Collaborative Guide

Co-creation mode is for users who want to take part in the key business and creative decisions of a product short. It hands the product brief,
requirement decisions, visual direction, shot mapping and final storyboard to the user for confirmation, and hands video engineering details to the
Agent to execute. Autonomous free creation does not read this file and does not use the stage-by-stage confirmation points here.

## Contents

- Product brief and safe asset pre-check
- Requirement-to-execution decision table
- Visual direction and styleframes
- Feature-to-shot mapping
- Gallery shot name resolution
- Storyboard confirmation and production green light

## 1. Product brief

First inspect the project read-only: do not write video code, do not modify the business project, do not capture or export sensitive content. Check the tech stack,
entry points, launch commands, page routes, main components, interaction states, APIs, page copy, CSS visual tokens,
external dependencies and data risks, and judge which features can be clearly expressed through real page states.

Output a product brief table filled in by the Agent first. Each row must give a judgment or recommendation first,
then state the evidence; do not hand all fields to the user to fill in as-is.

```text
Current stage: Product understanding

| Item | Agent's judgment or recommendation | Evidence |
|---|---|---|
| Project positioning |  |  |
| Target users |  |  |
| Video purpose |  |  |
| Core selling points |  |  |
| Features that must be shown |  |  |
| Available pages/states |  |  |
| Opening-screen claim |  |  |
| Desired duration/aspect ratio/language |  |  |
| Music/voiceover |  |  |
| Data compliance policy |  |  |
| Visual cues |  |  |

Needs confirmation:
1. List only items that cannot be determined from the project or what the user has already described.
2. For items that can be recommended but still need the user's sign-off, first write "recommendation + evidence", then ask here.
```

Filling rules:

- Anything that can be determined from the README, source code, routes, page states, copy or computed styles: fill in
  the judgment and evidence directly, without asking;
- Anything not fully determinable but reasonably recommendable from the project: fill in a dynamic recommendation, its basis and the options
  needing the user's sign-off;
- Anything that cannot be judged at all: write explicitly "cannot be determined from current materials", and put it only in the questions below;
- Ask only 1–3 follow-up questions per round, the ones that most affect the video outcome; do not show a "confidence" field;
- Recommendations must come from the currently uploaded project or pages; no canned answers.

After the user confirms the brief, run a **temporary safe asset pre-check** under the data policy: capture only the few page screenshots or tokens
needed to make styleframes; do no full slicing, full export or final asset ingestion.
Public demo data may be kept only if the brief explicitly confirms it; customer, personal, internal, secret-key, real-time or other
sensitive data must first be replaced, anonymized or frozen. Do not re-ask for information already explicitly provided.

## 2. Requirement-to-execution decision table

Write the confirmed user requirements, project evidence and the Agent's execution choices into a single traceable table. It is not
a fixed "audience → style" rule table: every row must state the basis drawn from the current project and user materials,
and the Agent is allowed to propose recommendations that differ from common formulas.

```text
Current stage: From requirements to production decisions

| Confirmed requirement | Project/user evidence | Affected execution scope | Agent recommendation | Needs confirmation |
|---|---|---|---|---|
| Video purpose |  | Narrative structure, information load, CTA |  |  |
| Target audience and their context |  | Setting, language, pacing, feature priority |  |  |
| Core selling points and must-show features |  | Page states, shots, copy |  |  |
| Duration/aspect ratio/language |  | Shot count, subtitle density, composition |  |  |
| Music/voiceover |  | Rhythm, pauses, SFX headroom |  |  |
| Data compliance policy |  | Capture, mock, blurring, final check |  |  |
| Visual direction |  | Tokens, materials, transition tone |  |  |
```

The table records only items that actually affect the current video. Undetermined items stay under "Needs confirmation",
with only 1–3 asked per round in total; confirmed items must never be asked again. The subsequent visual direction, shot mapping,
storyboard, asset capture, sound design and final check must all trace back to this table, and it is saved in the design spec.

## 3. Visual direction

Extract typography, palette, corner radii, information density, lighting feel and motion
personality from the pages, source code or computed styles. Visual direction is confirmed in two rounds:

1. First offer at most 3 written directions generated from the current project. Each direction states: name, a one-line
   visual claim, 3–5 keywords, typography/color/materials, camera-motion personality, why it fits, and trade-offs.
   List Paper & Ink Morning Read as a candidate only when the product genuinely suits a paper, editorial or narrative texture; do not
   add it by default just because it exists in the repo.
2. The user picks 1–2 shortlisted directions, or explicitly authorizes the Agent to choose. For the shortlisted directions, build a pure
   HTML/CSS real styleframe comparison page: each direction shows 2–3 static 1920×1080 key frames
   (e.g. brand opening, core feature, brand close), using the current product's real
   page assets or extracted visual tokens; do not write Remotion code or render a full video.
3. Capture the styleframe comparison with Playwright/Puppeteer, showing the side-by-side directions' typography, palette,
   materials, composition, lighting feel and information density. Only after the user confirms the final direction may you move on to feature-to-shot mapping.

Styleframes confirm static visual language; they cannot by themselves prove easing, camera-move speed or rhythm; those still need
to be judged together with motion tokens and Gallery reference clips. If motion differences can't be judged from text and clips, then make
a short motion test. When the user has already provided strict brand guidelines or a clear reference film, has directly chosen Paper & Ink Morning Read, or
has explicitly authorized the Agent to choose and skip visual confirmation, you may skip the styleframe comparison after recording the reason.

## 4. Feature-to-shot mapping

First list the product features, then scan the frontmatter of each card in `examples/motion/shot-cards/` for purpose, energy, suggested
duration and limits. Recommend a first-choice and an alternate shot for each must-show feature:

| Feature | First-choice shot | Alternate shot | What the frame should express | Required page state |
|---|---|---|---|---|

The user may accept, replace, delete or authorize the Agent to choose. Once the mapping is set, you must read the selected cards in full,
and locate the exact demo source code via their "Reference implementation"; when no suitable shot exists you may write a new one, but state the scope of the new work
and its verification risk. Gallery styles marked "Reference only, requires custom implementation" are not recommended by default; only when the user explicitly
names one is custom implementation allowed, and the risk must be written into the design spec.

This mapping table is not a full storyboard; do not start production directly after the user confirms the mapping. It only determines "which
product feature uses which shot grammar"; afterward you must still go to Section 5 to lay out the shot order, durations,
page states, specific actions, assets, subtitles, transitions and sound.

## 5. Gallery shot name resolution

Gallery ([see this layer's notes for the Gallery entry]
is the interface of motion reference clips; shot definitions and implementation source code are already included in this repo. The user doesn't need to describe the animation,
only copy and provide the shot name.

After receiving a shot name, process it in this order:

1. Read `examples/motion/shot-cards/index.json`; validate `card-name` against its `cards[].name`,
   and `style-key` against that card's `styles[].key`; do not substitute fuzzy guessing for index validation;
2. Use the `source` in the index to locate and read `examples/motion/shot-cards/*.md` in full;
3. Following the explicit path in the card's "Reference implementation", resolve the specific style to the exact demo TSX; if the doc only gives
   the demo directory, read the directory's files and determine the matching file from export names, comments and style semantics;
4. Resolve `styles[].media.url` in the index to the reference clip (if the local `[see this layer's notes for the Gallery entry]media/`
   has no mp4, first run `[see this layer's notes for the Gallery entry]fetch-media.sh` to pull it from the release, or use the online
   Gallery link directly), and record in the design spec: card name, style-key, card document,
   exact demo TSX, reference clip;
5. If the card needs shared components, then read and copy the corresponding files from `examples/motion/components/`;
6. Keep the easing, timing ratios, mask timing and "known pitfalls/critical" parameters already tuned in the demo;
7. Replace only the target product's screenshots, layout coordinates, copy, brand tokens and necessary composition parameters.

Gallery may copy out two forms:

```text
Spotlight Lock Card
Shot Handoff · whip-pan
```

- Card name only: use the card's default variant; if the card's variants differ noticeably in expression, the Agent first recommends a specific variant based on
  the surrounding shots and the product's character, explains why, and asks the user to confirm if needed.
- `Card name · Style name`: prefer the specific variant the user named, read its implementation, and don't swap styles on your own.
- Name doesn't exist: report that it cannot be matched and give the closest real card names in the repo; don't invent from the name.
- Marked "Reference only, requires custom implementation" in the index: don't recommend proactively; when the user names it explicitly, state clearly that
  the style has no reusable complete implementation, build it from the recipe parameters and reference clip, and write the implementation risk into the design spec.
- Marked "Missing preview" in the index: the exact source code may be read and used for production, but do not claim it has been checked against a motion clip.

Never rewrite an approximate animation based only on what a card name means. The card file provides semantics; the demo source code is the
ground truth for parameters. After the user selects several shots, map them to product features and then go on to generate the full storyboard.

## 6. Storyboard confirmation

Combine the confirmed features and shots into a storyboard containing at least:

```text
| # | Time/frames | Feature information | Shot card | Main action | Asset source | Subtitles/SFX |
```

Check that each shot carries only one main motion effect, the brand wordmark holds for at least 1 second, batch motion ends with at least
0.5 seconds of stillness, and avoid repeated taglines or letting the same motion effect keep taking the lead. Once the user confirms the storyboard and the final design spec,
together they constitute the **production green light**: do not reopen business or creative questions already confirmed; only fill in open items
needed for implementation. Only then do the final full asset capture (full-page 2x screenshots, element slices, layout.json),
convert the approved storyboard into a frame-level timeline, and move on to Stage 4 final asset capture, Stage 5
shot-by-shot implementation, Stage 6 sound design and Stage 7 final check in `gong-zuo-liu.md`.

Save the user-confirmed product brief, requirement-to-execution decision table, visual direction/tokens, styleframes or the reason for skipping them,
feature-to-shot mapping, Gallery card names and specific variants, final storyboard and data compliance policy as a stable design spec
(or provide it in full at final-check handoff), as the review baseline for `final-checklist.md`. Do not let an independent
review Agent rely on scattered chat logs to guess what the user confirmed.

## Defaults and skip rules

When the user authorizes the Agent to decide everything, it must still derive dynamically from the product content: generate directions from visual tokens,
choose shots from core features and page states, recommend duration/aspect ratio/
language from the distribution channel, number of features and reading density, and recommend music from brand energy and rhythm. Only when neither the project nor the user's description gives any relevant clue,
use 30–38 seconds, 1920×1080 as the fallback. The data policy is decided by project risk: public demo data may be reused;
customer, personal or internal data is replaced with fictional/anonymized content. Before the first full-film render, a storyboard must still be submitted for the record, unless
the user explicitly asks not to see intermediate deliverables.

## Per-round reply format

```text
Current stage:
Confirmed:
Needs confirmation this round:
Deliverable after confirmation:
```

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Copying, distribution or redistribution without authorization is prohibited.
