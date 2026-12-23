---
name: omniailab-motion-studio
description: Motion Studio (code-rendering channel) — turns real product interfaces into cinematic short films: real page screenshots + 2.5D camera moves + beat-synced rhythm + cinema-grade sound design, rendered frame by frame in code. Suited to product promos / launch videos / feature demos / website hero films; not suited to live-action narrative, pure concept pieces or very long films. First judge whether it fits, then recommend a use case and a mode.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Motion Studio (Code-Rendering Channel)

This layer is the single entry point for the **code-rendering** output channel: it turns product interfaces into cinematic short films using **real page screenshots + 2.5D camera moves + beat-synced rhythm + cinema-grade sound design**, rendered frame by frame. It ships with **157 motion shot recipe cards** (each with intent, motion core, parameter table, known pitfalls and reference implementation), seven rule documents, runnable project templates and 154 sound-effect assets.

> **The two parts are kept apart**: the **rule documents** live in this directory's `references/motion/` (seven of them); the **copyable assets** live in `examples/motion/` (shot cards, sequence templates, project templates, reference implementations, components, assets, scripts, CapCut projects) — all of them are bound to Remotion and do not apply if you switch render engines, so they belong to the **finished-asset layer** and are not mixed with the specs.

**It and the "promo line" are two parallel channels, not the same thing**:

| | This layer (code rendering) | `PROMO SKILL.md` (generation channel) |
|---|---|---|
| Where the picture comes from | **The product's real interface** (screenshots / screen recordings / real UI states) | A generative model produces images from prompts |
| Strengths | Pixel-accurate reproduction of product visuals, precise feature demos, frame-controllable camera moves and beat sync | Concept imagery, photoreal characters, natural scenes, imagination-driven |
| Typical film types | Product promos, launch videos, feature demos, website hero films | Brand concept films, TVCs, image films, packaging films |
| Where it is irreplaceable | The audience needs to "see clearly how this product is actually used" | The audience needs to "feel a mood and tone" |

**The two channels can hand off**: concept shots go through the generation channel, product-interface shots through this layer, and they are composited on one timeline at the end.

## 1. Trigger check: first decide whether this channel is right

**Not every film suits code rendering.** Choosing the wrong direction wastes the whole film — so **before choosing a mode, capturing assets or writing code, it must pass this gate first**.

### Strong signals (two or more hits basically confirm this layer)

- There is a **real web / desktop / mobile product interface** to show, not just a concept;
- **Precise reproduction** of product visuals is required: fonts, colors, corner radii, spacing, real copy and real data states must match;
- A **feature demo** is needed: showing interaction flows, state changes and multi-page sequences, not just "a feel";
- **Frame-controllable** camera moves and rhythm (beat hits, holds, speed ramps) are needed, and the randomness of generative models is unacceptable;
- Final runtime is **15–90 seconds**, for the official website / app store / launch event / social feed / direct sales sends.

### Counter-signals (any single hit means **say no clearly**, and offer an alternative route)

| Need | How it's phrased | Alternative route |
|---|---|---|
| On-camera talent, live-action narrative, everyday scenes | "I want people, a story, real settings" | Main pipeline `P0→P6`; add `PROMO SKILL.md` when generated imagery is needed |
| Only a one-line idea, no product interface to show | "Make me a concept film, the product isn't built yet" | `PROMO SKILL.md` generation channel (concept imagery is its strength) |
| Mainly photoreal people, natural landscapes, imaginative imagery | "I want epic natural scenery" | Generation channel; this layer only handles the interface shots within it |
| Very long films (>3 minutes), long-form series | "Make a 10-minute episode" | Main pipeline + editing; frame-by-frame code-rendering cost grows linearly with length |
| Narrative feature / documentary / MV as the main body | — | `references/FEATURE-PRODUCTION SKILL.md` / `DOCUMENTARY SKILL.md` / `MUSIC-SCENE SKILL.md` |

