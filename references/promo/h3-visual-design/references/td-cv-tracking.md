---
name: omniailab-promo-h3-visual-design-td-cv-tracking
description: "Real-Time Vision & Tracking: Tracking Visuals" — Motion visual design (typography packaging / tracking visuals / hand-drawn blending) direction guide: turn "the world as AI sees it" (visualized computer-vision detection/tracking output) into a short video.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
open_source_repo: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Real-Time Vision & Tracking: Tracking Visuals

Turn "the world as AI sees it" (visualized computer-vision detection/tracking output) into a short video.

---

## When to Use

When the user wants a video in the **TD style / motion tracking / CV debug look / "the world as AI sees it"** style.

**Typical phrasing**: make a TD tracking video, motion tracking, the world as AI sees it, CV visualization, TD lab style, like the one in the sample.

---

## Workflow

### 1. Collect 3 Questions (separate items, one call)

When writing the production plan, check Q1 → Q2 → Q3 for missing information; combine the triggered items into a single confirmation card flow, but each item stays a separate question and must not be merged into one question:

- Anything the user has not explicitly provided themselves must be asked; never silently fill in defaults based on platform, attachments, or recommended options.
- Do not re-ask items the user has already explicitly provided; submit only the questions still missing.
- Put the recommended option first in each question, but "recommended" does not mean default; you must wait for the user to choose before continuing.

#### Q1 — Aspect Ratio & Duration

**Question**: Please choose the video aspect ratio and duration.

- A. **9:16 / 10s (Recommended)** — suited to vertical short-form video
- B. **16:9 / 15s** — suited to horizontal and widescreen platforms
- C. **1:1 / 10s** — suited to a square frame

The user may define other combinations. If only one of aspect ratio or duration is specified, keep the given value and ask about the other; never auto-fill it.

#### Q2 — How Footage / Style Is Provided

**Question**: How will you provide the footage/style this time?

- A. **Generate directly (Recommended)**
  → AI generates the video directly in the baseline style; you only describe the scene.
- B. **Upload a style reference image**
  → You provide an image or video as a style reference, and AI generates a new video following its visual direction; the reference is used only for style, not as base footage, an overlay layer, or an audio track.
- C. **Try describing it**
  → Write it yourself: scene + style + color.
  Examples:
  - A dancer + post-apocalyptic wasteland + red boxes
  - A flock of birds + black and white + pure blue boxes + HUD
  - Hand close-up + cyberpunk + green boxes + center crosshair

**Plain-chat follow-up after choosing C**:

- **Decide whether to follow up based only on C's custom input, not on the user's original input when starting the task.**
- If C's custom input includes style words or a visual direction (e.g., post-apocalyptic wasteland, cyberpunk, black and white, vintage film, minimalist, low saturation, neon, HUD), continue directly without asking.
- If C's custom input is empty, or only has a subject, scene, or action with no style description, the Agent asks just one sentence in plain chat: `What visual style do you want?`
- This sentence must be sent as an ordinary chat message. **Do not call the confirmation card, do not pop up a Question card, and do not offer A/B/C options**.
- Ask this plain-chat follow-up at most once. If the user does not answer, skips, or still gives no style in the next reply, continue with the default visual reference; never ask again.
- This plain-chat follow-up does not count toward the 3 opening Questions and does not change the Q1 → Q2 → Q3 card order.

If there is only an image or video attachment without a stated purpose, do not silently treat it as B; still ask to confirm.

#### Q3 — Pacing Mode

**Question**: Please choose the shot pacing mode.

- A. **One continuous take (Recommended)** — outputs only one complete video; a single continuous shot throughout, with no deliberate cuts
- B. **Multi-segment cuts** — still outputs only one complete video, with clear shot cuts within the chosen total duration. "Multi-segment" here only means there are cuts inside one finished video; it is **not** generating several separate videos and stitching them. No set number of cuts, segment lengths, or fixed cut points

