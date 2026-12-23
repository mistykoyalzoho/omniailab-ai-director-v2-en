---
name: omniailab-director-presets-index
description: Director Preset Library Index - 20 director selection sheets, genre recommendations, mix-and-match quick reference, tier mappings, and expansion guide.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Director Preset Library (20 Directors · Selection · Recommendation · Blending)

**How to Use (Three Steps)**:

```text
① Determine Director: User names one -> Load corresponding file directly; Unclear -> Provide 2-3 candidates from "Recommendations by Genre" below
② Read One: Open only one file: examples/director-presets/<NN>_<EnglishName>.md. Do not read multiple files at once
③ Output Statement: Produce the "Director Style Statement" according to Section 4 of references/DIRECTOR-VISION SKILL.md, and write it into "Full-Film Style Lock"
```

> **Expand only one primary director at a time.** Multiple directors follow the "primary + borrowed dimension" approach; rules can be found in Section 5 of `references/DIRECTOR-VISION SKILL.md`.
> Rewrite all Chinese; remove hardware manufacturers and model numbers; **parameters are for selection only, and everything written into the prompt must be observable results**.

## I. Master Table of 20 Directors

| # | Director | One-Liner (Their Mechanism) | Trigger Words | Best Suited For | Most Easily Confused Adjacent Director |
|---|---|---|---|---|---|
| [01](01_spielberg.md) | **Spielberg** | Shoot the person who sees first, then shoot what is seen; spectacle always comes behind a face | Adventure, family, emotional, macro-events through micro-lives | High-commercial emotion, disaster, childhood perspective, public service ads | Nolan (He escalates obstacles within a single space; Nolan uses cross-timeline parallel pressure) |
| [02](02_hitchcock.md) | **Hitchcock** | Give the secret to the audience first, then let the character walk into it slowly; waiting itself is a sequence | Suspense, tension, tracking, mistaken identity | Suspense thrillers, threats in everyday spaces, locking characters in a single scene | Fincher (He uses voyeuristic perspective and complicity; Fincher uses systemic perspective and objective observation) |
| [03](03_kubrick.md) | **Kubrick** | Make architecture more powerful than humans: wide angles, single-point perspective, constant-speed push-ins, humans pressed into geometry | Stark, symmetrical, institutional, rational breakdown | Psychological horror, sci-fi parables, power mechanisms, ritualistic scenes | Fincher (He uses wide angles to press humans into architecture; Fincher uses telephoto lenses to slice humans into samples) |
| [04](04_kurosawa.md) | **Kurosawa** | Use telephoto lenses to compress formations into horizontal bands, letting wind and rain act upon bodies; waiting is longer than eruption | Epic, samurai, ensemble, harsh weather | War and conflict, ensemble staging, heroic sacrifice | Spielberg (His spatial clarity is **class information**, not fear on behalf of the protagonist) |
| [05](05_scorsese.md) | **Scorsese** | Let the camera be dragged by desire, use music to make ascents look graceful, then use silence to let the cost land | Crime, voiceover, urban, fall | Crime films, urban characters, subculture ecology, moral descent | Wong Kar-wai (He uses stabilized long-take **push-ins**; Wong Kar-wai uses handheld **hesitation in place**) |
| [06](06_fellini.md) | **Fellini** | All strangeness grows out of real people; the camera drifts through the crowd without stopping | Dream, parade, absurd, autobiographical | Dream sequences, ensemble rituals, urban roaming | Lynch (He is boisterous and extroverted; Lynch is low-frequency oppressive threat) |
| [07](07_bergman.md) | **Bergman** | Place the camera directly in front of the line of sight, use telephoto to make the entire face sharp, and hold the cut | Interior, confrontation, faith, marriage | Interior dramas, two-person conflict, low-budget high-intensity | Tarkovsky (He presses crisis into a face; Tarkovsky moves the face out of frame) |
| [08](08_tarkovsky.md) | **Tarkovsky** | The camera stands still, letting water, fire, and time perform on behalf of the characters in the frame | Long take, poetic, faith, ruins | Poetic cinema, spiritual crisis, memory narrative | Bi Gan (He exerts **vertical** pressure with almost no displacement; Bi Gan uses **horizontal** drift where displacement is the narrative) |
| [09](09_wong-kar-wai.md) | **Wong Kar-wai** | The camera gets too close, blocks too much, and arrives a step too late—precisely the shape of this relationship | Ambiguous, missed connection, neon, nostalgia | Urban romance, unformed relationships, confined spaces | Refn (He uses off-center handheld + foreground occlusion; Refn uses locked-down frontal symmetry + no occlusion) |
| [10](10_nolan.md) | **Nolan** | State the rules clearly first, then make three timelines converge simultaneously toward the same countdown | Mind-bending, time, rules, high-concept | High-concept sci-fi, time puzzles, mission films | Villeneuve (He **works** beside colossal objects with 3-second shots; Villeneuve stops to **measure** with shots lasting 12+ seconds) |
| [11](11_villeneuve.md) | **Villeneuve** | Shrink humans to five percent of the frame height, then give them twenty seconds of complete silence and explanation | Grandeur, fog, insignificance, solemnity | Sci-fi parables, slow dread, colossal architecture, deserts | Kubrick (He relies on **emptying** and depth gradients; Kubrick relies on **filling with order** and even lighting) |
| [12](12_fincher.md) | **Fincher** | Use telephoto to slice people out of the background, then watch them from an unknown vantage point | Calm, precise, investigation, procedural | Crime suspense, procedural narrative, workplace manipulation | Kubrick (See above); Wong Kar-wai (He demands **transparent, legible, and unoccluded** views) |
| [13](13_refn.md) | **Refn** | Lock down the camera, center the subject, move nothing, and let color perform the entire ritual for everyone | Neon, symmetry, ritual, minimalist | Stylized crime, allegorical shorts, fashion thrillers | Wong Kar-wai (He uses pure-color stage lighting with hard boundaries; Wong uses dirty neon with mutual contamination) |
| [14](14_bi-gan.md) | **Bi Gan** | The camera acts like a sleepy person, walking along a road drawable on a map straight into a dream | Small town, long take, dream, damp | Sinophone small towns, dreams and memory, path-based long takes | Tarkovsky (See above); Hou Hsiao-hsien (He **walks**, Hou **does not walk a single step**) |
| [15](15_zhang-yimou.md) | **Zhang Yimou** | Decide the color of this segment first, then decide who stands inside it; color speaks, humans are mere accent points | Color, ritual, formation, folklore | Folk rituals, mass gymnastics, color pronouncements | Park Chan-wook (He fills with **one color** using equidistant, identically moving units; Park fills with **multiple patterns** with one impossible camera movement per scene) |
| [16](16_hou-hsiao-hsien.md) | **Hou Hsiao-hsien** | The camera arrives early, sits outside the door, neither approaching nor leaving, letting a houseful of people live through time | Family, daily life, distant observation, era | Family histories, generational silence, events occurring off-screen | Tarkovsky (See above); Bi Gan (See above) |
| [17](17_park-chan-wook.md) | **Park Chan-wook** | Fill the frame with patterns, make the camera do something physically impossible, and then politely harm someone | Revenge, baroque, irony, formalism | Revenge narratives, class masquerades, formal climaxes | Zhang Yimou (See above); Kubrick (He is **decorated warm** symmetry; Kubrick is **empty cold** symmetry) |
| [18](18_malick.md) | **Malick** | The lens grazes a hand, the sun presses the horizon behind her, the camera drifts at walking pace without stopping | Natural light, memory, whisper, lyrical | Growing up memories, loss, brand mood segments | Tarkovsky (He chops up time and glues it back together; Tarkovsky sculpts time) |
| [19](19_michael-mann.md) | **Michael Mann** | The night city is a cold-emitting plain; an expert stands before it, and no one knows who he is | Professional, night city, procedure, urban solitude | Crime and law enforcement, heist surveillance, professional procedures | Fincher (He films **who does what**; Fincher films **who knows what**) |
| [20](20_coen-brothers.md) | **Coen Brothers** | Set the frame meticulously, make the actors perform with absolute earnestness, and hold for one second longer than the cut point | Black comedy, absurd, fate, regional | Black comedy, crime out of control, bureaucratic absurdity | Kubrick (His symmetry means **fate has zero interest in you**; Kubrick means **the system is crushing people**) |

