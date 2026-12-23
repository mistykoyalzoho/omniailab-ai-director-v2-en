---
name: omniailab-aesthetic-recipes
description: Aesthetic Recipe Library — seven finished-film-grade cinematic aesthetic recipes, A01–A07; proactively proposed at P1, re-triggered at P4 when a scene type is matched.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
operations_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Aesthetic Recipe Library (Finished-Film-Grade Cinematic Aesthetics)

Translates the "scene type" in a screenplay into a **finished-film-grade aesthetic recipe**, and **proactively proposes** it during the creative baseline stage — the creator should not have to figure out "what this scene should look like" on their own.

This library does not answer "how to write a prompt"; it answers "**what kind of film this scene should be shot as**." Every recipe ultimately expands into the `D/P/C/R/S` semantics of `STYLE SKILL.md`.

## 1. Division of Labor with the STYLE Visual Language Library (Not Interchangeable)

| | `STYLE SKILL.md` Visual Language Library | **This library: AESTHETICS Recipe Library** |
|---|---|---|
| Carries | Searchable visual-language **vocabulary**: `D01–D14` directorial language, `P01–P10` cinematography styles, `C01–C14` film stocks, `R01–R02` print stocks, `S1–S3` intensity | 7 **finished-film-grade recipes**: complete packages for a whole film / whole scene |
| Granularity | Four-dimensional abstract descriptions, freely decomposed and combined | Complete parameter sets: film format + film stock + lighting ratio + composition method + material combination + ready-made prompts |
| Trigger | **Called on demand** when you need to "pick a style entry" | **Proactively proposed** when the screenplay matches a specific scene type (mandatory once at P1, re-triggered at P4) |
| Output | One shot prompt | One whole-film / single-scene aesthetic, written into the "Film-Wide Style Lock" |
| Relationship | **Underlying vocabulary** | **Built on top of it**; recipes ultimately expand into D/P/C/R/S semantics |

The one-line distinction: **STYLE is the dictionary; AESTHETICS is the cookbook.** The dictionary handles "how to write this word"; the cookbook handles "how to put the whole dish together."

> **Relationship with director presets (`references/DIRECTOR-VISION SKILL.md`)**: both operate at the finished-film level, and **director presets take precedence** — first freeze the cinematography and audiovisual choices according to the "Director Style Statement," then take the **non-conflicting parts** of the recipe (usually color strategy and atmosphere); in case of conflict, the director statement wins.

## 2. Recipe Index

| ID | Name | Type | Aesthetic Core (one line) |
|---|---|---|---|
| `A01` | Kubrick's *2001: A Space Odyssey* — Industrial-Grade Ordered Deep Space | Director aesthetic | Large-format industrial film + one-point perspective turn the frame into **an objective viewpoint devoid of human emotion** |
| `A02` | Tsui Hark's Jianghu — Sandstorm Out of Control | Director aesthetic | Ultra-wide distortion + bleach-bypass overexposure + heavy grain, using **chaos and imperfection against perfection** |
| `A03` | Shaw Brothers Retro Studio Look | Director aesthetic | High-saturation Eastman 35mm + theatrical hard light + artificial set dressing create **"exquisite artifice"** |
| `A04` | King Hu's Ethereal, Austere Eastern Menace | Director aesthetic | Side backlight + foreground occlusion + negative space + wind motion **pin the figure between heaven and earth** |
| `A05` | Michael Bay–Style Hero Shot | Shot paradigm | Ground-level low angle + dolly orbit + telephoto compression create **"he stands still; the world revolves around him"** |
| `A06` | Nolan's *Dunkirk* — Restrained War Epic | Director aesthetic | IMAX 70mm + overcast diffused light + wide-angle deep focus **shrink people into coordinate points** |
| `A07` | Frutiger Aero — Millennial Tech Optimism | Era style | Electric blue-green + blown-out sunlight + liquid metal create **a sterile, oxygenated, cheerful future** |

Full breakdowns and core parameters for all seven recipes are in `aesthetic-recipes.md`; **ready-to-copy prompts** for each are in `examples/aesthetics/`.