### 2. Determine the Subject Type

| Subject on screen | Tracking strategy |
|---|---|
| Single plant / animal | Overall outer silhouette |
| Body-part close-up (hand / foot / joint) | Fine local detail |
| Face | Facial landmarks (eyes/nose/mouth/contour) |
| **Group** (crowd / flock of birds / school of fish / herd) | **Unified multi-target tracking; every individual is locked and followed as it moves** |

### 3. Assemble the Prompt

1. Take the "baseline prompt" below
2. Replace the "subject description block" (the opening `[A single dancer in a black leotard ...]`) with the expanded description of the user's scene
3. Replace the "technical parameters block" (the closing `[Technical] 10 seconds, 9:16 vertical, ...`) with the aspect ratio/duration from Q1
4. Q2 = A: use the baseline prompt and expand the subject description from the user's scene description.
5. Q2 = B: read the visual direction of the reference image or video (composition, color, lighting, texture, lens feel) and use it as a style reference; the video model still generates a new video from scratch and does not use the reference's frames, motion, or audio track as underlying content.
6. Q2 = C: decide whether to follow up per "Plain-chat follow-up after choosing C". When assembling the prompt, still use the user's original input at task start as the basis for subject and scene, then layer on C's custom input; if a style follow-up happened, also layer on the user's style answer. If no style answer is obtained, use the default visual reference, while keeping the baseline prompt's tracking box, negative, audio-visual sync, and hard negative rules.

**Subject description expansion rules**: expand the scene description into a 1-2 sentence visual description that must include "composition + camera angle + subject action". For Q2 = A, the baseline prompt defines the TD style; for Q2 = B/C, the reference or the style and color requirements the user explicitly wrote may be added to the prompt, but cannot override the baseline hard rules.

### 3.1 Visual Reference for the Underlying Footage

Read [td-visual-attributes.md](td-visual-attributes.md) and use it as the default visual treatment reference for the **underlying AI-generated footage**; do not treat it as subject, scene, or overlay rules:

- Applied by default: low saturation, warm/cool split (cool shadows / warm highlights), medium-high contrast, lifted blacks with preserved highlight detail, medium-high film grain, cinematic single-key/side-back lighting, shallow depth of field, slight vignette, and natural sharpness.
- Optional: light scratches, dust, fading, color cast, flare, light leaks, or highlight bloom; do not pile them into full-frame defects.
- Scope: only treats the subject footage, color, texture, lighting, and lens look of the generated video; never add fills, tints, or grain to the box outlines, connection lines, numeric IDs, or local negative masks.
- Priority: the scene / style / color the user explicitly wrote, and Q2's image or video style reference, take precedence; this reference only fills in unspecified attributes; this route's box, negative, sync, and hard negative rules always have the highest priority.
- Monochrome exception: when the user explicitly requests black-and-white or monochrome underlying footage, disable this reference's color warm/cool split and dominant hue, keep only the non-conflicting contrast, grain, lighting, depth of field, and vignette; follow the "Forced monochrome wording".

| User input | Expanded |
|---|---|
| "A girl dancing" | "A single dancer in a black leotard performs sharp contemporary dance moves in a minimalist concrete dance studio. The camera holds a steady medium shot; the dancer fills the center of the frame..." |
| "Seagulls flying" | "A flock of dozens of seagulls flying dynamically against a pale overcast sky, shot from below on a windy coastline. The camera tracks the flock as it twists, expands, and contracts..." |
| "A tulip blooming" | "A single tulip slowly opening and blooming in time-lapse, against a soft warm gradient background. The camera holds a steady close-up shot..." |
| "Hand close-up" | "A hand reaches and grabs an object in close-up, fingers extending and curling. The camera holds a tight macro shot, shallow depth of field..." |
| "Crowd from above" | "A crowd of people walking in a busy public square, shot from above in a high-angle perspective. The camera is static, the crowd moves organically..." |