## II. Recommendations by Genre (Refer to This Table When Unsure)

| User Goal | First Choice | Second Choice | Alternative |
|---|---|---|---|
| Commercial adventure / disaster / family emotion | **Spielberg** | Scorsese | Kurosawa |
| Suspense / thriller / crime puzzle-solving | **Hitchcock** | Fincher | Michael Mann |
| High-concept sci-fi / time puzzles | **Nolan** | Villeneuve | Fincher |
| Sci-fi parable / slow dread | **Villeneuve** | Kubrick | Tarkovsky |
| Psychological horror / institutional absurdity | **Kubrick** | Refn | Park Chan-wook |
| Crime biopic / subcultural descent | **Scorsese** | Michael Mann | Coen Brothers |
| Black comedy / fate's joke | **Coen Brothers** | Fellini | Park Chan-wook |
| Urban romance / ambiguous missed connections | **Wong Kar-wai** | Malick | Hou Hsiao-hsien |
| Two-person interior drama / marriage and faith | **Bergman** | Hou Hsiao-hsien | Tarkovsky |
| Poetic cinema / memory and spirit | **Tarkovsky** | Malick | Bi Gan |
| Sinophone small town / dream and reality | **Bi Gan** | Hou Hsiao-hsien | Wong Kar-wai |
| Family history / era and generations | **Hou Hsiao-hsien** | Bergman | Zhang Yimou |
| Folk ritual / mass discipline | **Zhang Yimou** | Kurosawa | Park Chan-wook |
| Revenge / formalism and irony | **Park Chan-wook** | Refn | Zhang Yimou |
| Stylized minimalism / allegorical shorts | **Refn** | Kubrick | Park Chan-wook |
| Lyrical coming-of-age / brand mood segments | **Malick** | Wong Kar-wai | Spielberg |
| Professional procedure / urban night and solitude | **Michael Mann** | Fincher | Scorsese |
| War epic / ensemble conflict | **Kurosawa** | Spielberg | Villeneuve |
| Dream / ensemble carnival and absurdity | **Fellini** | Zhang Yimou | Park Chan-wook |

