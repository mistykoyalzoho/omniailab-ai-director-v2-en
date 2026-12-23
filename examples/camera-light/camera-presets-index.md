---
name: omniailab-camera-presets-index
description: Camera Presets Index - Five-dimensional camera coordinate dictionary, intent-to-combination reverse lookup table, and result phrasing guide.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Camera Presets Index (Five-Dimensional Coordinates · Intent Reverse Lookup)

**How to Use**: First read section "I" to obtain the five-dimensional dictionary (the **visible results** of each tier), then go to section "II" to look up candidate combinations by **intent**, and finally apply section "III" to write them into your prompt.
**This file is not meant to be read from start to finish**—it is meant for you to **lookup**.

> All rewritten in Chinese context, free of any hardware manufacturers and models; **Tier names are used for selection only; what goes into the prompt are strictly the "visible results"** (see `references/CAMERA-LIGHT SKILL.md` Section 6).

## I. Five-Dimensional Dictionary

### ① Camera Body Format Tier (6 Tiers · Feature-Film Grade, P1 Locked)

| Tier | Resulting Visible Output | Suitable For |
|---|---|---|
| **Full-Frame Digital Cinema Tier** | Extremely high dynamic range, natural highlight rolloff, organic skin tones, fine grain remaining at high ISO | General realistic style, balancing indoor and exterior |
| **Modular High-Resolution Digital Tier** | Ultra-high resolution, clinical sharpness, strong detail retention, crop-friendly composition | Shots requiring heavy cropping or high detail |
| **Large Format (70mm Class) Tier** | Large format, native ultra-shallow depth of field, epic scale, exaggerated depth | Epics, landscapes, grand spectacles |
| **Studio-Grade S35 Digital Tier** | Dual native ISO, excellent low-light performance, natural skin tones, stable dynamic range | Night scenes, complex lighting |
| **Flagship Large-Format Digital Tier** | High-resolution large format, mature color science, reframing flexibility | High-completion commercial films |
| **Classic 16mm Film Tier** | 16mm gate, mechanical texture, documentary grain, handheld slice-of-life feel | Retro, archival, documentaries |

### ② Lens Character Tier (11 Tiers)

| Tier | Visible Result | Suitable For |
|---|---|---|
| **Warm Cinematic Prime** | Warm tones, smooth bokeh transition, slight barrel distortion, controlled flare | General cinematic look, characters |
| **Classic Anamorphic** | 2x squeeze, oval bokeh, horizontal blue streak flares, widescreen with cinematic distortion | Widescreen, genre films, car chases |
| **Extreme Macro Probe** | Extreme macro, bug's-eye close-up perspective, near-focus deep depth of field, unconventional angles | Product details, biology, machinery |
| **1970s Cinematic Prime** | 70s character, warm retro feel, wide aperture, period authenticity | Retro period dramas |
| **Modern Compact Anamorphic** | Compact anamorphic, controllable blue/amber streak, oval bokeh, sharp center with soft edges | Modern commercials, sci-fi |
| **Flagship Modern Prime** | Edge-to-edge corner sharpness, neutral color science, minimal distortion | Clean commercials, high-end products |
| **Golden Age Vintage Prime** | Hollywood Golden Age character, retro warm tone, slight softening | Classic portraits, period dramas |
| **Swirly Bokeh Portrait** | Distinctive swirly bokeh, warm color shift, dreamy blur | Mood portraits, psychedelic |
| **Halation Softening** | Warm highlight halation, dreamy diffusion, soft contrast roll-off | Memories, youth, dreams |
| **Diffusion Filter Prime** | Highlight diffusion glow, reduced contrast, blooming around light sources, ethereal | Aesthetic, religious, foggy mood |
| **Clinical Sharp Prime** | Extreme sharpness, zero optical character, forensic-grade detail | Tech, medical, extreme detail |

### ③ Focal Length Tier (6 Tiers, Aligned with `OPTICS SKILL.md` FOV Anchors)

| Tier | Field of View & Compression | Typical Usage |
|---|---|---|
| **8mm Ultra-Wide** | Extreme distortion, immersive perspective, fisheye feel | Extreme POV, confined spaces |
| **14mm Ultra-Wide** | Dramatic perspective, architectural scale, establishing environment | Grand vistas, spatial oppression |
| **24mm Wide** | Environmental establishing, subject and environment in frame, minor distortion | Establishing shots, ensemble casts |
| **35mm Standard Wide** | Natural perspective, documentary feel, environmental portraits | Documentaries, tracking shots, dialogue |
| **50mm Standard** | Classic natural viewpoint, minimal distortion | Dialogue, standard portraits |
| **85mm Medium Telephoto** | Tight portraits, compression, subject isolation, shallow depth of field | Close-ups, emotional moments |

