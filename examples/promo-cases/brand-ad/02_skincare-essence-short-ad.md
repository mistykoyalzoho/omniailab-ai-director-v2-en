---
name: omniailab-promo-case-brand-ad-02
description: brand-ad Production example two: high-end skin care essence TVC's original input, including the writing of "It's not...it's not..." requirement exclusion sentences and positive positioning sentences.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# High-end skin care essence short advertisement (TVC | within 15 seconds | landscape)

**Corresponding sub-skills**: `references/promo/brand-ad/SKILL.md`
**generate**: OmniAiLab canvas ·**MiniMax H3**
**Completed film**:In the source table`High-end skin care essence short advertisement. mp4`(Approximately 13.9 MB, not included in the repository)
**source record**: `recvwiWhSdup9f`

## 1. Original text of prompt field (original words input at that time)

```text
Make a short advertisement for high-end skin care essence within 15 seconds, ELYSIAN LAB RENEWAL SERUM dropper bottle as the protagonist, keep the bottle shape, Logo and liquid highly stable, use luxurious skin care and transparent water film material style to show the essence dripping to repair the dry surface, and finally finalize the product. This is not an ordinary beauty e-commerce advertisement, a laboratory product description film, or a simple glass bottle rotating display, but an international high-end skin care brand concept film that combines luxury skin care product photography, abstract material art, microscopic moisture structure, Cinema 4D fluid animation, After Effects advanced motion graphics and fashion cinematography.
```

> Form description: demand side input. This is**Among the four brand-ad samples, the one with the most complete information**——The positive side is required, the negative side is eliminated, and finally the correct positioning is given.

## 2. Why is this article written like this (including the correct usage of "excluded sentence")

1. **The first half is the same as the previous one**: Duration + Category → Protagonist +**Stable list (bottle type/Logo/liquid height)** → Style anchor → Finalization.
2. **The second half is "need elimination + correct positioning"**: First use three "**no**" (Not an e-commerce advertisement/not a laboratory instructional film/not a glass bottle rotating display)
   Bundle**Wrong film format**Eliminate it and give it in a long sentence**Correct positioning**(Luxury skin care photography + abstract material art + microscopic moisture structure
   + 3D fluid animation + advanced motion graphics + fashion cinematography).
3. **"Expressive Essence drips to repair dry surfaces"**——Same as the perfume one, put**Product efficacy**translated into**Visible physical events**(Drips → Dry surface is repaired).

> ⚠️ **This is the easiest place to learn mistakes**: Those three "not..." are**Written clarification of people's needs**, used to align the creative direction,**very effective**;
> but**Cannot be moved into the final generated prompt**——According to this skill`PROMPT-DOCTRINE` The iron rule is that the negative expression in the generated prompt will**bring back what it denies**
> (Writing "Don't use the sense of e-commerce advertising" instead puts the vocabulary of e-commerce advertising into it). Correct approach:**Translate "what it is not" into "what it is" item by item**,
> All constraints are written together in the last paragraph**forward lock**.

## 3. How to use

- **Applicable**: The product has clear efficacy or material selling points and needs to "translate the efficacy into a physical event" TVC.
- **How to change**: Keep the "excluded sentence → correct positioning"**persuasive structure**(Use for alignment with people), replace products and categories; when entering to generate prompts**Only keep the positive part**.
- **Next step**: `references/promo/brand-ad/SKILL.md` Compile →`PROMPT-DOCTRINE` Self-check.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