**Mapping to the `D` library** (not a replacement — only marks the finished-film-grade parameters that must be added):

| Recipe | Mappable STYLE entry | Notes |
|---|---|---|
| `A01` | `D09` Axial Perspective and Psychological Order | Orthogonal. A01 adds Super Panavision 70 / 65mm Eastman color negative parameters |
| `A06` | `D04` Large-Format Location Epic | Orthogonal. A06 adds IMAX 70mm / desaturated teal-orange / overcast diffused light / spatial isolation |
| `A02` `A03` `A04` `A05` `A07` | None (`D12` is adjacent only on "wind-and-rain conflict," and is black-and-white — **not a substitute**) | Genuine gap; must go through this library |

## 3. Screenplay Signals → Aesthetic Recommendations (Proactive Guidance Engine)

**This is the core of the library.** After reading the screenplay (P0A has already provided genre / era / region / emotional temperature / spatial scale), match against the table below; **propose on any match — do not wait for the creator to ask**.

| Screenplay signals (any one match is enough to propose) | First choice | Second choice | Why |
|---|---|---|---|
| Space / spacecraft / colossal objects / corridors and cabin interiors / oppressive order / surreal interiors | `A01` Kubrick | `D09` | One-point perspective + large-format film = objective coldness and oppressive scale |
| Jianghu / wuxia / turbulent times / sandstorms / pursuit / fated final duel | `A02` Tsui Hark | `A04` King Hu | Ultra-wide distortion + bleach-bypass overexposure + heavy grain = wild energy spilling off the screen |
| Martial sects / master and disciple / retro wuxia / ritual / studio-bound feel / lush and ornate | `A03` Shaw Brothers | — | Eastman 35mm + theatrical hard light + artificial set dressing = "exquisite artifice" |
| Swordsmen standoff / Zen / negative space / bamboo forest · inn · cliff / ethereal austerity | `A04` King Hu | `A02` Tsui Hark | Side backlight + foreground occlusion + negative space + wind motion = Eastern spatial tension |
| Modern action / protagonist reveal / hero entrance / urban / big-set-piece entrance | `A05` Michael Bay | `D07` | Ground-level low angle + dolly orbit + telephoto compression + teal-orange = American heroism |
| War / retreat / historical weight / insignificance of the crowd / restrained despair | `A06` Nolan | `D04` | IMAX 70mm + overcast diffused light + wide-angle deep focus = shrinking people into coordinate points |
| Millennium / tech optimism / product commercials / clean and translucent / Y2K / beverage and food packaging | `A07` Frutiger Aero | — | Electric blue-green + blown-out sunlight + liquid metal = sterile and oxygenated |
| Urban ambiguity / neon / lonely characters | (Do not use this library) | `D01` Wong Kar-wai | The D library is sufficient — **do not force a recipe** |

## 4. Proactive Guidance Rules (Mandatory)

1. **Mandatory once at P1.** After reading the screenplay and determining the genre, make the proposal **before** the "Film-Wide Style Lock." Following P1's established rule of "1 primary reference + at most 1 supplementary reference": recommend **2–3 candidates**, let the creator choose 1 as the primary aesthetic and at most 1 as a supplement, and only then write the "Film-Wide Style Lock." Do not skip this, and do not lock first and propose afterward.
2. **Re-trigger at P4.** When a shot matches the table but the film's primary aesthetic does not cover it (typical cases: the film is contemporary urban but contains a close-quarters fight; the film is realist but contains a space flashback), **proactively propose "a local recipe swap for this shot"** and explain how it relates to the film-wide lock.
3. **One set at a time.** Consistent with the main workflow's rule of "show only the step currently awaiting confirmation each round": recommend at most 3 candidates, and once one is chosen, do not keep pitching the same thing.
4. **Never execute silently.** Every recipe choice must be written into the P1 "Film-Wide Style Lock" or the P4 storyboard notes — visible and traceable.
5. **Say so when nothing matches.** When the screenplay has no recipe-level aesthetic need, state explicitly: "This film has no recipe-level aesthetic need; use the standard `D/P/C/R` selection." **Do not force** a recipe.
6. **Proposals must cite screenplay facts.** The rationale must be grounded in specific elements of the screenplay (era, region, scene content); writing only "this style is really cool" is prohibited.

