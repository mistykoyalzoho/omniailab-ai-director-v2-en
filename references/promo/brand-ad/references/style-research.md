---
name: omniailab-promo-brand-ad-style-research
description: "Brand Ad & TVC Style Research" — Brand Ad & TVC (Official) direction guidelines: read when brand-ad needs supplementary references for style, product atmosphere, narrative world, or campaign differentiation.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Brand Ad & TVC Style Research

Read when `brand-ad` needs supplementary references for style, product atmosphere, narrative world, or campaign differentiation. The default skeleton is "gap assessment → targeted search → user picks images → analysis → downstream referencing". For complex TVCs, add further research rounds only when a clearly defined strategic question remains unresolved, and merge the results into the same Brand Direction Lock.

**Interaction budget:** The normal path for the first search round pauses three times: first to confirm whether to search, then to pick a direction from 3 recommended candidates, and finally to confirm the creative and storyboard before standard generation. If the user chooses not to search, skip search and image selection. If the user has explicitly asked to search, explicitly declined search, explicitly said to use only existing references, or authorized the agent to choose on their behalf, skip the corresponding redundant confirmation. Follow-up research must not re-ask anything already confirmed.

## 1. Quick Gate

- Once the route is chosen, proactively propose Research by default, and before searching use a single confirmation card to let the user decide. Never search silently, and never make the user go find images themselves. Skip this question only when the user has explicitly asked to search, explicitly declined search, or explicitly said to use only uploaded references.
- The confirmation card uses clear either/or wording: "Search for a round of style reference images first? After searching, I'll offer 3 recommended candidates for you to pick a main direction from, which makes the downstream style, camera movement, and brand differentiation more consistent — but it adds an image-selection step and makes the overall pipeline longer and slower. Skipping the search is faster, but the style will be derived only from the current brief or existing references, so consistency and brand distinctiveness may be weaker." The options are "Search reference images" and "Skip search, go straight to production".
- Execute only after the user chooses to search. If they choose not to search, record `research_mode: skipped_by_user` and continue with the creative without trying to persuade them again. If the user has already explicitly asked to search or explicitly declined, do not ask again.
- If the user has provided references but has not explicitly ruled out search, change the question to "Search one more round for supplementary style references?" If they choose to search, write queries only around the key dimensions the existing references don't cover; if they choose not to, use the existing references directly.
- If the user has no usable style references and no stated style, do not add abstract preference questions such as "premium / tech / cinematic". After the first search round, show only 3 clearly differentiated recommended directions. Recommended directions are soft inspiration, not a creative execution lock.
- The three recommended directions must not be just style adjectives: bind each direction to a reference path that fits the current route, read that ref's applicability limits and execution method, and then compile it into a user-facing option. Example directions and refs: sensory / physical metaphor → [sensory-visual-prompting.md](sensory-visual-prompting.md); brand hero emotional build → [brand-hero-emotional-structure.md](brand-hero-emotional-structure.md); future-system visuals → [future-system-montage.md](future-system-montage.md). Refs that don't fit the current route must not be forced in just to fill all three slots.
- When product category, target duration, and aspect ratio are enough to write queries, do not add questions about "premium vs. tech", final-cut format, voiceover, CTA, or any other item that doesn't block the search.
- Research only supplements style and category atmosphere. Product model, packaging, logo, copy, selling points, and specs are still taken only from user assets or official sources.
- When an explicitly new brand / original concept has no logo or packaging, search directly within "concept film" boundaries. Fold the concept wordmark, concept packaging, and the note that they cannot serve as official brand identifiers into the pre-generation confirmation rather than asking separately whether to proceed.

## 2. Targeted Search, Producing 3 Recommended Candidates

From the verified category, brand positioning, chosen route, platform/aspect ratio, and selling points, compile **3 English queries that differ from one another but all fit the brief**. Each direction must differ substantively in space, lighting, material, or shot grammar — not just in color. Each query uses:

```text
{specific product category} {direction-specific art direction} commercial editorial style frame {concrete light/material/composition mechanism}
```

Use a single batch image search while preserving the original search coverage: submit one specific English query per direction, keep at most three candidates per direction, and prefer sharp images with a short side of at least 1200 pixels.