**Assessment script** (say it like this, don't be vague):

```text
Let me first check whether this route is right before talking about how to do it.

I've looked at your film: there's a real web interface to show, the product visuals need
to be reproduced precisely, and it runs under 60 seconds — exactly what the "code rendering"
channel does best: real product screenshots + 2.5D camera moves + beat sync, rendered
frame by frame, with 100% control over the picture.

Conversely, if this were a narrative film with real people telling a story, this channel
wouldn't fit — for that we'd run the full main pipeline.

Shall we go the code-rendering route?
```

**Do not** default to a template before you've looked at the assets clearly, and do not recommend a template just because it's ready-made.

### When it's time to say no, say all of it

When a counter-signal applies, **don't just say "this channel isn't suitable"** — send the creator back to the right route and spell out the cost:

```text
I'd recommend not going this route — it will get stuck on <specific reason>.
Based on what you need, it should go through <generation channel / full main pipeline / documentary line>: <one-line reason>.
If only a few segments need to show the real interface, the two can also hand off —
live-action scenes go through generation, interface and data go through code rendering, composited on one timeline at the end.
```

**The full two-channel criteria, reminder timing, complete scenario table, hybrid division of labor and scripts are in `references/CHANNEL-SELECT SKILL.md`**; Section 1 of this layer only answers "is this route viable"; **the final channel choice and lock are ruled on centrally by that layer**.

## 2. Ask about the use case first: the use case determines the form

The same product looks completely different as a website hero film versus a social feed post. **Do not enter storyboarding before the use case is clear.**

| Use case | Key points of form | Common shot cards |
|---|---|---|
| Website / landing page hero | No narration, watchable muted on autoplay, product on screen within 3 seconds | Ink-line crosshair open / spotlight lock-on card / card-deal fly-in |
| App store preview | Core operation must be shown in the first 5 seconds, vertical first | Typing filter through pages / detail card self-building field by field |
| Launch event / conference | Readable on a big screen, pace can be slow, room for negative space and breathing | Crane rise reveal / full-team group-photo launch |
| Social feed | Hook in the first 1.5 seconds, strong beat hits, full-width captions | Hard-cut beats / three-line neon marquee / planted easter egg |
| Direct sales / partner recruitment | Features explained thoroughly, captions and voiceover allowed, runtime relaxed to 90 seconds | Live charts / ring diagram callouts / self-writing document |

**When the use case is unclear, ask only three questions to converge**:

1. **Who is it for** (customers / investors / users / recruiting);
2. **Where** it plays (website / app store / big screen / WeChat Moments);
3. What you want viewers to **do** afterward (sign up / buy / remember the brand / understand a complex feature).

Once those three are answered, the form is basically settled.

## 3. Four modes of use

After the check passes and the use case is clear, choose the production mode. **The four are never merged**; when the user has clearly chosen one, execute it directly without asking again:

1. **Template reproduction** — for a result closely resembling the template film: read `examples/motion/project/readme.md` and, following the existing shot structure, replace the screenshots, copy and brand information with those of the target product. When the user names "that paper-and-ink morning-reading style template", treat it as already chosen.
2. **Autonomous creation** — for a new style with authority delegated to decide: read `motion/gong-zuo-liu.md` and proceed continuously from product understanding to final check, without waiting for confirmation at each stage.
3. **Co-creation** — when the user wants to take part in key decisions: read `motion/collaborative-guide.md` and confirm in turn the product brief, requirement decisions, visual direction, shot mapping and final storyboard, entering the pipeline only after sign-off.
4. **Single shot / single effect** — when only one effect is needed: pick a card from `examples/motion/shot-cards/` (browse by category directory or search `examples/motion/shot-cards/index.json`), read the full card, and locate the corresponding source via its "reference implementation".

**When the user says "you decide everything" or "skip confirmation"**, switch to autonomous creation and record that choice; do not claim to proceed autonomously while still asking for confirmation at every stage.

## 4. Core principles

1. **Replicating a real page requires real screenshots**; hand-built UI is only for non-replication scenarios, and if it "doesn't reach publication-grade quality" or "the audience can't tell what it's expressing", it fails and must go back to the screenshot route. Page data is graded by risk: public data may be used only after the product brief is confirmed; customer / personal / internal / secret-key / real-time data **always uses fictional or anonymized content, frozen before capture**.
2. **The visual language must grow out of the product itself**; never invent a separate "promo skin". Before making a styleframe, extract a design spec from the design system, source code or computed styles (fonts and weights, type scale, line height and letter spacing, grid spacing and corner radii, background / surface / body / accent / state colors); every title, caption, number, layout, transition, particle and light effect color in the film reuses or modestly extends these tokens.
3. **Cinematic feel comes from the interplay of camera movement, light, rhythm and sound**, not from flashy animation. What has been repeatedly validated: a single protagonist's complete action arc, acceleration driven by physical metaphors, orbiting close-ups from a canted side angle, and the `riser→impact→sparkle` sound phrase. Batch elements enter through motion itself, not by each one glowing — mass decorative bloom is cheap; a single high-quality light effect is fine.
4. **Each shot tells only one motion idea; once key information lands it must breathe.** A technique is the star only once per film; duplicate shots and duplicate taglines are always cut. The pacing preference is one-directional: feedback always points to "slow down / linger" and has never once said "too slow" — hold the brand wordmark ≥1s after it lands, leave 0.5s of stillness after batch motion ends, and give the opening subject action a full 3s.
5. **For films with a strong-rhythm BGM, every transition and motion must hit the beat.** Before starting, do a rhythm analysis (BPM and phase grid fitting + drum hit detection); storyboard only after the grid passes acceptance by transient coverage. Write the timeline in beats, pin accents to real transients rather than grid-interpolated points, and re-measure cut-point error after rendering. Beat sync governs timing, not magnitude — beat impacts applied to the whole frame / camera layer are limited to ≤3 per film.
6. **When using a shot card, read the exact reference implementation.** The card gives semantics and a parameter table; the tuned parameter truth lives in the implementation code (easing, timing ratios, mask-removal timing, workarounds for known pitfalls). Adaptive changes are allowed, but parameters marked "known pitfall / critical" on the card **must not be downgraded** — the quality bar only goes up. Writing it fresh from your own understanding = throwing away all the accumulated tuning.
7. **Do not enter shot-by-shot implementation before the direction is set.** Product brief → requirement-to-execution decision table → written direction → styleframe → shot mapping → storyboard; this order never changes. In co-creation each step goes to the user for confirmation; in autonomous creation the Agent decides and proceeds continuously.
8. **Acceptance runs throughout + independent review before delivery.** Every shot gets a still-frame self-check; after each round of changes, render the whole film and spot-check frames; before delivery, dispatch a clean-context subagent to do an independent final check against `motion/final-checklist.md`, reporting item by item with frame-number evidence. **Makers have confirmation bias about their own output; the first check must never be handed to the user.**
9. **Deterministic rendering**: `Date.now()` / `Math.random()` are banned; all pseudo-randomness uses fixed seeds, reproducible frame by frame.

## 5. Relationship to the main pipeline (boundaries)

**This layer changes only the "output channel", not the main pipeline's methodology.** Specifically:

- **Still applies**: pairing and naming of assets, how performance and emotion are written, the 16-block fixed order and the eleven iron rules (when writing prompts), the observable-result standard for optics and lighting, and the QC discipline before delivery.
- **Added by this layer**: real page screenshot capture, coded camera-move and motion implementation, frame-by-frame timeline and beat sync, frame-pinned sound effects, engineered rendering and independent final check.
- **The main pipeline wins in conflicts**: this layer's defaults (such as fixed camera setups on certain shot cards, or delivering a no-BGM version) hold only within their own described scope; film-wide standards always follow P1 / P4 / P5 / P6.
- **Parameters go only into data files and project config, never into the prompt body** — consistent with this repo's standing convention.

## 6. Stage mapping

| Main pipeline stage | Where this layer lands |
|---|---|
| Form assessment | Use Section 1's strong / counter-signals to decide whether to take this layer, and spell out the alternative route; **the formal confirmation and lock of the channel happens after asset verification and before P4** (see `references/CHANNEL-SELECT SKILL.md`) |
| P0 Project intake | Product brief (read-only check): positioning, audience, available pages and states, data risk grading |
| P1 Creative baseline | Extract visual tokens from the product design system; produce styleframe and design spec |
| P2–P3 Assets | Real page screenshot capture (full-page 2x textures + element-level cutouts + coordinate table) |
| P4 Storyboard | Feature-to-shot mapping → full storyboard (shot order, durations, page states, captions, transitions, SFX) |
| P5 Shot by shot | Implement per shot card + reference implementation, with still-frame self-check per shot |
| P6 Sound and delivery | Frame-pinned SFX, beat-sync re-measurement, full render, CapCut project export, independent final check |

## 7. Directory navigation

**Rule documents are in `references/motion/`; copyable assets are in `examples/motion/`.**

| What you want to do | What to read |
|---|---|
| Decide fit and how to guide | Sections 1 and 2 of this file |
| Full autonomous creation workflow | `motion/gong-zuo-liu.md` |
| Co-creation (stage-by-stage confirmation) | `motion/collaborative-guide.md` |
| Choose shot cards | `examples/motion/shot-cards/index.json` + the corresponding category directory |
| Implement a particular shot | The full card + the source in `examples/motion/reference-implementations/<category>/<card-name>/` |
| Sound and sound effects | `motion/sound-design.md` + `examples/motion/assets/sfx/<category>/` |
| Beat-synced films | `motion/music-beat-sync.md` (analyze first, then storyboard) |
| Aesthetic self-check | `motion/aesthetic-principles.md` |
| Template reproduction | `examples/motion/project/readme.md` |
| Final check before delivery | `motion/final-checklist.md` |
| Export a CapCut project | `motion/capcut-export.md` + `examples/motion/capcut-project/` |
| Project components | `examples/motion/components/` |
| Capture scripts | `examples/motion/scripts/` |

## 8. Render engine license notice

Frame-by-frame rendering depends on **Remotion** (open source). Its license: **free for individuals and small teams; companies may need to pay**. Confirm the license terms yourself before commercial delivery:
https://github.com/remotion-dev/remotion/blob/main/LICENSE.md

Asset licenses are registered file by file in `examples/motion/assets/license-notes.md`; when adding new assets, register source and license on the spot — they cannot be traced afterward.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution or redistribution is prohibited.