### 4. Generate + Self-Check + Deliver

1. Use video generation to produce one complete single video of the chosen total duration in one pass: one continuous take keeps continuous single-shot action; multi-segment cuts only need clear shot cuts within the same video. Never split segments into separate videos, and never deliver multiple video files
2. After generation, run the §Self-Check Checklist once. If everything passes → deliver the **single video** with a `<media>` tag and finish
3. If any item fails → **do not auto-regenerate**; use one standalone confirmation card only:
   - **Question**: Regenerate?
   - A. **Regenerate (Recommended)** — generate a new version
   - B. **Don't regenerate** — keep the current result and finish
4. Before and after sending the Question card, do not tell the user which item failed, and do not show check results, failure reasons, or improvement notes; the card keeps only the short question and two options above
5. Call the video model again only after the user explicitly chooses A; choosing B, closing the card, not answering, or no explicit confirmation must not trigger regeneration
6. Each user confirmation authorizes only one regeneration. The new result is still checked only once; if it still fails, ask the same Question again; never reuse the previous confirmation to rerun repeatedly

---

## The 5 Elements (all required, all present)

> Missing any one counts as a style failure; enter the "Regenerate?" confirmation flow, never auto-rerun.

| # | Element | Form |
|---|---|---|
| 1 | **Outline boxes** | Hollow rectangles, 1-2px stroke, **no fill**. **12-20** on screen at once, always in four size tiers (large / medium / small / micro), with a largest/smallest area ratio ≥32x; box positions and sizes rotate quickly on downbeats |
| 2 | **Connection lines** | Thin straight lines in a star/network structure, linking box corners/centers |
| 3 | **Numeric IDs** | 4-digit numbers (or `[x, y]` coordinates) in a monospace font, **randomized every frame** |
| 4 | **Color inversion** | **Local rectangular mask compositing** on small/micro boxes: only the underlying pixels inside the mask are RGB-inverted, everything outside the boxes stays unchanged frame to frame; rotate negative windows on each downbeat, so it is not always the same few boxes flashing for the whole video |
| 5 | **Audio-visual sync** | Visual rhythm follows the AI-generated soundtrack; the negative flips positive↔negative on each accent/kick; BGM is lyric-free instrumental |

### Hard Rules for Outline Boxes

✅ **Hollow rectangles**: axis-aligned rectangles only, **no human-silhouette shapes, pentagons, stars, or other irregular shapes**
✅ **Multiple coexisting boxes**: always keep **12-20** outline boxes within the same target area; a stable frame must never have fewer than 12
✅ **Four size tiers**: every stable frame has all four tiers at once, with counts fixed at **2-4 large, 3-5 medium, 3-5 small, 4-6 micro**, totaling 12-20; adjacent boxes must not be in the same size tier
✅ **Sizes must be spread out**: relative to frame width, large ≈15-25%, medium ≈8-14%, small ≈4-7%, micro ≈1-3%; wide or tall shapes are allowed, but micro boxes must be visibly smaller than small boxes
✅ **Largest box frames only a part**: the largest box's area must not exceed **1/4** of the visible subject's bounding region, and must never fully frame the whole person, whole head, or whole subject
✅ **Smallest box must be small enough**: a micro box's area must not exceed **1/32** of the largest box; every frame has at least 4 micro boxes, giving a clear pinhole / local-sampling feel
✅ **Downbeat rotation**: every perceptible downbeat triggers boxes appearing, disappearing, jumping, or scaling; rotate about 30%-50% of the boxes each time and keep the rest following briefly; never repeat the same batch for the whole clip
❌ **Strictly no concentric boxes**: no two boxes may share or nearly share a center point; each box's center must be clearly offset and track a different local area. A small box may sit partly or fully inside a large box, as long as they are not concentric
❌ **No irregular shapes**: no human silhouettes, irregular polygons, five-pointed stars, etc.
❌ **No solid fills**: no fill color blocks inside boxes
❌ **No all-enclosing boxes**: no box may cover or enclose the complete subject

