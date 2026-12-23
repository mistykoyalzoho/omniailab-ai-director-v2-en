---
name: omniailab-prop-assets
description: P2 key prop master reference standards — selection, dependencies and continuity anchors.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Key Prop Master References

## 1. Stage Position and Selection

Key props come after all characters and required character states are confirmed, and before scene assets and storyboard design. First extract candidates from the script and output a single unbatched production list, then ask the creator to confirm the scope:

| No. | Prop | Story function | Identification/continuity anchors | Necessity | Reason for a dedicated image | Current decision |
|---|---|---|---|---|---|---|
| P01 | [Prop name] | [Key plot points it's involved in] | [Text/pattern/notch/orientation/contact points, etc.] | [Required/Recommended/Text suffices] | [One sentence on why it merits its own image] | Pending |

Props have no dependency batches and must not be artificially split into Batch 1, Batch 2. The creator may delete or merge candidates; write prompts or generate images only after the list is confirmed. Ordinary one-off small props not included in the list remain text descriptions.

Create master references only for props that: have a distinctive form; recur; take part in key actions such as gripping, attacking, handing over or destroying; carry story-identifying information such as text, patterns, notches or left/right asymmetry; or carry an identity reveal or continuity. Ordinary one-off small props are primarily handled by text description.

## 2. Presentation

A prop master reference is a single-item product archive photo, not a character model sheet. Do not generate front, side and back three-view turnarounds, and do not repeat multiple angles in the same frame.

- Always use a 3:4 vertical composition, recommended 3072×4096 or an equivalent 3:4 resolution; never use 16:9 horizontal composition, and do not let the prop's aspect ratio automatically change the frame format.
- Show the single prop fully in frame, using the most identifiable 3/4 view or a near-frontal view; for long props prefer a clean diagonal composition, while compact props sit centered or slightly off-center.
- Pure white or light gray seamless background, high-key soft neutral studio lighting, crisp edges, with only a slight natural contact shadow.
- The subject usually occupies 65% to 80% of the frame, without cropping functional parts, grip ends, blades, opening/closing mechanisms or key text.
- Lock real dimensions, proportions, structure, materials, wear, left/right asymmetry, grippable areas and the current story state. Highlights follow the material; no glossy plastic-like treatment.
- Maintain a real practical film-prop photography look, excluding CG, video game gear, unjustified sci-fi lighting effects, fantasy ornamentation and brand text.

When real uploaded images exist, inherit only their declared roles. Design references lock form and detail; layout references lock only composition, background and lighting, and must not transplant the reference object's shape, material, lighting effects or text onto the target prop. When there are no real reference images, remove all asset numbers and inheritance wording.

## 3. General Prompt Template

Generate using the following natural-language template; content in square brackets must be rewritten according to the script and confirmed style and must not be kept verbatim:

```text
Generate a professional film prop master reference showing only one object: [prop name]. The frame strictly uses a 3:4 vertical composition. Use the format of a single-item high-end product archive photo: pure white to light gray seamless studio background, high-key soft neutral light, crisp edges, with only a very slight natural contact shadow. [Long prop: the subject forms a clean diagonal from lower left to upper right, fitted to the vertical frame; compact prop: subject centered slightly off-center, leaving breathing room]. Show the prop's entire structure in full, do not crop [key functional parts], and do not show multiple angles at once.

[State real dimensions and proportions]. [Describe item by item the main structure, joinery, materials, base color, surface finish, wear, left/right asymmetry, orientation of text or patterns, grippable areas and story-locked state]. All structures conform to real manufacturing processes and physical load, materials appear genuinely matte or with controlled reflection, with no plastic-like highlights.

Single prop, no people, no hands, no scene clutter, no extra accessories, no captions, no labels, no watermark. Real practical film-prop photography look, not CG, not a video game weapon, not a fantasy design. 3:4 vertical composition, 4K high definition, horizontal composition strictly forbidden.
```

If a layout reference was actually uploaded, add at the beginning:

```text
Reference the single-item product archive presentation of my uploaded {{Image 1}}, inheriting only its background, subject proportion, composition and studio lighting; the target prop's shape, material, color and details strictly follow this prompt, without inheriting the reference object's design, lighting effects, text or logos.
```

## 4. Review and Delivery

Check each item: the canvas must be a 3:4 vertical composition; single item fully in frame; not a three-view; credible dimensions and proportions; manufacturable structure; clear grip and action contact points; materials and wear fit the era; text, patterns, notches and left/right orientation are correct; no people, no extra objects, no contamination from reference object design. If the output is 16:9 or another horizontal composition, rule it a layout failure outright and regenerate. On failure, rewrite only the failed fields without appending a history of revision notes.

After each batch is displayed, ask:

```text
[Please confirm] Are the key prop master references above confirmed? If changes are needed, point them out directly.
[Next step after confirmation] If any props remain, continue with the next batch; if all are done, proceed to P3 Scene Assets and Environment Color Swatches.
```

Once all key props are explicitly confirmed, proceed to P3 Scene Assets and Environment Color Swatches.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