### ④ Aperture Tier (3 Tiers)

| Tier | Visible Result |
|---|---|
| **Ultra-Shallow Depth of Field** | Creamy bokeh melt, strong subject isolation, low-light viable |
| **Balanced Depth of Field** | Sharp subject, recognizable environment, versatile |
| **Deep Focus** | Sharp foreground to background, ideal for landscapes and spatial storytelling ("deep-focus style") |

### ⑤ Movement Tier (20 Tiers)

| Tier | Chinese | Sense of Speed | Purpose |
|---|---|---|---|
| Static Frame | Completely still, tripod locked | — | Composition and frame speak for themselves |
| Slow Push-In | Slow forward movement, establishing intimacy | Slow | Entering character's mind |
| Slow Pull-Back | Slow backward movement, revealing environment, distancing | Slow | Resolution, isolation |
| Fast Push-In | Rapid forward push, emphasizing detail | Fast | Impact, discovery |
| Pan Left | Horizontal scan to the left | Medium | Following, establishing |
| Pan Right | Horizontal scan to the right | Medium | Following, establishing |
| Tilt Up | Bottom-to-top reveal of height and scale | Medium | Establishing scale |
| Tilt Down | Top-to-bottom drop onto details | Medium | Macro to micro |
| Boom Up | Rising elevation, emotional lift | Slow | Scene transition |
| Boom Down | Descending from height, arrival | Slow | Approach, landing |
| Steady Track | Smooth gliding follow, continuous long take | Medium | Immersive POV |
| Subtle Handheld | Organic micro-shaking, documentary texture | Micro | On-the-scene feel, realism |
| Intense Handheld | Rapid shaking, chaotic energy | High | Combat, action |
| Lateral Tracking | Parallel movement with subject, side view | Medium | Revealing depth |
| Slow Zoom | Slow focal length change, no spatial displacement | Slow | Psychological pressure |
| Rack Focus | Shifting focus between foreground and background | Medium | Revealing relationships |
| Dolly Zoom | Movement with counter-zoom, vertigo effect | Medium | Psychological imbalance |
| Slow Orbit | 180–360° rotation around the subject | Slow | Hero entrance, product display |
| Whip Pan | Extremely fast horizontal pan, motion-blur transition | Fast | Scene switching |
| Breathing Push-Pull | Subtle reciprocating motion, hypnotic, dreamlike | Slow | Intimacy, dream state |

## II. Intent → Combination (Consult This Table, Do Not Assemble Manually)

Each row provides 2–3 candidate sets; **filter out the single viable option based on the lens family locked in P1**.