## III. Recommendations by Emotion / Scene (Secondary Entry Point)

| Desired Vibe | First Choice | Rationale (One-Liner) |
|---|---|---|
| Keep the audience anxious without causing confusion | Spielberg | Obstacles escalate step-by-step within a single space; the audience always knows where the danger and exits are |
| Make the audience nervous on behalf of the characters | Hitchcock | Give the secret to the audience first, letting anticipation fill 20–60 seconds |
| Keep the audience at a judgmental distance | Kubrick | High illumination, nowhere to hide; see everything clearly yet remain uneasy |
| Make the audience look up in awe rather than empathize | Villeneuve | Shrink humans to 5% of frame height, giving twenty seconds without explanation |
| Trap the audience and characters together | Bergman | Direct gaze, no cuts; internal psychological turning points must occur within the long take |
| Let time speak for itself | Tarkovsky | Camera stays still, water and fire perform on behalf of the characters |
| Make distance the protagonist | Michael Mann | Characters remain separated by 2–4 meters, a layer of glass, or an entire city |
| Turn solitude into the shape of architecture | Hou Hsiao-hsien | Camera steps back 6–12 meters; no symbolic elements are allowed to enter |
| Give ensemble scenes a legible formation | Kurosawa | Telephoto compresses formations into horizontal bands; movement direction remains consistent throughout |
| Let color speak for you | Zhang Yimou | Primary colors occupy 60–80% of the frame; changing colors signal plot points, not decoration |
| Let the city write poetry for you | Wong Kar-wai | Foreground is always obstructed; front faces are things you are reluctant to give up |
| Make the rules themselves the suspense | Nolan | Rules are explained in the first 90 seconds; suspense is simply whether time is enough |

## IV. Blending Quick Reference (Consult When Mixing Multiple Styles)

**Can Be Blended (Complementary mechanisms, not counterexamples to each other)**:

| Combination | How to Blend |
|---|---|
| Fincher (Primary) + Wong Kar-wai | Borrow Wong's **foreground occlusion** and **neon contamination**; Fincher's transparent legibility remains unchanged — **these two must specify their degrees**, otherwise they will cancel each other out |
| Nolan (Primary) + Kubrick | Borrow Kubrick's **high-illumination dread** exclusively for interior scenes (Nolan inherently bans neon and holographic UI, making them neatly compatible) |
| Spielberg (Primary) + Kurosawa | Borrow Kurosawa's **weather acting upon bodies** (wind, rain, dust, mud) for climax sequences; spatial legibility adheres to Spielbergian rules |
| Villeneuve (Primary) + Tarkovsky | Borrow Tarkovsky's **water and reflective surfaces** in the foreground; scale and fog depth gradients still belong to Villeneuve |
| Zhang Yimou (Primary) + Kurosawa | Segment-based primary directors are more stable: **ritual sequences to Zhang**, **conflict sequences to Kurosawa** |
| Hou Hsiao-hsien (Primary) + Wong Kar-wai | Borrow Wong's **time markers** (dates, serial numbers, counts) written into dialogue and props; camera discipline remains Hou's |
| Michael Mann (Primary) + Fincher | Borrow Fincher's **information flow chart** (who knows what at what minute); "filming who does what" still belongs to Mann |
| Coen Brothers (Primary) + Kubrick | Borrow Kubrick's **dead-center frontal composition** for individual shots; the mechanism of holding the cut point one second longer remains Coen's |