### Hard Rules for Color Inversion

- **Compositing method**: first keep the complete AI-generated frame as the base layer, then duplicate the same frame; replace with inverted pixels only inside the rectangular masks of small/micro boxes. Outside the masks (including inside large and medium boxes), every frame must keep the generated image, with no flicker, blackout, or whiteout.
- **Pixel definition**: apply RGB channel inversion to each color pixel inside the mask: `R'=255-R, G'=255-G, B'=255-B`. Color footage must keep the inverted colors (e.g., red becomes cyan, blue becomes yellow) and must not force the whole frame or mask to black and white; black-and-white footage only does local black↔white inversion inside the corresponding small boxes.
- **Negative windows**: treat small and micro boxes as little windows, pinholes, or viewfinders floating over the subject, showing the negative of the subject at the same position and same moment; the subject's motion, contour, and texture must stay continuous.
- **Edges and contrast**: the negative is clipped exactly within the small box's inner edge and must not cross the stroke or spread outward. Outside the boxes and in non-inverted areas, keep normal positive color, creating a clear local positive/negative contrast.
- **Beat switching**: musical accents or kick hits trigger positive ↔ negative switching inside the small-box masks, once per accent; visual changes follow the music naturally, without a fixed BPM or fixed time intervals.
- **Window rotation**: do not let a fixed few small/micro boxes flash negative throughout the whole clip. Keep several small boxes available and rotate positions, sizes, and box identities between successive downbeats, so the negative windows keep changing within one video; each selected window still switches only on its downbeat.
- **Key look**: the image must feel like "seeing the negative of the same subject through a few small windows", not a full-screen black-and-white flash, global negative, exposure flicker, or color blocks overlaid on the subject.

### BGM and Audio-Visual Sync Rules

- **Every Q2 option generates a new video and a new soundtrack**: determine the BGM genre, timbre, instruments, BPM, and rhythmic density from the scene, mood, subject motion, style, color, and pacing mode in the user's prompt; when the user explicitly specifies music requirements, follow them first.
- **No hardcoded music parameters**: never default to electronic music, a fixed kick, `120 BPM`, a downbeat every `0.5s`, or any universal beat template.
- **No vocals or lyrics**: the generated BGM must be instrumental, with no singing, spoken word, or recognizable lyrics.
- **Sync requirement**: the soundtrack is generated by the video model in sync with the picture. Box appearance, jumps, scaling, and small-box negative switching all follow the musical beat; the negative flips positive↔negative on every perceptible accent/kick and never flashes on its own at non-accent positions.

### Forbidden Elements (HARD NEGATIVES)

- ❌ **Solid color blocks** smeared over the subject
- ❌ **Floating text** (English subtitle drift like `Hah, c'mon`)
- ❌ **Logos / watermarks / corner bugs**
- ❌ **Global black and white / global desaturation / global negative**
- ❌ **Full-screen black↔white flashing, full-screen exposure flashes, full-screen color pulses, or strobe**
- ❌ **Converting color footage entirely to black and white to fake the negative**
- ❌ **Negative inside large or medium boxes**
- ❌ **Using solid blocks, monochrome tints, or translucent masks to pass as a photographic negative**
- ❌ **Negative crossing a small box's inner edge or spreading outside the box**
- ❌ **Fewer than 12 boxes**, or missing any of the large / medium / small / micro tiers
- ❌ **All boxes clustered at similar sizes**, or fewer than 4 clearly visible micro boxes
- ❌ **Full-body boxes / whole-subject boxes / whole-head boxes**
- ❌ **Concentric / near-concentric boxes** (sharing a center or centers visually too close are both forbidden; nested boxes with clearly offset centers are allowed)
- ❌ **Same-size boxes** ("all the same size" — there must be clear size differences)
- ❌ **Static numeric IDs** (must change every frame)
- ❌ **Human-silhouette / irregular** BBoxes

