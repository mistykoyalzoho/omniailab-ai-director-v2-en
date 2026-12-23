---
name: omniailab-camera-light-dispatch
description: Camera and lighting lookup -- Find camera packages and lighting setups by genre, location, character, or story beat.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Source repository: https://github.com/tomatoparkdao/omniailab-ai-director
User guide: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Camera and lighting lookup (genre · location · character · story)

**Purpose**: Answer "Which lens and lighting setup should this shot use?" **without starting from scratch** -- four lookups produce a working combination.
**Lookup order** (narrow the selection step by step; do not skip levels):

```text
A Genre → Set the film-wide baseline (P1, once)
B Location     → Set camera placement and lighting for the scene (P4, once per scene)
C Character     → Set how this character is photographed (P4, once per character)
D Story beat → Set how lighting changes in this shot (P4/P5, once per shot)
```

> All entries were rewritten in Chinese, without hardware manufacturers or model names. **Tiers are selection aids only** (storyboard selection columns and canvas parameter fields),
> **Prompts must describe only "visible results"** (see Section 6 of `references/CAMERA-LIGHT SKILL.md`).
> Each group offers **a primary recommendation + variants**, rather than one definitive answer; **P1 takes precedence** over conflicting recommendations.

## A. Genre → Film-wide baseline (set once in P1)