| Intent | Candidate Combinations (Body Tier / Lens Character / Focal Length / Aperture / Movement) |
|---|---|
| Establishing Shot: Conveying Location and Scale | Large Format (70mm Class) / Warm Cinematic Prime / 14mm Ultra-Wide / Deep Focus / Static Frame OR Boom Up |
| Ensemble Cast in Environment | Full-Frame Digital / Warm Cinematic Prime / 24mm Wide / Balanced Depth of Field / Steady Track |
| Two-Person Dialogue (Requiring Relationship and Distance) | Full-Frame Digital / Warm Cinematic Prime / 50mm Standard / Balanced Depth of Field / Static Frame OR Slow Push-In |
| Intimate Dialogue Preserving Environment | Studio-Grade S35 / Warm Cinematic Prime / 35mm Standard Wide / Ultra-Shallow Depth of Field / Subtle Handheld |
| Interview / Monologue | Full-Frame Digital / Flagship Modern Prime / 50mm Standard / Balanced Depth of Field / Static Frame |
| Portrait (Classic, Frontal Lighting) | Full-Frame Digital / Golden Age Vintage Prime / 85mm Medium Telephoto / Ultra-Shallow Depth of Field / Static Frame |
| Emotional Close-Up (Oppressive, Restrained) | Full-Frame Digital / Swirly Bokeh Portrait / 85mm Medium Telephoto / Ultra-Shallow Depth of Field / Slow Push-In |
| Emotional Close-Up (Dreamy and Nostalgic) | Full-Frame Digital / Halation Softening / 85mm Medium Telephoto / Ultra-Shallow Depth of Field / Breathing Push-Pull |
| Widescreen Genre Feel (Car Chase, Corridor) | Full-Frame Digital / Classic Anamorphic / 24mm Wide / Balanced Depth of Field / Lateral Tracking |
| Modern Commercial / Sci-Fi Vibe | Flagship Large-Format Digital / Modern Compact Anamorphic / 35mm Standard Wide / Ultra-Shallow Depth of Field / Slow Orbit |
| Product Hero Shot | Flagship Large-Format Digital / Flagship Modern Prime / 85mm Medium Telephoto / Ultra-Shallow Depth of Field / Slow Orbit |
| Product Details and Textures | Full-Frame Digital / Extreme Macro Probe / 85mm Medium Telephoto / Deep Focus / Static Frame |
| Food / Artifact Close-Up | Full-Frame Digital / Flagship Modern Prime / 50mm Standard / Ultra-Shallow Depth of Field / Static Frame |
| Epic Reveal | Large Format (70mm Class) / Warm Cinematic Prime / 24mm Wide / Deep Focus / Boom Up |
| Documentary Scene (Close-Up Tracking) | Studio-Grade S35 / Warm Cinematic Prime / 35mm Standard Wide / Balanced Depth of Field / Subtle Handheld |
| Gritty Realism / Combat | Classic 16mm Film / 1970s Cinematic Prime / 35mm Standard Wide / Balanced Depth of Field / Intense Handheld |
| Retro / Archival Feel | Classic 16mm Film / Golden Age Vintage Prime / 50mm Standard / Balanced Depth of Field / Static Frame |
| Tension and Coercion | Full-Frame Digital / Flagship Modern Prime / 85mm Medium Telephoto / Ultra-Shallow Depth of Field / Slow Zoom |
| Psychological Imbalance and Twist | Full-Frame Digital / Warm Cinematic Prime / 24mm Wide / Balanced Depth of Field / Dolly Zoom |
| Revealing Relationship (Foreground/Background Shift) | Full-Frame Digital / Warm Cinematic Prime / 50mm Standard / Ultra-Shallow Depth of Field / Rack Focus |
| Farewell / Isolation | Large Format (70mm Class) / Warm Cinematic Prime / 35mm Standard Wide / Deep Focus / Slow Pull-Back |
| Dream / Surrealism | Full-Frame Digital / Diffusion Filter Prime / 35mm Standard Wide / Ultra-Shallow Depth of Field / Breathing Push-Pull |
| High-Speed Action | Full-Frame Digital / Classic Anamorphic / 24mm Wide / Balanced Depth of Field / Lateral Tracking OR Whip Pan |
| Extreme POV (Confined, Oppressive) | Studio-Grade S35 / Extreme Macro Probe / 8mm Ultra-Wide / Deep Focus / Subtle Handheld |

## III. How to Write Result Phrasing (Translating Selection into Sentences)

**Do Not Write**: "85mm, f/1.4, lens model X by manufacturer Y."

**Do Write** (Pick 2–3 items only, do not stack):

| Dimension | Usable Result Phrases |
|---|---|
| Depth of Field | Out-of-focus areas melt into creamy bokeh / Foreground and background remain clearly discernible / Subject is strongly isolated from the environment |
| Perspective | Environment features stretched depth / Background is compressed with layered depth / Close to human eye perception |
| Bokeh | Bokeh highlights take on an oval shape / Bokeh exhibits a swirly rotation / Bokeh dissolves into soft light orbs |
| Flare & Halation | Light sources cast horizontal blue streaks / Warm halation glows around highlights / Soft white bloom radiates from light sources |
| Sharpness | Uniform crisp sharpness across the entire frame / Fine film grain texture throughout the frame / Subtle softening, non-abrasive edges |
| Distortion | Slight barrel distortion at edges, flat center / Slight perspective exaggeration at the wide end |

## IV. Quality Control

- [ ] All five dimensions are assigned values per shot, and **the camera body format tier and lens character tier fall within the baseline of that scene**;
- [ ] **No more than two dimensions jump** within the same scene (jumping indicates drift);
- [ ] The body text contains **no** focal length numbers, aperture values, camera/lens models, or platform parameters;
- [ ] The selection aligns with the lens family in P1; when inconsistent, defer to P1.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Version (omniailabx.com) — Unauthorized copying, transmission, or secondary distribution is strictly prohibited.