**Cannot Be Blended (Mutual counterexamples; mixing will ruin both sides simultaneously)**:

| Combination | Why |
|---|---|
| Kubrick + Fincher (Same shot) | One uses wide-angle single-point perspective to press humans into architecture, requiring complete and clear backgrounds; the other uses telephoto to slice humans into samples, requiring backgrounds compressed into out-of-focus color blocks — **background treatment requirements are exact opposites** |
| Refn + Wong Kar-wai (Same shot) | One locks down the camera, uses absolute frontal symmetry with zero occlusion; the other uses subtle handheld movement, off-center composition, with mandatory foreground occlusion |
| Zhang Yimou + Park Chan-wook (Same shot) | One fills with **one color** (60–80%) + 30–200 units moving in equidistant synchronization + strictly eye-level/top-down angles; one fills with **three or more patterns** + one or two people + mandatory impossible camera movements passing through intermediate heights per scene — **Zhang's parameters explicitly forbid Park's camera movements** |
| Tarkovsky + Malick (Same shot) | One pins the camera down for 30–90 seconds, letting natural elements move; the other continuously drifts at walking pace with 2–5 second shots |
| Bergman + Wong Kar-wai (Same shot) | One requires **full frontal faces** with the entire face falling within depth of field; the other shoots profiles, napes, and half-obscured faces |

> **Segment-based primary direction is a safer blending method**: Assign different acts to different directors without mixing within individual segments (e.g., Act I Villeneuve / Act II Refn / Act III Fincher).

## V. Tier Mappings (Candidates -> Direct Selection Table Output)

For the five-dimensional coordinates and lighting schemes in `references/CAMERA-LIGHT SKILL.md`. **Tier names enter selection tables and canvases only; body text must describe observable results.**

| # | Director | Lens Character Tier | Primary Focal Length Tier | Aperture Tier | Movement Tier | Lighting Scheme |
|---|---|---|---|---|---|---|
| 01 | Spielberg | Warm Cinematic Primes | 24 / 50 / 85 | Balanced | Slow push-in, stable follow | Classic three-point (3:1) -> High-contrast three-point (threat sequence 8:1) |
| 02 | Hitchcock | Flagship Modern Primes | 24 / 50 / 85 | Balanced | Static, slow push-in | High-contrast three-point (4:1, shadows retain discernible geometry) |
| 03 | Kubrick | Clinical Sharp Primes | 14 / 24 | **Deep Focus** | Static, ultra-slow constant-speed dolly | Industrial fluorescent (even illumination, 2:1 lighting ratio, high illuminance) |
| 04 | Kurosawa | Classic Anamorphic | 50 / 85 | Deep Focus | Lateral tracking, static | Midday hard light or smoky backlit volumetric light (6:1) |
| 05 | Scorsese | Warm Cinematic Primes | 14 / 24 / 35 / 50 | Balanced | Stable follow, tracking, rapid push-in | MV dramatic lighting or neon urban night (5:1, multi-source chaotic directions) |
| 06 | Fellini | Soft Glow Diffusion | 14 / 24 / 35 | Balanced | Stable follow (drifting) | Animation flat light or butterfly lighting (4:1, shadows retain detail) |
| 07 | Bergman | Flagship Modern Primes | 85 | **Deep Focus** | Static | High-contrast three-point (single-side hard light 6:1, unfilled shadow side) |
| 08 | Tarkovsky | Warm Cinematic Primes | 35 | Deep Focus | Static (≤1m/10s) | Blue hour or dust light beam (2:1–3:1) |
| 09 | Wong Kar-wai | Swirling Bokeh Portraits | 14 / 24 / 85 | Ultra-Shallow | Slight handheld | Neon urban night (6:1–10:1) |
| 10 | Nolan | Modern Compact Anamorphic | 14 / 24 / 35 | Balanced | Stable follow, lateral tracking | Mixed color temperature or sci-fi cool blue key light (3:1–4:1) |
| 11 | Villeneuve | Classic Anamorphic | 24 / 50 / 85 | Deep Focus | Static, tracking, slow push-in | Moonlight or blue hour (backlight dominant, 5:1–8:1) |
| 12 | Fincher | Clinical Sharp Primes | 35 / 85 | Ultra-Shallow | Static | Industrial fluorescent or film noir (4:1–6:1, lifted black levels) |
| 13 | Refn | Soft Filter Primes | 24 / 50 / 85 | Balanced | Static | Neon urban night or MV dramatic lighting (8:1–12:1) |
| 14 | Bi Gan | Warm Cinematic Primes | 14 / 24 / 35 | Balanced | Stable follow (drifting) | Foggy practical sources (2.5:1–3.5:1) |
| 15 | Zhang Yimou | 1970s Primes | 35 / 50 / 85 | Deep Focus | Static (eye-level / top-down only) | Golden hour (exterior 3:1) or neon urban night (interior lantern night 6:1–8:1) |
| 16 | Hou Hsiao-hsien | Warm Cinematic Primes | 50 / 85 | Deep Focus | Static | Powered practicals or natural window light (2:1–4:1, no fill) |
| 17 | Park Chan-wook | Golden Age Vintage Primes | 24 / 50 / 85 | Balanced | Static + one impossible movement per scene | Flagged studio shaping or Rembrandt lighting (3:1 / violent shots 8:1) |
| 18 | Malick | Warm Cinematic Primes | 14 / 24 / 35 | Ultra-Shallow | Slight handheld (walking pace drift) | Golden hour (2:1–3:1, all available light) |
| 19 | Michael Mann | Modern Compact Anamorphic | 14 / 24 / 35 / 50 | Balanced | Slight handheld, lateral | Neon urban night + documentary available light (municipal light, 6:1–10:1) |
| 20 | Coen Brothers | Flagship Modern Primes | 14 / 24 / 35 | Balanced | Static (low angle) | Industrial fluorescent (unflattering top light; 3:1 interior / 8:1 night exterior) |