- The search budget is the main agent's internal time budget; when it runs out, use the best current results and do not broaden queries just to hit a count.
- Never use `moodboard`, `aesthetic`, `cinematic`, `4k`, "premium feel", or "atmospheric" on their own as a query.
- Do not use media analysis during pre-screening. Discard duplicates, low-resolution images, collages/thumbnails, logo-only or title-card images, irrelevant categories, and images that only work because of a celebrity's or another brand's identity.
- By default each candidate should provide both a transferable style and a space/atmosphere that can host the product. Only the brand visual process or future-system montage routes may use pure visual-system images with no product space.
- Deduplicate across queries and filter, then keep 3 clearly differentiated candidates, numbered `brand_direction_01..03` in recommended order. If fewer than 3 reliable candidates come back in the same round, show all currently valid ones and do not pad with weakly related images. Only when the entire batch is empty may the queries be rewritten once.

## 3. One-Screen Display, Choose the Main Direction

1. Write the 3 candidates to the canvas as separate media nodes with stable IDs `brand_direction_01..03`; do not create a Research document.
2. Use one confirmation card offering exactly 3 user-facing options. Each option contains "direction name + corresponding reference + one line on the visible difference + why it fits", and is linked to the corresponding canvas ref. The reference for each option must already have been read, with its contribution and non-transferable content recorded. Ask the user to choose 1 main direction and reply "done"; a 2nd image may be added only if the user explicitly asks for a blend.
3. After the user replies, read the selection and write the real paths of all selected nodes into the reference set. If the selection is empty, only remind the user to pick at least one or to explicitly switch to not using Research; do not search again.
4. If the user has explicitly authorized the main agent to choose on their behalf, select the one or more images that best match the brand facts and route, record `selection_mode: delegated`, and skip this selection pause.

## 4. Analyze Only the Selected Images

Run one batch media analysis on all selected images only, extracting for each: image capture and lens texture, composition/camera position/negative space, lighting ratio/highlights/shadows, color structure, spatial layering, materials and product placement, and motion cues that can be translated into camera movement/transitions/rhythm. Also record, per image, what must not be transferred: faces, personal identities, product appearance, logos, packaging, text, and case-specific props. Do not analyze unselected candidates, do not guess HEX values without a source, and do not re-read images.

Converge into a single `Style Reference Capsule` recording: the real paths of the selected direction images, the corresponding reference paths, transferable contributions, non-transferable content, selection method, 6–8 observable style terms, one actionable style description, start–path–end and rhythm, and 1–2 transition mechanisms triggered by material or action.

Style terms must be observable, e.g. `precise hard rim light`, `low-saturation mineral palette`, `macro condensation texture`, `slow axial dolly with abrupt hero stop`; never write only `premium`, `cinematic`, `stylish`, or `high-end`.

## 5. Go Straight to Creative Confirmation and H3

1. Combine the brand/product facts with the `Style Reference Capsule` into a `Brand Direction Lock`: 2–3 brand traits, each with `evidence` and `status: verified | creative_interpretation`, plus a single `visual_thesis`, `camera_grammar`, `rhythm_curve`, `transition_profile`, and a `script_spine` of "opening hook → brand/product proof → visual reveal → brand close". Reference images must not be used to back-derive a new brand story, slogan, or selling point.
2. Do not add an extra confirmation for the Research results. Immediately put the selected images, `Brand Direction Lock`, timecoded storyboard, copy, and sound into this Skill's existing pre-generation confirmation; once the user confirms, generate directly.
3. Every shot must convey new brand or product information and advance it through subject action, material response, environmental feedback, or spatial relationships; do not just change shot size, repeat slow product rotations, or pad the runtime with generic camera moves.
4. When entering H3 generation, pass all `selected_direction_refs[*].path` in order as real references, map each one to its corresponding `@ImageN`, and spell out each one's style contribution and non-transferable content; also include the converged style terms, camera movement, and transitions. Unselected candidates, text-only style terms, or canvas thumbnails must not substitute for real paths.

## 6. Follow-Up Research for Complex TVCs

- Add research only when, after the first round, there is still a named gap that would change the script or visual system — e.g. the audience's cultural context, category visual codes, character world, competitive differentiation, or consistency across a campaign series.
- Each round answers only one question, keeps its sources and conclusions, and states which of the `Brand Direction Lock`, script, storyboard, or continuity bible it changes; more images are not a substitute for a decision.
- If a new conclusion conflicts with confirmed facts, pause and ask the user to choose; if there is no conflict, fold it into the existing pre-generation or milestone confirmation without stacking extra review steps.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