### Proposal Script Templates

P1:

```text
[Aesthetic Proposal] The screenplay is classified as <genre / era / region> and matches the following aesthetic recipes:
1. A0x <name> | Why it fits: <cite specific screenplay facts> | Suggested placement: <which scenes / shots> | Cost: <style intensity, and the cost of harmonizing with other scenes>
2. A0y <name> | ...
3. A0z <name> | ...
[Please choose] Pick 1 as the primary aesthetic, and at most 1 more as a supplementary reference; or simply say "no thanks" to use the standard D/P/C/R selection.
```

P4:

```text
[Local Aesthetic Proposal] Shot <N> matches A0x <name>; the film's current primary aesthetic is <existing lock>.
[Please decide] ① Apply locally to this shot (this shot only; the film-wide lock is unchanged); ② Switch the whole film to A0x; ③ Keep as is.
```

## 5. Output and Compliance Standards

- **Change visual form only.** A recipe decides only "how it is shot"; subjects, quantities, actions, environments, and events are always centered on the screenplay and P1. Do not alter the scene, add characters, or add events because of a recipe.
- **Parameters go into the shot description, not into the parameter slots of the prompt body.** Film format, film stock, focal length, lighting ratio, and palette are always expanded into natural language within the shot description; **aspect ratio, resolution, duration, and model name must not enter the prompt body**.
- **Film and print stocks are always described as "simulated."** Write "70mm large-format film simulation texture" or "Eastman color negative simulated color"; **do not describe it as shooting on physical film**; digital cameras and physical film must not be listed side by side.
- **Director names serve only as retrieval tags.** Matching a recipe does not mean you may write "a film by Director So-and-so"; external deliverables default to stable mode, with names expanded into concrete visual features; anchor mode ("inspired by the visual language of a certain director") is used only when the creator explicitly requests it.
- **Always phrase positively.** If a recipe's source text contains negative lists such as "exclude / forbid / no XX," they **must be rewritten as positive alternatives** — e.g., rewrite "exclude a digital video look" as "photochemical film texture, authentic organic grain." **Never carry negative blocks into a prompt** (consistent with LIRA's "strictly no negative stacking").
- **No tool or platform names.** Names of third-party generation tools mentioned in a recipe's source articles never appear in the deliverable; always refer to them as "image prompt / video prompt."
- **P1 wins in case of conflict.** A recipe is a proposal, not an override: the film-wide aspect ratio, frame rate, camera and lens family, environmental color strategy, and sound approach remain locked by P1; a recipe applies only within its own scope.

## 6. Call Points in This Pipeline

| Stage | Usage |
|---|---|
| P1 | **Proactively propose** 2–3 candidates (matching table in Section 3 of this file); once chosen, expand into concrete visual features and write into the "Film-Wide Style Lock" |
| P4 | For shots that match the table but are not covered by the primary aesthetic, **re-propose** a local recipe; the recipe also determines the stylistic direction of the first-frame image |
| P5 | No repeat recommendations; write the visual features of the recipe already settled at P4 into the video prompt |
| P2 / P3 | Carry over the recipe chosen at P1; do not select a separate aesthetic |

### Two Types of Ready-Made Prompts (`examples/aesthetics/`)

Every recipe file has two sections, **corresponding to two different stages; they must not be mixed, and the intermediate steps must not be skipped**:

| Ready-made prompt | Stage | Usage | Mandatory intermediate step |
|---|---|---|---|
| **Shot-level image prompt** (image generation) | **P4** | The **image prompt base** for that shot's first frame | Must be prefixed with the P1 "Film-Wide Style Lock" and polished via `LIRA SKILL.md` |
| **Video motion prompt** (video generation) | **P5** | Used only as **reference material for motion and camera movement** | Must be composed through `ACTING` → `EMOTION` → `CINEDANCE` |

> Image prompts use static keyframe language (composition / light and color / materials) and contain no action tense or camera movement; video prompts use action + camera-movement language and contain no static composition parameters. **The two must never be mixed** — mixing them contaminates both image and video output.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
