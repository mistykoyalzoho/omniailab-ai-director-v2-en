---
name: omniailab-promo-h3-visual-design
description: Dynamic visual design (font packaging/tracking vision/hand-painted fusion) —— One direction of the promotional video line: a dynamic visual short film with three routes: dynamic fonts and space packaging, subject tracking frame and topological graphics, real-life shooting and two-dimensional hand-painted interaction.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

> **In this skill location in**: A dynamic visual short film with three routes: dynamic fonts and space packaging, subject tracking frame and topological graphics, real-life shooting and two-dimensional hand-painted interaction. Depend on**Promotional video line master schedule** `references/PROMO SKILL.md` Access after determining this direction.
> **Generate caliber**: After the prompt words are compiled, they are unified in **OmniAiLab canvas** Select **MiniMax H3** Generate videos; image and asset prompt words are still executed at the main line level (`references/LIRA SKILL.md`/`references/STYLE SKILL.md`/`references/ASSET-SYSTEM SKILL.md`/`references/PROMPT-DOCTRINE SKILL.md`) .
> **relationship with trunk**: This document is the direction details of the promotional video line,**Do not change P0→P6 Trunk and confirmed access control**;When it comes to assets, performance, mood, positioning and optics, call the main line corresponding layer as usual.
> **Pause point**: Material and text confirmation → Direction and style confirmation → prompt word confirmation → generate → Acceptance; each step must be confirmed by the creator before continuing.**Not allowed to finish in one run**.
> **trigger word**: H3Dynamic design/dynamic fonts/font packaging/subject tracking graphics/tracking vision/hand-painted real-shot fusion/video visual packaging

# Dynamic visual design (font packaging/tracking vision/hand-painted fusion)

will be Skill As a thin route entrance. The main file only judges visual techniques and does not carry any specific style formula; after determining the route, read the corresponding information as needed reference, from which reference Complete setup,Prompt, generation and delivery rules.

## 1. Route selection

| dominant intention | route | Must read reference |
| --- | --- | --- |
| To people, products,Logo, scenes, spoken broadcasts or original films by adding dynamic fonts, titles, cards, graphics, subtitles or Synthetic packaging | `typography-packaging` | [typography-packaging.md](references/typography-packaging.md) |
| make TD / Real-time vision tools / CV Debug visuals, tracking boxes, topology lines, numbers ID, partial negative or "AI The world seen" | `td-cv-tracking` | [td-cv-tracking.md](references/td-cv-tracking.md) |
| Produce videos that combine real life space with 2D hand-drawing, graffiti, crayon, and chalk animation | `handdrawn-live-action` | [handdrawn-live-action.md](references/handdrawn-live-action.md) |

appear clearly Real-time vision and tracking Or when hand-drawing the fusion intention, priority is given to entering the corresponding route; other dynamic fonts,Logo, oral broadcast and material packaging to enter `typography-packaging`. Don't guess the route based on weak signals such as "coolness", "special effects" and "visual sense". When there is no decisive information, only ask the user once which expression technique they want to use.

A task only reads one route by default. When the user explicitly requests to combine two techniques, first determine the main route, and then only read the other related route. reference;Do not pre-read the entire route or combine three sets of rules into the same Prompt.

## 2. top border

The following intentions do not enter this Skill:

| user intent | Where to go |
| --- | --- |
| music, lyrics,Rap, Fashion Complete performance or beat storyboarding MV | `cool-music-video` |
| Advertisements dominated by brands, product selling points or commercial narratives | `brand-ad` or `ad-tvc` |
| A two-dimensional game dominated by character awakening, combat, world view or card drawing activities PV | `anime-game-pv` |
| Aiming at reference video evidence analysis and shot-by-shot reproduction | `video-deconstruct` |
| KOC / UGC Live planting, evaluation, unboxing or delivery | `koc-video` |
| pure transcription,SRT/ASS, subtitle translation or subtitle burning without motion effects | universal subtitles/late stage ability |

The basis for judgment is the core results that users want to deliver, and do not seize other complete categories based on a single keyword. Skill.

## 3. joint execution constraints

1. Depend on Execution layer Execute directly without creating Phase execution plan, no dispatch Planner or actuator Redesign.
2. Read only those explicitly requested by the selected route references;route reference It is a specific inquiry,Prompt The source of truth about structure, means of generation, and conditions of completion.
3. Only use real attachments, canvas nodes, and user facts; do not make up material paths, brands, text, identities, or references.
4. Preserve the model, duration, frame, subject, copy, and sound requirements explicitly specified by the user; only ask for missing information that would block the chosen route.
5. route generation final Prompt After that, display the content, feed the generated content, and actually feed H3 The content must be consistent; no downstream summarization, translation or secondary rewriting is allowed.
6. Route-specific hard rules take precedence over this portal's general rules; routes may not be delivered without passing their own completion checks.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
