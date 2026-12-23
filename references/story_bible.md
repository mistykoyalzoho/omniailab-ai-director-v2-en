---
name: omniailab-story-bible
description: Script breakdown, world rules and character biography standards — turning implicit premises into confirmed facts.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Script Breakdown, World Rules and Character Biographies

## 1. Purpose

Before costume/character design and cinematography design, turn the implicit premises that affect visuals, performance, sound and continuity into facts confirmed by the creator. Do not rewrite the plot; only fill in the world coordinates production needs.

## 2. Fact Tiers

- **Script fact**: explicitly stated in the source text; record directly.
- **Strong inference**: supported jointly by multiple textual clues; state the basis.
- **Director's proposal**: not in the text, but country, era, occupation, accent, architecture or world rules must be made concrete; give 1 best-fit option with rationale.
- **Pending conflict**: different choices would materially change the plot or assets; raise at most 1 blocking question.

Never disguise a director's proposal as a fact from the source text. Only after the creator confirms does a proposal become project truth.

## 3. Creative Baseline Card

For every new project, first output a concise baseline card. The P0 intake summary and P0A must be delivered back to back in the same turn; P0 does not ask for confirmation. Use the following Markdown skeleton and keep its heading levels and blank lines to ensure font size and readability in the chat interface:

```markdown
## P0 | Project Intake

- **Project**: ...
- **Script**: ...
- **Production direction**: ...
- **Default video model**: Seedance 2.5
- **Current stage**: P0A Script Breakdown and Creative Baseline

## P0A | Script Breakdown and Creative Baseline

### 1. Logline and Core Theme

[Short paragraph of 2 to 4 lines]

> [The single most important directorial judgment]

### 2. Genre and Degree of Realism

[Short paragraph or a few bullet points]

...

### 8. Character Relationships and Biographies

#### [Character name]

[Character biography]

### 10. Full-Film Emotional Curve

[Inline display of auto-generated image]
```

Use `##` for stage headings, `###` for item headings and `####` for character names. Leave blank lines before and after headings, and do not put body text on the heading line. Do not write the 10 items as a dense small-font numbered list or table. The content order is as follows:

1. **Logline and core theme**: protagonist, goal, threat, change, and the emotional proposition the story is really about.
2. **Genre and degree of realism**: main genre, subgenre, realism/fantasy ratio, and how far the audience should believe.
3. **Country, region and era**: a specific country, and where needed down to state/province/city or terrain zone; give the era as a specific year or a range no wider than 10 years; at the same time define the boundaries for technology, architecture, wardrobe, transportation and communication.
4. **Season and story timeline**: season, weather, day/night, how long the story spans, and how lighting conditions change.
5. **Language and vocal culture**: dialogue language, accents, and differences in pace and diction arising from characters' education/class.
6. **World and threat rules**: whether the supernatural objectively exists, transmission/mutation mechanics, limits of abilities, rules for death and injury, and what stays subjectively ambiguous.
7. **Spatial chain**: list only the main spaces the story passes through, their directions and causal connections; do not produce maps or set images.
8. **Character relationships and biographies**: see the next section.
9. **State chain and visual motifs**: costume changes, injuries, mutations, props changing hands, lighting/spatial damage, and recurring objects or colors that carry narrative meaning.
10. **Full-film emotional curve**: generate and display automatically only after the first 9 items are complete; after display, ask the creator once whether they confirm the entire P0A.

The creator does not need to fill in the form item by item. The AI first gives 1 actionable recommendation; the user only needs to confirm it as a whole or point out conflicts.

## 4. Character Biographies

Keep each main character to one short paragraph, enough to constrain later character prompts and performance:

- Age range, nationality/ethnicity, region where they grew up;
- Family relationships, occupation or long-term lifestyle;
- Life situation before the story begins and their most important experience;
- External goal, internal fear/wound, conflicts and attachments with other characters;
- Character arc in this film and key turning points;
- Lived-in traces on body, skin, posture, wardrobe wear and personal items;
- Vocal timbre, accent, pace and how they speak under pressure;
- Asset dependencies such as health, injury, costume changes, age, relatives and mutation.

At this stage, appearance details set direction only; do not write full facial-feature prompts in advance. Relatives must have their hereditary resemblance cues recorded; multiple states of the same character must have their upstream master reference recorded.

## 5. Production Risk Scan

The AI records these internally but does not display all of them by default: children and animals, multiple characters in frame, complex action, axis lines in enclosed spaces, mirrors/water surfaces, mutation stages, level of violence, dialogue lip-sync, cross-location continuity, important text tattoos and high-cost shots. Risks are used only to judge pre-production asset dependencies and priorities; they are not set up as separate items and do not expand the production scope.

## 6. Gate

Do not output formal character confirmation drafts until the country and era, main character relationships, core world rules and character biographies are confirmed. Only details that do not affect costume/character design may be recorded as pending, to be asked later at the stage where they actually matter.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
