---
name: omniailab-motion-aesthetic_rules
description: The motion studio's aesthetic rules and numbered checks: hard criteria for judging whether a motion shot looks "cheap," each one self-checkable.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
repository: https://github.com/tomatoparkdao/omniailab-ai-director
manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Aesthetic Rules

Source: case law distilled from rework on several real promo films (for the finished template film, see `examples/motion/project/`).

**How to use**:
- Each entry = a rule (one actionable sentence) + a case (the user's own words / the rework history) + a self-check question. All three parts are required.
- During stage 7 sign-off in gong-zuo-liu.md, **go through every entry** and output a self-check report in the format `ID ✓` or `ID ✗(location)` (location = shot name/frame number).
- A rule may be broken deliberately (when the style calls for it), but every violation must be written into that project's documentation (which rule was broken and why).
- Numbering: R (Rhythm) / Q (Texture, Camera & Composition) / S (Sound) / C (Copy) / P (Process). Once published, IDs are never renumbered; new entries are only appended.

## Contents

- Rhythm (R)
- Texture, Camera & Composition (Q)
- Sound (S)
- Copy (C)
- Process (P)

---

## Rhythm (R)

### R1. Key information must breathe once it lands; hold the brand wordmark for a full 1 second
Rule: After an information-carrying element (title card / number / full grid) settles, hold it still for ≥1s before cutting. Give breathing pauses to brand memory points first (the moment the wordmark lands), not to ordinary content cards.
Case: User: "After the first title appears, hold for one second," then "Not the first title card. I mean the AI field lab animation at the start and the end; extend the hold by 1 second after it appears." The pause was first put on the wrong element; after a revert and redo, the final call was a full 1-second hold on the wordmark at both the opening and the ending.
Self-check: Does every "image we want the audience to remember" get a complete still moment? Is the pause going to the brand / key information, or was it casually given to an ordinary element?

### R2. Speed comes from acceleration, not uniform speed; tie group motion to a physical metaphor and end with a 0.5s pause
Rule: All fly-ins/scrolls use non-linear easing + non-uniform staggering; uniform motion reads as cheap PowerPoint. When many similar elements enter, use a hard "faster and faster" accelerating beat, ideally bound to a physical metaphor (e.g., dealing cards from a deck), and hold still for 0.5s once the board is full before cutting to the next beat.
Case: User: "As the cards keep stacking downward, it should get faster and faster, the scroll should get faster and faster too, and pause for 0.5 seconds at the end," then "The speed at the end still isn't fast enough... the cards automatically fly to their positions in order, settling faster and faster." First built as an accelerating scroll + 0.5s pause, then changed to a card-dealing hard acceleration. The abstract flood failed to converge over five rounds; switching to the card-dealing metaphor passed in one.
Self-check: Is any element moving in a uniform straight line? Do batch entrances get faster and faster, and is there a still breath at the end?

### R3. Err slow rather than fast: slow the first cut down one notch by default, main action arc ≥3s, interaction demos at real human speed
Rule: The opening main action (one complete arc: focus → hover → settle) takes at least 3 seconds. Simulated real interactions (typing, filtering, clicking) run at the speed a real person operates, so the viewer could follow along. When laying out the timeline, budget hold/rest frames; the first cut is almost always too fast.
Case: All six independent rounds of feedback on the film pointed to "slow down / hold longer"; not once was there the opposite "too slow." User: "The first shot is still too fast, slow it to 3 seconds," and "Going into the search box, typing, then filtering out the cards is too fast, slow it down." The opening was slowed several times into a 3s macro opening, and the interaction section became an unhurried type-filter-page-through.
Self-check: Watch each shot as if for the first time: where did you miss something? Could you follow along with the interaction section yourself?

### R4. Beat-sync constrains timing, not amplitude: full-frame beat hits ≤3 per film; by default only the element layer moves
Rule: In a film with a strong-beat BGM, "cuts land on the beat" does not mean "hit the frame on every beat." Hits that act on the whole frame / camera layer (full-frame scale pumps / screen shake / flash frames / negative frames) are managed like big slams: ≤3 per film, pinned to the strongest-hit list in music-beat-sync §2b, with ≥16 beats between any two. All other on-beat motion acts only on the hero element layer. Beat-pump runs are ≤4 beats each and ≤1 per film. The kick hit table is a candidate pool, not a trigger. **The counting unit is one use of a technique/set piece, not its internal sub-events**: one application of a card (paparazzi triple flash, strobe black-frame string, trailer-bumper triple cut) counts as one slot; the burst structure and per-film limit stated on the card itself still apply and are not counted frame by frame because of this rule.
Case: User feedback (2026-08-22): "If you give it music, the camera shakes with the rhythm, which hurts the viewing experience." Root cause: music-beat-sync's kick → hit mapping was executed as a full-frame pump on every beat. A strong-beat track has a kick on almost every beat, so being "slammed" on every beat at the camera layer becomes beat-frequency picture shake. Same family as Q3: Q3 bans noise shake (handheld); this rule bans beat shake.
Self-check: Take any 8 consecutive beats in a high-energy section and step through frame by frame: is the full-frame scale/position pulsing on every beat? Count the hits acting on the full frame / camera layer across the film: more than 3? Does each match the strongest-hit list?

---

## Texture, Camera & Composition (Q)

### Q1. Recreating an existing page requires real screenshots; hand-built UI only for non-recreation scenes and must meet quality/clarity bars; handle data per its risk policy
Rule: For any shot depicting an existing product page, the first step is to capture the real page with a headless browser (full-page texture + element-level cutouts + coordinate json); do not hand-build mock textures to recreate it. Non-recreation scenes (abstract openings / brand sections / standalone display components that don't exist on the page) may use hand-built UI, but quality (publication-grade texture, per the Q10 standard) and clarity of expression (the viewer instantly understands what it is) are hard bars; if they aren't met, go back to the screenshot route. Public demo data may be kept only once the product brief explicitly confirms it; customer, personal, internal, secret-key, live or other sensitive content must first be fictionalized, anonymized or frozen. The same policy applies to hand-built assets.
Case: User: "What I want is to use the real pages and then add animation," and "Don't use real data, make a fake set, don't mention customer names." Rebuilt from the real dashboard page; the hand-built texture recreation from an entire afternoon was scrapped. Revision (user ruling, 2026-07-13): "It doesn't all have to come from real page screenshots; you can hand-build UI components, just make sure the quality and clarity of expression are there." The case constraint was narrowed to "don't hand-build recreations of existing pages."
Self-check: For each UI asset: is it recreating an existing page? If so, it must come from a screenshot. Does the hand-built piece's texture and clarity survive Q10-level scrutiny? Does the source data comply with the confirmed data policy, and is it free of unauthorized customer, personal, internal or secret-key information?

### Q2. Under 3D perspective, rasterize UI textures at native size and scale down; when text blurs, check the texture resolution chain first
Rule: In 3D scenes, rasterize UI textures natively at 2–4x display size and downsample in 3D (magnify with layout-level CSS zoom, not transform scale). When text is blurry, check the rasterization path first; don't touch the camera/DoF first.
Case: The user pushed back three rounds in a row: "The cards have clearly gone blurry," "Still not sharp enough... there are pixelated blocks," "The text sharpness in the first shot still isn't fixed." Tweaking DoF first treated the symptom and failed; switching to native-size rasterization got true 4x sharpness, and finally extending CSS zoom to every 3D page layer fixed it at the root.
Self-check: Screenshot zoom/perspective shots frame by frame and look at text edges: any pixel blocks? Is the texture source resolution ≥2x display size?

Technique detail (the former hires-rasterize-3d-text technique card is distilled here; reference implementation examples/motion/project/src/demo/live/PageCam.tsx):
- **Root cause**: Chromium rasterizes 3D composited layers at the 1920 layout width and then upscales on the GPU. Content that is downsampled and then upscaled will always blur, regardless of camera/depth-of-field settings.
- **Fix**: Magnify with the CSS `zoom` property (layout-level scaling) instead of `transform: scale(zoom)`, so Chromium rasterizes at the magnified device size and downsamples from a high-res source. Convert coordinates with `Tx = 960/zoom − cx` to keep framing consistent with flat mode (full derivation in PageCam.tsx:100-114); skipping the conversion drifts the focus point.
- **Supporting setup**: Full page at 2x (deviceScaleFactor: 2), hero elements captured separately at 4x element level, and a 6f crossfade during the push-in to cover the lower-res page texture (too long a fade shows the two layers misaligned).
- **Troubleshooting order**: Blurry text → first check the texture source resolution chain (screenshot scale → rasterization path → scaling method); consider the camera only last. DoF is only for atmosphere and is never the fix for sharpness (proven ineffective). Verify by cropping and enlarging frame-by-frame screenshots to inspect text edges; you can't spot it on thumbnails by eye.

### Q3. Keep the camera steady: no handheld shake by default in product promos
Rule: Handheld shake is banned in bright-scene UI promos. Camera noise is used only at very small values in dark atmospheric films that explicitly aim for a documentary feel, and you must check rendered frames to confirm there's no unintended shake.
Case: User: "The camera angle is bad, and there's a little shake, no idea why." After removing handheld shake and reframing, there were zero shake complaints; another dark atmospheric film kept shake=0.02 without complaint, which set the boundary of applicability (an inferred boundary).
Self-check: Look at rendered frames shot by shot: is there any camera shake without narrative intent?

### Q4. Less is more with glints/sweeps: never en masse, at most once per shot on the hero, and always clipped to the rounded-corner bounds
Rule: Don't apply glint/sheen-sweep effects en masse; batch entrances rely on the motion itself, not on each element lighting up. Any light effect you keep must be clipped by the carrying element's border-radius/overflow; light spilling past rounded corners is a classic source of cheapness. Light effects as a technical approach are not banned: a single, hero-only sheen/glow with solid execution is fine, but once done, ask yourself "does it look good?" against the rendered frames before delivering.
Case: The user rejected it twice: "Every card doesn't need to flash," and "Cancel the sheen sweep effect when the cards appear, it doesn't look good." So the per-card glint was removed, the sheen sweep dropped, and the chip highlight sweep clipped inside the rounded corners. Clarification (user, 2026-07-13): the rejection was aimed at "the implemented version not looking good" and "doesn't mean this technical approach / effect type is unworkable." The en-masse ban and rounded-corner clipping stand, but sheen/sweep techniques may be retried with a higher execution bar.
Self-check: Count the glint/sweep occurrences across the film: more than "once on the hero element"? Is every light effect clipped by rounded corners? For every light effect you kept, have you watched it at normal speed and found it good-looking?

### Q5. Give the opening a single hero: one subject + a complete action arc beats a group dance
Rule: Keep opening information sparse and focused: one hero element, one complete arc (spotlight → push in → hover → edge light → settle). Multiple elements dancing together can't carry a first impression.
Case: User: "The first shot only needs to focus on one card and give it more texture." The opening was torn down six times in one night; once the single-card structure was locked, the structure never changed again through the final cut.
Self-check: How many things in the opening shot are "meant to be watched"? Is the hero's action arc complete (setup–development–landing)?

### Q6. Camera placement serves readability: frontal for information-dense shots, level side angle for text close-ups, stylized tilts verified shot by shot
Rule: Decide stylized camera angles shot by shot: narrative/emotional shots may tilt; information-dense shots such as lists/stacks stay frontal. Card close-ups with text use a level side angle, avoiding steep low/high angles that wreck legibility. Never apply one camera style globally across the board.
Case: Tilting the whole film was rejected by the user: "It isn't done well... the changes to the content list page (the paper list in the template film) aren't good either, roll it back," after which the list page alone was reverted to frontal. User: "Focus on one card... shoot it from the left, not from below," so it was changed to a left-side hero angle.
Self-check: For every tilted shot: what's the reason for the tilt? Is the text in frame still readable at this angle?

### Q7. The object close-up kit: side tilt angle + perceptible height + orbit + contrasting dark material background
Rule: Give object/asset close-ups full environmental treatment: a tilted side angle, a stack with perceptible volume and height, the camera orbiting the subject, and a dark material background that contrasts with the main scene (e.g., brushed metal), then a pull-back that transitions in sync back to the main scene.
Case: User: "The camera should shoot at a tilt from the side, the stacked items should have some height, and the camera should rotate around the stack. The whole scene should have a dark metallic background. Then as the camera pulls back, the dashboard background appears at the same time." Taken from the first pile close-up orbit version to final: dark brushed-metal background + taller stack + orbiting camera move.
Self-check: Does the close-up subject have volume and environmental contrast? Is the camera locked off, or does it orbit/pull back?

### Q8. Make the ending a "launch-event group photo": elements from the whole film fly in from all sides to surround the wordmark, pushing energy to the film's peak
Rule: Close a multi-feature product with a "family portrait" structure: take one representative element from each feature already shown and fly them in from multiple directions to a freeze. Scale it to the film's energy peak (crane move + stage lighting + particles). First-cut endings are almost always too conservative; turn it up one notch by default.
Case: User: "The core elements from each page fly in from different directions... forming something like a group photo," and "Add more effects, animation, camera moves... like a product launch." Taken from a group-photo assembly up to launch-event level: crane move, stage lighting, gold dust.
Self-check: Is the ending the energy peak of the film? Does every feature shown have a representative element in the group photo?

### Q9. A fly-in's endpoint must be a real slot in the page layout; elements never float above the page
Rule: After flying in, elements must "embed" into the page (settle into real grid slots, extend the scroll flow); hovering above without landing looks fake.
Case: User: "The list of research questions should fly in from the air and embed into the dashboard," and "Don't let the 10 project cards float above it; keep scrolling down and line them up below, no overlap." So row elements were made to fly in and embed into the layout, and the grid was changed to extend with the scroll (a near-total file rewrite).
Self-check: After each fly-in element lands, does it have real coordinates in the page layout? Is any element permanently floating above the page?

### Q10. Mock content in document shots must be publication-grade: native typography, text filling the page, full layout in frame
Rule: Viewers will read every word on screen. Mocks in document/report shots must use the product's native typography filled with fake content at real density, with layout elements such as the sidebar/comment panel fully in frame. "Pasted image + slogan" fake documents mean reworking the whole shot.
Case: User: "The weekly report text should match the current typography and style, just with mock content, filled with text, and fully show the left sidebar and the right comment panel" (in the template film this shot is the weekly report page). The first-cut "pasted image + slogan" fake document was redone as a whole shot; the final version is a full mock in native typography with both panels fully in frame.
Self-check: Pause on any frame of the document shot: does the content read as real? Is the layout (sidebar/comments/header) complete?

### Q11. Text meant to be read has a minimum effective height: captions ≥5% of frame height, secondary text ≥3%; measure final pixels, not fontSize
Rule: Calibrate legibility of 1080p deliverables for phone / small embedded-window playback: shot narrative captions need **effective text height ≥56px (≥5.2% of frame height; the 60px tier is recommended)**, and secondary text such as subtitles/stats/URLs ≥32px (≥3%). Effective height = fontSize × all ancestor scales × perspective compression (estimate with `cos(rotY)` in 3D shots); sign-off measures actual pixels on rendered frames, not fontSize in code. Text has only two states: **"texture"** (decorative small text in screenshot cutouts, which must be clearly blurred/dimmed so viewers don't try to read it) or **"to be read"** (compliant size + sufficient contrast, with a scrim/drop shadow over light backgrounds). There is no in-between "re-laid-out but still unreadable" state; text that can't be read is better deleted. The closing URL / call to action is the one line in the film that should least be small.
Case: User (2026-07-25): "There are several shots where you can see the text is tiny... the text in those shots is too small right now, you basically can't see it." Audit of the gallery intro film: S1/S2/S4 captions at 38–40px (about 3.5% of frame height), the S6 secondary line at 30px, and the closing URL at 25px were all below the line; the subtitle in the S2 panel that was "re-laid-out for readability" got only 19px, a counterexample of the in-between state (re-laid-out but still not compliant). After all six were raised to the 60/40/34px tiers, the fix passed.
Self-check: Take one frame from each captioned shot and shrink it to 480px wide (simulating a small phone window): is every line still readable? Measure the actual pixel height of "to be read" text frame by frame: captions ≥56px, secondary ≥32px? Is any text block in the in-between state of "meant to be read but unreadable"?

---

## Sound (S)

### S1. Pick music and SFX by "film genre," not by "event": strong-beat electronic bed + cinematic SFX vocabulary, no game-sound-pack timbres (ban the timbre, not the action)
Rule: The product promo SFX vocabulary = whoosh (camera moves) / impact (landings) / riser (build-ups) / sparkle (light effects) / transition (transitions); game-sound-pack timbres are banned. For BGM pick a strong-beat, strongly rhythmic electronic bed (tech-house style), and every candidate track must be auditioned laid under the cut; you can't judge its character by listening to the track alone.
Case: User: "The music and sound effects are both too much like a game. Find me something with strong drums and strong rhythm, and the sound effects should be the typical product promo video kind." All the Kenney CC0 game sounds introduced earlier were replaced in one batch with Mixkit tech-house + whoosh/impact/riser/sparkle; the BGM went through three versions in 34 minutes, and the final pick was kept from then on.

**What's banned is the timbre, not the action** (easy to misread, be sure to tell them apart): this rule rejects the **texture** of game sound packs, such as "synth pluck/bloop, cartoon bounces, game-over arpeggios," not "no sound for clicks." If there really is a click/switch/shatter on screen, it should get its foley; that is what S4 requires. The test question: does this sound like **the sound that object makes in the real world** (shutter, mechanical switch, glass, paper), or like **a feedback cue from a game engine**? Use the former, drop the latter.
- The template film itself uses `click-camera.mp3` and gives it the film's highest SFX level, 0.6: a real shutter sound, not a UI cue.
- **`sfx/ui/` is not "the whole folder is cleared"; it is exactly the category in the library that most needs auditioning file by file**: of its 18 files, some are real object foley (`switch-light` `switch-tap` `switch-click-quick`, whose Mixkit original name is literally light switch), but more than half are synthetic UI feedback sounds (`ui-confirm-bleep` `ui-confirm-tone` `ui-notify-tech` `ui-success-soft` `ui-tone-quick` `ui-popup-dry` `ui-message-pop`, etc., with original names like tone/bleep/alert/notification). **The latter are exactly the texture this rule excludes**, unless the film deliberately wants a "system notification" narrative. See sound-design 3.3 for the list and choices.
- `sfx/glass/` contains real shattering-material sounds (4 files) and is not on the ban list.

Self-check: Close your eyes and listen only to the audio track: does it sound like a product launch trailer or a mobile game? Was the BGM chosen after auditioning it in the cut? Is each UI-type sound effect a real-object texture or a game feedback cue?

### S2. Manage SFX pinned to frames beat by beat; for repeated sounds alternate two samples + step volume down + accelerate the spacing, never repeat at the same level
Rule: Manage SFX centrally in a declarative "frame number + source + volume" table, annotating each entry with its corresponding on-screen action, so nothing is laid by feel. Against the machine-gun effect when similar elements repeat, use three moves: alternate two samples, step the volume down along the sequence (e.g., 0.40→0.25 in six steps), and accelerate the spacing to follow the animation curve; when it gets so dense it blurs together, let the sound fade into a swoosh (this repo has confirmed there's no playbackRate pitch shifting, so anti-machine-gun doesn't rely on pitch).
Case: User: "When each week appears in the weekly report's left sidebar, you could change the sound effect so it matches each week appearing" (in the template film this is the weekly report page). First the frame-pinned SFX table structure was set up (kept through the final cut), then two-sample pluck alternation with spacing accelerating from 8→3f, and finally the six-burst per-week pop given a stepped volume decrease from 0.40→0.25.
Self-check: Is every SFX pinned to a specific frame number and annotated with its action? Does a repeated section sound like a "countable rhythm" or mechanical repetition?

### S3. Do sound after picture lock; when the timeline moves, re-pin the whole SFX table
Rule: Lay BGM/SFX after the picture structure is essentially locked. Any change that alters shot duration/order always ends with "re-align every SFX frame number in the table"; audio/picture misalignment is a mandatory pre-delivery check.
Case: User: "After making these changes, readjust the sound effect positions to match the new timeline." So the whole SFX table was re-pinned to the new timeline (total length 1085f). Lesson chain: 11 hours after the first SFX pass was pinned, a major picture change forced a full re-pin; of three re-pins, two were purely knock-on costs of picture rework.
Self-check: Did any shot duration/order change this round? If so, has the SFX table been re-aligned entry by entry?

### S4. Foley before decorative sound: give each on-screen action its real sound, with the audio trimmed to exactly the action's length
Rule: Whatever action happens on screen gets that sound (typing gets keyboard sounds, items dropping in one by one get individual pops); a generic swoosh can't cover a distinctive on-screen action. Trim long samples to the picture section (Sequence truncation) so their duration exactly matches the action.
Case: User: "When the weekly report page content appears, you could add typing sound effects" (in the template film this is the weekly report page). So the document page reveal got typewriter sound, with keyboard.mp3 trimmed to 24f/44f for two uses depending on context.

Key points (the library's two special lists, see sound-design 4.1): **Long samples >5s (21 of them) must be given an explicit `durationInFrames`**; omitting it lets them run past the end of the action. Impacts with a long reverb tail are the exception; let the tail decay naturally. **Quiet assets with peaks <-12dB (7 of them)**: `volume` is a multiplier, so even 1.0 just plays them as-is and they still get buried by the BGM. Prefer swapping the asset or pre-normalizing; if necessary give a gain >1 and verify the peak on the rendered output.

Self-check: Does every distinctive on-screen action (typing/clicking/landing) have its own foley? Does any sound effect keep ringing after the action ends? Is every sound effect actually audible in the cut (is the volume of quiet assets high enough)?

### S5. Correct two offsets for audio/picture sync: measure the output audio offset per render pipeline and subtract it globally; measure source peak delay per file
Rule: The entire audio track of a rendered deliverable has a fixed lag relative to the video. The root cause is in the output encoding/muxing chain (AAC encoder priming; at 48kHz typically 2048 samples ≈1.28f@30fps; Remotion tracks it in remotion-dev/remotion#7099), not in the behavior of `<Audio>`/`Sequence.from`. Measure and record it per render pipeline (Remotion version + codec + sample rate + container): extract the audio track from the rendered deliverable and run normalized cross-correlation against 2–3 sharp SFX source files; it counts as accurately measured only if the residuals agree. Subtract the compensation globally in the render layer's from formula; don't edit frame numbers entry by entry. Measure each source file's own peak delay (when the peak isn't at the file head) per file. Unified formula `from = target peak frame − peak delay − output offset`; for method and limits (truncated SFX windows aren't lengthened; the first 2f of the film can't be fully compensated) see sound-design §4.6.
Case: DemoPromo measured click lag of 2032 samples and impact 2066 samples (≈1.27–1.29f), matching the AAC priming fingerprint; the rendered file's elst declared no trimming of the padding. In the promo-ink era 4f was measured (≈133ms, far beyond priming magnitude; root cause unverified), so the constant cannot be carried across pipelines. Uncompensated, the two offsets stack so the heaviest hit lands 0.27s late, clearly read as out of sync; in a beat-synced film, being off by 2–3 frames is enough for well-placed on-beat motion to read as random shake (one of the causes of the 2026-08-22 user feedback).
Self-check: Has this pipeline's output audio offset been measured (where are the Remotion version/codec/sample rate/container recorded alongside the value)? Is the compensation subtracted globally in the from formula, or scattered across individual frame numbers? For sources with an obvious attack peak, has the peak delay been measured?

---

## Copy (C)

### C1. Rewrite the copy against the final shots after picture lock; give pure-animation sections narration too
Rule: First-draft copy is only a placeholder. After the picture is final, rewrite it shot by shot against the cut. Pure-animation shots get short narration captions; leave no "mute sections" (except the brand closing shot, which stays clean).
Case: User: "Based on my current full video, rewrite the copy; I feel the current lines don't really match the visuals. Also, should we add some narration to the animated parts?" So the title copy was rewritten and caption narration added to the live-action shots.
Self-check: Compare line by line: does each line of copy match its picture? Is there any animated section longer than 3 seconds without narration?

### C2. Write taglines as "team + product feature name + concrete benefit"; make every abstract metaphor concrete
Rule: Taglines must be concrete and carry the product feature name (Paper Radar / weekly report), avoiding abstract metaphor words (generic board/place-type slogans). Add a lead-in title card before important features appear.
Case: The user edited word by word: "Change 'All your research, one board' to 'All team's research, one place to go'... change the 'The morning reading' line to 'Paper Radar, tailored for your morning reading'"; "Before the final document page is shown, there should also be a text screen" (in the template film this is the weekly report page). So the three lines were replaced word for word, and a lead-in title card was added before the document page.
Self-check: Does every tagline contain a concrete feature name / benefit word? Is any line held up by metaphor alone?

### C3. Annotation text in 3D shots lives in the same 3D space: page-space, same perspective, angled shot, large type + highlighter emphasis
Rule: When adding in-frame annotations to a subject in a 3D scene, the text must enter the same 3D space (page coordinate system, the same camera perspective, translateZ float + cast shadow); flat overlay text is disconnected from the scene. Style: large serif type + marker highlight on keywords.
Case: User: "Put the text on the left, bigger and eye-catching, with a highlight, and the text's viewpoint should also float in 3D, shot at an angle" (redone after the first flat title card was rejected). The hero-hover annotation was moved into 3D: angled view in page coordinates with marker highlight.
Self-check: For every text block in a 3D shot: does it move with the scene camera, or is it stuck on the screen glass?

---

## Process (P)

### P1. Before delivery, render and check frames yourself one by one; don't hand the first check to the user
Rule: After each round of changes, first render key-frame screenshots yourself and check each one (composition / shake / text sharpness / continuity errors), using pixel-level tools if needed (crop-and-zoom / two-frame diff) to prove it, before handing it to the user.
Case: The first time the user watched the film, they asked: "Did you check the quality with screenshots yourself? The camera angle is bad, and there's a little shake, no idea why." After that, the pipeline grew crop/diff/measure self-check scripts and per-version still archives in out/qa/, and both sides moved to frame-based review.
Self-check: Before delivering this version, which frames did I look at myself? Is there screenshot evidence for the key shots?

### P2. Break reference material down frame by frame into a technique list first, then judge fit shot by shot; never apply it globally
Rule: With a reference film, first extract frames and do a motion breakdown (a list of how each animation/transition/effect is implemented) written into the spec, then adopt or drop by project fit. An image reference describes the feel of "a certain kind of shot," not a style mandate for the whole film; before implementing, judge shot by shot whether it applies, and self-check after changing before delivering.
Case: User: "Capture as many frames as possible from the original video... recreate them and adapt them to our project; don't force the ones that don't fit." Once the reference film's motion breakdown was written into the spec, it was approved round after round. Counterexample: three reference images were applied globally as a uniform tilted camera, rejected with "It isn't done well... roll it back," and then redone shot by shot.
Self-check: Does every technique from the reference have an explicit "adopt/drop" decision? Was a single reference image treated as a style mandate for the whole film?

### P3. Confirm the target of ambiguous feedback first; if you changed the wrong thing, cleanly revert the whole commit instead of patching the wrong version
Rule: For vague feedback like "the first title," confirm what's meant before acting. If you hit the wrong target, immediately revert the whole commit and start over. Keep every change in its own commit so it can be rolled back cleanly.
Case: User: "Not the first title card. I mean the AI field lab animation at the start and the end." It was first misunderstood and card1 was held; within 8 minutes it was cleanly reverted, then redone on the correct target and approved.
Self-check: Am I sure what this feedback refers to? At the current commit granularity, can a mistake be rolled back in one step?

### P4. List the features first and map each to a shot; each animation technique is the hero only once per film; delete every repeated shot/piece of information
Rule: Before shooting, list the product features (dashboard / details / papers / weekly report / brand) and map each to a shot; missing a core feature means rework. A technique (fly-in / stack / page turn) is the hero only once per film. When self-reviewing the edit, filter by "what new information does this shot give?"; the same asset/information appears only once in the film, and any repeat gets cut.
Case: User: "Some of the other animations are kind of samey. It doesn't fully show off the site's features," and "Pretty good, but there's no weekly report section?" (in the template film this is the weekly report page), so feature shots were added. "The second-to-last shot is a repeat of the project card shot, you can cut it," so the repeated overview shot was cut and the closing tagline de-duplicated.
Self-check: Does every item on the feature list have a corresponding shot? Are any two shots using the same technique as hero, or saying the same thing?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com). Unauthorized copying, distribution or redistribution is prohibited.