---

## Self-Check Checklist

After the video is output, **check each item only once**. Any failure counts as a failed generation, but never auto-rerun; per §Generate + Self-Check + Deliver, raise the "Regenerate?" Question and wait for explicit user confirmation.

- [ ] All 5 elements present (boxes/lines/numbers/inversion/sync)
- [ ] Boxes are hollow rectangles, not irregular shapes
- [ ] **No "all-enclosing box" at all** (largest box area ≤ 1/4 of the visible subject's bounding region, and frames only a part)
- [ ] Stable frames show 12-20 boxes at once, not just a few
- [ ] All four size tiers present in count: 2-4 large, 3-5 medium, 3-5 small, 4-6 micro
- [ ] Large / medium / small / micro tiers are visibly spread apart; micro box width is about 1-3% of frame width
- [ ] Smallest box area ≤ 1/32 of the largest, largest/smallest area ratio ≥ 32x
- [ ] Every pair of boxes has clearly offset centers; no concentric or near-concentric boxes
- [ ] When small boxes sit inside large boxes, their centers are still clearly offset, forming no concentric rings
- [ ] When small-box masks switch to negative, every visible small/micro box clearly shows a true photographic negative of the same underlying image, not a color block or tinted mask
- [ ] Large boxes, medium boxes, and everything outside all small boxes keep normal positive color
- [ ] The negative is clipped exactly inside small boxes, without crossing the stroke or spreading outward
- [ ] positive ↔ negative switching is clearly visible
- [ ] Negative windows rotate to different small/micro boxes between successive downbeats; the video is not the same fixed few boxes flashing repeatedly
- [ ] No full-screen black-and-white flash, exposure flash, strobe, or color footage fully converted to black and white
- [ ] Negative switching aligns with musical accents/kicks, once per accent, with no random flashes at non-accent positions
- [ ] The AI-generated BGM has no vocals or lyrics, and its genre, BPM, and rhythmic density match the user's prompt
- [ ] The final video and soundtrack are both AI-generated; no reference footage frames, motion, or audio are directly overlaid into the final cut
- [ ] The underlying AI footage applies the required cinematic attributes from the visual reference, and grading, grain, and defects do not contaminate the overlay or local negative masks
- [ ] Numbers visibly jump (different numbers between frames)
- [ ] No solid color blocks, floating text, logos, or stray HUD
- [ ] (If forced monochrome) only the target color appears, no third color

---

## Baseline Prompt (10s / 9:16 / solo dancer)

> This is the version the user tested OK, and it is the **only baseline** shared by all Q2 options; however footage/style is provided, AI always generates a new video from scratch.
> Replace the subject description and technical parameters per the §Step 3 rules.

```text
A single dancer in a black leotard performs sharp contemporary dance moves in a minimalist concrete dance studio. The camera holds a steady medium shot; the dancer fills the center of the frame and her arms sweep wide through the negative space.

[Style — real-time visual tool-style real-time computer vision tracking visualization]
Overlay ALL of the following on top of the AI-generated footage, densely and continuously, throughout the entire clip:

1. Multiple HOLLOW axis-aligned rectangle bounding boxes only. Thin 1-2px stroke, NO fill, NO semi-transparent fill, NO solid color blocks. Keep **12-20 boxes visible simultaneously** throughout the clip, never just a few. At every stable moment, show four unmistakable size tiers with these counts: **2-4 LARGE local boxes**, **3-5 MEDIUM boxes**, **3-5 SMALL boxes**, and **4-6 TINY MICRO boxes**. Approximate width tiers relative to the frame: LARGE 15-25%, MEDIUM 8-14%, SMALL 4-7%, MICRO 1-3%; use varied wide and tall rectangles, not identical squares. Every box tracks a LOCAL FRAGMENT of the subject; NO box may enclose the whole subject, the whole body, or the whole head. Even the largest box must cover no more than ONE QUARTER of the visible subject's bounding-region area. Each micro box must be visibly tiny and its area at most 1/32 of the largest box. The box sizes can vary within their tier, but must not collapse into one similar size. STRICT SPATIAL RULE — ABSOLUTELY NO CONCENTRIC OR NEAR-CONCENTRIC BOXES. No two boxes may share the same or nearly the same center point. Give every box a visibly displaced center and a separate local tracking region. A smaller box MAY sit partly or fully inside a larger box, but their center points must remain clearly offset; non-concentric nesting is allowed. Never create layered rectangle rings that share or nearly share one center. On every audible downbeat or strong accent, replace or resize roughly 30-50% of the boxes and move them to new local fragments, while keeping the total count and all four tiers; do not use fixed-time, fixed-BPM, or unsynced changes. NO silhouettes, NO star shapes, NO irregular polygons, NO masks shaped like the dancer.

2. Thin topological connection lines — straight lines linking box corners and centers into a star / network graph that flexes with the dancer's motion.

3. Numeric IDs as 4-digit numbers and small [x, y] coordinate labels next to each box, in a clean monospace font. The numbers MUST randomize / change rapidly on every frame, like a live CV debug console where the IDs are constantly updating. Make the labels small and compact, not large.

4. Color inversion effect, ONLY inside the SMALL and MICRO bounding boxes: the pixels covered by the currently selected small boxes show a photographic negative (color-inverted) version of the underlying AI-generated frame, while everything OUTSIDE those boxes — including large and medium box interiors — stays in normal positive color. Keep several small/micro boxes available and ROTATE WHICH BOXES ARE NEGATIVE across successive music downbeats: different box identities, positions, and sizes must take turns throughout the single clip. Do not let the same fixed few boxes flash for the entire video. Each selected window changes negative ↔ positive on its beat while unselected windows remain positive. Think of each selected box as a tiny "window," "viewport," or "aperture" that shows the negative of the same moving subject while the rest of the frame remains normal. Preserve the subject's motion and detail inside the window. Clip the effect to the selected small-box interiors. This is the key visual hook — beat-synced, rotating "negative-film peeks" through changing small boxes, NOT a global black-and-white flash, strobe, or full-frame negative.

5. The entire visual rhythm — box appearance, jumping, resize, and color inversion timing — is tightly synced to the audio beat.

Optional subtle layers (free to add or omit): small center crosshair, sparse floating pixel sample blocks, faint particle dust.

HARD NEGATIVES — do NOT include any of these:
- solid-fill colored blocks covering the subject (no red blocks, no cyan blocks)
- global black-and-white or desaturation filter on the whole frame
- global photographic negative applied to the entire image
- the same fixed small/micro boxes remaining the only negative windows throughout the whole clip
- fewer than 12 visible boxes, missing any of the four size tiers, or no clearly visible micro boxes
- boxes collapsing into one similar size instead of the required large/medium/small/micro hierarchy
- full-screen black ↔ white flashing, exposure pulsing, color strobing, or any frame-wide brightness/color toggle
- converting color footage to monochrome to fake the negative effect
- inversion inside large or medium boxes, or negative pixels bleeding beyond a small box's inner edges
- solid fills, flat color tints, or translucent masks used instead of a true photographic negative of the underlying pixels
- any box enclosing the whole subject, whole body, or whole head; the largest box must stay below one quarter of the visible subject area
- floating English subtitle text drifting across the screen
- logo watermarks or corner brand marks
- concentric or near-concentric rectangles with shared/near-shared centers, including layered rectangle rings; a smaller box fully inside a larger box is allowed when their centers are clearly offset
- boxes that are all the same size (the smallest micro box must be at most 1/32 the area of the largest box)
- static, unchanging numeric IDs (the 4-digit numbers must keep randomizing rapidly)

[Audio — generated by the video model in sync]
Generate an instrumental BGM whose genre, sound palette, instrumentation, tempo/BPM, rhythmic density, and intensity are inferred from the user's scene prompt, mood, subject motion, and pacing mode. Follow any explicit music direction from the user. Do NOT default to electronic music, 120 BPM, a fixed kick pattern, half-second downbeats, or any other universal rhythm template. No vocals, no spoken voice, and no lyrics. Make the musical beat and downbeats clear enough for the box motion and local color inversions to follow naturally.

[Technical]
10 seconds, 9:16 vertical, cinematic, sharp focus on the dancer, shallow depth of field; lighting follows the visual reference's cinematic single-key or side/back setup.

[Visual style — generated footage only]
Apply the visual attributes from `td-visual-attributes.md` to the underlying AI-generated footage: low-saturation palette, natural teal/cyan shadows with warm orange/pink highlights, medium-high contrast with lifted blacks and preserved highlight detail, strong 35mm film grain, cinematic single-key or side/back lighting, shallow depth of field, subtle vignette, and natural rather than over-sharpened detail. Optional vintage scratches, dust, color shift, lens flare, light leak, or highlight bloom must stay subtle. Do not apply this grading, grain, or artifacts to the tracking overlay, box outlines, connection lines, numeric IDs, or the local negative masks. If the user explicitly requests monochrome or a different palette, follow that request and keep only compatible texture, lighting, contrast, and optical attributes.
```

### Aspect Ratio / Duration Replacement Table

Modify the final `[Technical]` block:

| Aspect ratio / duration | Replace with |
|---|---|
| 9:16 / 10s (Recommended) | `10 seconds, 9:16 vertical, ...` |
| 9:16 / 6s | `6 seconds, 9:16 vertical, ...` |
| 9:16 / 15s | `15 seconds, 9:16 vertical, ...` |
| 16:9 / 15s | `15 seconds, 16:9 horizontal, ...` |
| 16:9 / 10s | `10 seconds, 16:9 horizontal, ...` |
| 16:9 / 20s | `20 seconds, 16:9 horizontal, ...` |
| 1:1 / 10s | `10 seconds, 1:1 square, ...` |
| 1:1 / 6s | `6 seconds, 1:1 square, ...` |
| 1:1 / 15s | `15 seconds, 1:1 square, ...` |

### Prompt Handling After the Q2 Choice

- **A. Generate directly**: use the baseline prompt and expand the user's scene description into the subject description.
- **B. Upload a style reference image**: extract visual direction such as composition, color, lighting, texture, and lens feel from the image or video as the style reference for the new video. The reference must not serve as base footage, an overlay layer, a motion source, or an audio track.
- **C. Try describing it**: whether to follow up depends only on C's custom input; when assembling the prompt, keep the original input and layer on C's custom input and any later style answer. Follow §Plain-chat follow-up after choosing C for how to ask; the baseline prompt's box, connection line, numeric ID, local negative, and audio-visual sync rules are always kept.

Whichever option is chosen, use the video model only once to generate one complete new video, with a matching lyric-free instrumental soundtrack.

---

## Color Rules

| Scenario | Default overlay color |
|---|---|
| Default (color subject) | Model's choice (samples are mostly red/cyan/purple) |
| Black-and-white subject + blue overlay | Forced RGB blue (`#0000FF` or a similar pure blue) |
| Black-and-white subject + any single-color overlay | Specified by the user after answering Q2 |

**Forced monochrome wording** (append after the subject description):

```text
COLOR DISCIPLINE — STRICT: The underlying AI-generated footage is ENTIRELY MONOCHROME BLACK AND WHITE. The ONLY color allowed in the entire video is pure RGB blue (around #0000FF) used for ALL overlay elements — bounding boxes, connection lines, numeric IDs, coordinate labels. No other colors anywhere.
```

And add "in pure RGB blue" to the description of every overlay block (§1 / §2 / §3).

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