## VI. Unified Structure of Each Preset File (Also the Template for New Directors)

```markdown
# <ChineseName> | <EnglishName>
> **One-Liner**: ... (≤30 words; must be a mechanism, not an adjective)
> **Trigger Words**: ...

## I. Applicability and Inapplicability (Including "Who to Switch To")
## II. Counterexamples: Most Easily Confused Adjacent Directors (Mechanistic Differences)      ← Mandatory, otherwise invalid
## III. Six-Dimensional Reasoning Mechanism (Narrative / Space & Camera / Optics / Lighting & Shadow / Time & Editing / Sound & Performance)
## IV. Style Parameters (Selection Table · Machine-Readable YAML)
## V. Executable Checklist (6–8 items, each being an actionable step)
## VI. Interfacing with Other Layers (Which dimensions are taken over, which retain full-film defaults)
```

**Six Writing Disciplines**:

1. **Mechanisms must be readable from the one-liner** ("Make architecture more powerful than humans" is acceptable; "Stark and high-end" is not);
2. **Counterexample sections must state the differences in "identical methods with different purposes"** and name alternative targets;
3. **Whenever numbers are given, explain what visible results they yield** (e.g., telephoto gives chest-up framing at 3 meters, removing the need for camera approach);
4. **Parameter blocks are for selection only**; write body text in result-oriented language;
5. **No "emotional adjective stacking"**: every item must be either a deliberate trade-off or a strict prohibition;
6. **No duplication with existing layers**: field of view anchors belong to OPTICS, five-dimensional tiers belong to CAMERA-LIGHT, and block sequences belong to PROMPT-DOCTRINE.

## VII. Expansion: Adding a New Director

1. Create a new `NN_<ChineseName>.md` in this directory (two-digit numbering controls sorting), following the **unified structure** in Section 6 above;
2. Add one line each to the **Master Table** (Section I) and **Recommendations by Genre** (Section II) in this README; if applicable, add a note in **Blending Quick Reference**;
3. If the director is related to a specific dedicated line (documentary / animation / promotional films), add an entry point in the corresponding line's file;
4. Version upgrade (frontmatter version numbers across all `.md` files under `references/` and `examples/` must be batch-synchronized via script) -> Synchronize Feishu manual -> Commit and push (hook automates).

**Numbering Rules**: `01`–`20` are occupied; new additions start sequentially from `21`. **Do not re-order existing numbers** (preset files cross-reference each other using numbers).

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is prohibited.