| Genre | Film-wide camera baseline (format tier/lens character/main focal range) | Lighting baseline (setup/color-temperature variant/ratio) | Rationale |
|---|---|---|---|
| **Urban romance/emotional drama** | Full-frame digital cinema/warm cinema primes/35–50 normal range | Motivated practicals or natural window light/warm tungsten or daylight/2:1–3:1 | Audiences should feel "this could happen around me"; light needs a plausible source within the scene, and normal focal lengths feel least staged |
| **Family drama/social realism** | Studio-grade S35/warm cinema primes/35–50/balanced depth of field | Motivated practicals, natural window light/warm tungsten or mixed/3:1 | Tension comes from suppressed everyday life -- lighting should feel like "a lamp someone switched on," rather than a lighting rig |
| **Crime mystery/noir** | Studio-grade S35/classic anamorphic or 70s primes/24–35/balanced depth of field | Film noir or high-contrast three-point, dust-filled light shafts/cool or mixed/6:1 or higher | Darkness carries information; occlusion and high contrast turn obscurity into a storytelling device |
| **Thriller/horror** | Studio-grade S35/clinically sharp primes or diffusion-filtered primes/24–35/**deep focus** | Horror underlighting, practicals in fog, industrial fluorescent/cool or greenish/8:1 | Fear depends on "uncertainty within the field of view" -- neither blur nor beautification; light arrives from unsettling directions |
| **Science fiction/futuristic** | Flagship large-format digital/modern compact anamorphic/35–50/extremely shallow to balanced focus | Cool-blue sci-fi key, mixed color temperatures/cool/4:1 | Futurism comes from **self-illuminating environments** (screens, panels, cabin lights), rather than light imposed from outside |
| **Fantasy/costume/period** | Large format (70mm class)/Golden Age vintage primes or 70s primes/24–50/balanced to deep focus | Golden hour, candlelight, firelight/warm tungsten or candlelight temperature/3:1 | Spectacle needs large-format physical credibility to support the implausible; period atmosphere comes from period sources (candles, oil lamps, tungsten) |
| **War/history** | Large format (70mm class) or classic 16mm film/70s primes/35–85/balanced to deep focus | Hard midday sun, volumetric backlight through smoke, soft overcast/daylight or cool/4:1–6:1 | Historical texture comes from an uncontrollable natural environment; hard light and dust suggest conditions that cannot be staged |
| **Action/cops and robbers/car chases** | Full-frame digital cinema/classic anamorphic/24–35/balanced depth of field | High-contrast three-point, neon city nights/scene-dependent/4:1 | Anamorphic distortion and streak flares provide physical evidence of speed; **deep focus is mandatory** for readable action, paired with COMBAT frame chains |
| **Coming-of-age/school** | Full-frame digital/halation diffusion/35–50/extremely shallow to balanced focus | Golden hour, natural window light/warm tungsten or daylight/2:1 | Soft highlights evoke memory; keep contrast low, as the youthful world has yet to acquire shadows |
| **Art-house/auteur cinema** | Large format (70mm class) or classic 16mm film/Golden Age vintage primes or halation diffusion/35–50/**deep focus** | Blue hour, dust-filled light shafts, documentary available light/cool/3:1 | Environment precedes character; deep focus and long takes preserve continuous space and time |
| **Workplace/business/medical/legal** | Full-frame digital/flagship modern primes/35–50/balanced focus | Industrial fluorescent, clean corporate lighting, classic three-point/cool/3:1 | Institutional light expresses the system: flat, cold, impersonal, and therefore oppressive |
| **Documentary/observational** | Studio-grade S35 or classic 16mm film/35 moderately wide/balanced depth of field/subtle handheld | Documentary available light, soft overcast, natural window light/daylight/2:1 | **When the documentary workflow applies, `references/DOCUMENTARY SKILL.md` governs storytelling**; this layer supplies camera and lighting values only |
| **Animation/stylized** | Determine by medium (`references/ANIMATION SKILL.md`)/follow the declared style | Flat animation lighting, dramatic music-video lighting/setup-dependent/setup-dependent | Animation lighting serves **the declared style and readability**; mixed media follows the "lighting defines style" principle |
| **Music video/performance** | Full-frame digital/classic anamorphic or modern compact anamorphic/24–50/extremely shallow to balanced focus | Dramatic music-video lighting, neon city nights, volumetric backlight through smoke/setup-dependent/6:1 | Music videos allow unmotivated light; opposing colors provide a visual equivalent of rhythm |
| **Promotional/commercial/TVC/product** | Flagship large-format digital/flagship modern primes/50–85/extremely shallow depth of field | Commercial product lighting, studio flag shaping, classic three-point/daylight/3:1 | Products must be pristine and legible; light sculpts under control, and **every reflection must be designed** (see directional rules in `references/PROMO SKILL.md`) |
| **Microdrama/vertical narrative** | Full-frame digital/warm cinema primes/35–50/balanced depth of field | Motivated practicals, natural window light/warm tungsten/3:1 | Narrow vertical frames favor close subjects and reduced surroundings; lighting must read immediately without elaborate layering |

**P1 usage**: After selecting the genre, take **1 primary baseline + 1–2 variant candidates** from this table, present the rationale for the creator's decision, then record it in the "film-wide style lock." **Do not select anew for every shot.**

## B. Location → Camera and lighting (once per scene)

| Location | Camera (focal length/aperture band/movement/height) | Lighting (setup + variant) | Key principle |
|---|---|---|---|
| Small interior (bedroom, rented room) | 35 moderately wide/balanced focus/subtle handheld or locked-off/slightly below eye level | Motivated practicals (warm tungsten) | Use light to "push the walls back": keep the background one stop below the subject |
| Large interior (factory, auditorium) | 24 wide/deep focus/stabilized tracking or crane up | Industrial fluorescent or dust-filled light shafts | Light in zones; a character passing between light and shadow creates a story beat |
| Restaurant/cafe | 35–50/balanced focus/locked-off or slow push-in/slightly below tabletop height | Motivated practicals (warm tungsten) + natural window light (mixed) | The table lamp is the key; avoid adding an unrelated external key |
| Office/conference room | 35/balanced focus/locked-off | Clean corporate lighting or industrial fluorescent (cool) | Overhead light remains present; broad soft fill controls contrast and prevents muddy shadows |
| Hospital/institutional corridor | 24–35/deep focus/stabilized tracking or lateral tracking | Industrial fluorescent (greenish) | Corridor lights must form continuous parallel bands; **do not add fill** |
| Interrogation room/enclosed confrontation | 50–85/balanced focus/locked-off | Split lighting or high-contrast three-point | Place a source at table height or a single overhead point, leaving eyes in shadow |
| Stairwell | 14–24/deep focus/crane up or down | Dust-filled light shafts or natural window light | Physical levels mirror emotional levels; light needs a clear upward or downward direction |
| Car interior (day) | 50–85/extremely shallow focus/locked-off or subtle handheld | Natural window light (side window) | One window provides the daylight key; one side of the face stays dark for credibility |
| Car interior (night) | 35–50/balanced focus/locked-off | Neon city nights or motivated practicals (dashboard) | Dashboard and streetlights alternate across the face -- **the sources move** |
| Rainy night street | 24–35/balanced focus/lateral tracking or subtle handheld | Neon city nights (wet pavement reflections)/cool | Wet pavement provides a free second light source |
| Neon night street | 24/balanced focus/stabilized tracking or lateral tracking | Neon city nights | Color is more than decoration: let two or three colors compete across the subject |
| Daytime city street | 35–50/balanced focus/stabilized tracking | Soft overcast or golden hour | Avoid midday overhead sun; work on the shaded side |
| Open landscape (mountains, grassland, sea) | 14–24/deep focus/locked-off or crane up /slow pullback | Golden hour or blue hour | Wide landscapes depend on timing, rather than fixtures |
| Forest (fog) | 35/balanced focus/slow push-in | Volumetric backlight through smoke or practicals in fog | Visible shafts require both backlight and suspended particles |
| Desert/wilderness | 14–35/deep focus/locked-off or crane up | Hard midday sun or golden hour | Hard midday shadows themselves express survival pressure |
| Ruins/abandoned building | 24–35/deep focus/slow push-in | Dust-filled light shafts or rim light | One shaft + extensive darkness = discovery |
| Stage/studio | 24–50/balanced focus/slow orbit or lateral tracking | Dramatic music-video lighting (opposing colors) | Stage light is performance; backstage practicals provide human warmth |
| Underground/tunnel | 14–24/deep focus/stabilized tracking or subtle handheld | Industrial fluorescent or cool-blue sci-fi key | Without skylight, every source is artificial and suspect |
| Courtyard/roof/balcony | 35–50/balanced focus/locked-off or slow push-in | Blue hour or moonlight | These transitional spaces connect interior and exterior; mix both lighting worlds |
| Passenger cabin (plane/train/ship) | 35/balanced focus/locked-off or subtle handheld | Natural window light + motivated practicals (mixed color temperatures) | Light changes in a moving space; specify that **the light is moving** |
| Church/religious space | 24–50/balanced to deep focus/slow push-in or crane up | Dust-filled light shafts or volumetric backlight through smoke | High windows + dark interior define its optical character |
| Family living room (night) | 35–50/balanced focus/locked-off | Motivated practicals (warm tungsten) + screen light | Screen light is the "fourth character" in family scenes and can isolate a single face |

## C. Character / dramatic function → Camera and lighting (once per character)

| Character/function | Camera | Lighting | Key principle |
|---|---|---|---|
| **Protagonist (everyday state)** | 50/balanced depth of field/locked-off or slow push-in/eye level | Classic three-point or motivated practicals | First establish a viewpoint level with the audience; later changes then carry weight |
| **Protagonist (inner conflict)** | 35 or 85/extremely shallow focus/breathing push-pull | Short lighting or high-contrast three-point | Keep light on one side and surrender the other to darkness |
| **Antagonist/threat** | 24 or 85/extremely shallow focus/locked-off or slow zoom | Split lighting or horror underlighting | Always withhold half the face; unequal access to information creates threat |
| **Authority figure/superior** | 24/balanced focus/crane up or slow pullback | Studio flag shaping or high-contrast three-point | Low angle + overhead shadows in the eye sockets directly convey status |
| **Vulnerable character/victim** | 85/extremely shallow focus/slow push-in | Rembrandt lighting or natural window light | Light is granted to the character: let it fall onto the face rather than slash across it |
| **Older person** | 85/extremely shallow focus/locked-off or slow push-in | Rembrandt lighting or golden hour | Sidelight turns skin texture into narrative; **describe visible features, never specify age** |
| **Child** | 50/balanced focus/locked-off or subtle handheld/**lower the camera** | Soft overcast or natural window light (low contrast) | Lower the lens to the child's height and keep light even; **never specify age** (content filters) |
| **Female lead (independent, in control)** | 35–50/balanced focus/stabilized tracking | Short lighting or studio flag shaping | Use structured light; excessive softness must not beautify away her resolve |
| **Ensemble/multiple people in frame** | 24 or 35/**deep focus**/stabilized tracking or locked-off | Classic three-point (broad and uniform) or motivated practicals | Deep focus + even base exposure lets frame occupancy express alliances (coordinate with BLOCKING) |
| **Hero entrance** | 50–85/extremely shallow focus/slow orbit or crane up | Rim light (silhouette) → add fill for the reveal | Silhouette first, face second -- **lighting performs the reveal** |
| **Romantic couple** | 50/extremely shallow focus/locked-off or breathing push-pull | Golden hour or candlelight | Let both share one pool of light with no dark band between them to express togetherness |
| **Estranged/opposing pair** | 35/balanced focus/locked-off | Split lighting (one side each) | Give each a separate lighting logic with a dark seam between; **contrast expresses the relationship** |
| **Parents and children** | 50/balanced focus/slow push-in | Natural window light or motivated practicals | Window highlights touch one side of the face; unspoken words fall into shadow |
| **Stranger/passerby** | 85/extremely shallow focus/locked-off or whip pan | Documentary available light or soft overcast | Avoid sculpting light; the person belongs to the environment |
| **Professional (doctor/police officer/lawyer)** | 35–50/balanced focus/locked-off | Clean corporate lighting or industrial fluorescent | Professional light is uniform-like: flat, recognizable, impersonal |
| **Person hiding a secret** | 50/extremely shallow focus/locked-off (refuse proximity) | Short lighting or motivated practicals (**leave one bright area behind**) | Reveal only half the person; the background highlight is something audiences see but the character cannot |

## D. Story beat → Lighting (once per shot)

| Story beat | Lighting setup | Color-temperature variant | Ratio | Camera coordination |
|---|---|---|---|---|
| Everyday setup | Classic three-point/motivated practicals/natural window light | Daylight or warm tungsten | 2:1 | Locked-off, deep focus; character within the environment |
| First encounter | Natural window light/golden hour | Daylight | 2:1 | 50/balanced focus/slow push-in; **both enter the same pool of light** |
| Undercurrent/foreshadowed danger | High-contrast three-point/short lighting | Cool | 4:1 | 35/balanced focus/locked-off; dark areas begin appearing behind |
| Showdown/confrontation | Split lighting/high-contrast three-point | Cool or mixed | 6:1 | 35/locked-off; dark seam between characters |
| Truth revealed | Dust-filled light shafts/rim light | Cool | 6:1 | 24–50/slow push-in or locked-off; one beam strikes a crucial object or part of a person |
| Betrayal | Film noir/split lighting | Cool | 8:1 | 50/locked-off, slow zoom; the dark side occupies more of the frame |
| Reversal | Motivated practicals (**unchanged light**) | Mixed | 4:1 | 24/**dolly zoom** -- unchanged light and altered perspective express "the world is unchanged; perception has shifted" |
| Chase | Neon city nights/high-contrast three-point | Scene-dependent | 4:1 | 24/lateral tracking + whip pan; environmental light moves |
| Fight | Dramatic music-video lighting/volumetric backlight through smoke | Scene-dependent | 6:1 | See `references/COMBAT SKILL.md`; **light must preserve readable action silhouettes** |
| Sacrifice | Volumetric backlight through smoke/rim light | Warm tungsten or candlelight temperature | 8:1 | 50/slow push-in or slow orbit; the subject becomes a silhouette |
| Parting | Blue hour/practicals in fog | Cool | 4:1 | 35/slow pullback; light defines the direction of departure |
| Reunion | Golden hour/natural window light | Daylight | 2:1 | 50/slow push-in; **return contrast to its initial low value** |
| Reconciliation | Motivated practicals/natural window light | Warm tungsten | 3:1 | 50/locked-off or extremely slow push-in; one lamp gathers both into one circle |
| Breakdown/loss of control | Horror underlighting/high-contrast three-point | Cool | 8:1 | 24–35/violent handheld or dolly zoom; **light loses its apparent source** |
| Awakening/resolve | Rim light → hard sidelight reveal/short lighting | Warm or cool (according to the dramatic direction) | 6:1 | 85/locked-off; half the face is lit, half chooses to remain concealed |
| Solitude | Moonlight/blue hour/dust-filled light shafts | Cool | 4:1 | 50–85/locked-off or extremely slow pullback; vast emptiness and one small bright area |
| Closing resonance | Golden hour/blue hour/classic three-point | Emotion-dependent | 2:1–3:1 | 14–24/crane up or slow pullback; **return the character to the environment** |
| Transition/passage of time | Halation diffusion + golden hour | Daylight | 2:1 | 35/slow push-in or whip pan; **replace cutting with changes in light** |

> **Within a scene**: Table D changes **only dimensions that genuinely evolve** -- everyday setup → showdown → reconciliation changes contrast and source count,
> **without changing format tier or lens-character tier** (the film-wide baseline set in Table A). Changes in more than two dimensions within a scene count as drift.

## E. Quick-response cards (answer directly; avoid a string of questions)

| The user might say | Respond with |
|---|---|
| "I'm making a mystery short. What lenses and lighting should the film use?" | A-Crime mystery baseline (studio-grade S35/classic anamorphic or 70s primes/24–35; film noir or high-contrast three-point/cool/6:1) + 1–2 variants + rationale |
| "Interior dialogue; the light needs to feel real" | B-Restaurant or B-Family living room + D-Everyday setup/showdown; motivated practicals/warm tungsten/3:1 |
| "A product commercial with a clean look" | A-Promotional baseline + lighting #24 commercial product or #33 studio flag shaping; flagship modern primes/85/extremely shallow focus; daylight/3:1 |
| "How should I light this antagonist?" | C-Antagonist/threat: split lighting or horror underlighting -- withhold half the face |
| "How should the breakup scene be lit?" | D-Parting: blue hour/cool/4:1/slow pullback; **increase contrast** as the characters separate |
| "What about a reunion or reconciliation?" | D-Reunion/reconciliation: golden hour or warm tungsten; **lower contrast again** to 2:1–3:1 |
| "The female lead should look powerful, without excessive softness" | C-Female lead: short lighting or studio flag shaping; avoid softness that erases structure |
| "A night scene, but I don't want total darkness" | B-Car interior (night) or rainy night street + neon city nights; wet pavement and practicals create readable darkness |
| "How should I shoot and light a fight?" | A-Action baseline + COMBAT frame chain; dramatic music-video lighting or smoky backlight -- light must preserve readable action silhouettes |
| "I don't know which lens to use" | **Make a judgment before asking**: take the genre baseline from A → locate the scene/shot in B/C/D, then offer **1 primary recommendation + 1 variant + one-sentence rationale** for the creator to choose between |

## F. Conflict resolution (five rules, applied in order)

1. **If this conflicts with P1 → P1 prevails**. The camera and lighting baselines in P1's "film-wide style lock" are the film's single reference.
2. **Documentary projects → `references/DOCUMENTARY SKILL.md` prevails** (natural-light logic, atmosphere in every shot, no artificial fill); this layer supplies values only.
3. **Animation/mixed media → `references/ANIMATION SKILL.md` prevails** (medium classification, "lighting defines style," one consistent lighting formulation throughout).
4. **Promotional films → directional rules in `references/PROMO SKILL.md` prevail** (hard directional rules take precedence over these general combinations).
5. **Never combine two incompatible source logics within one shot** -- mixed color temperature is a dedicated setup, rather than a conflict.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) -- Unauthorized copying, distribution, or redistribution is prohibited.
