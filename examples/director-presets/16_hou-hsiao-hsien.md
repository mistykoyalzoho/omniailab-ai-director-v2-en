---
name: omniailab-director-16-hou-hsiao-hsien
description: Director Preset 16 | Hou Hsiao-hsien: The camera arrives early, sits outside the door, and lets a roomful of people live through time.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source Repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Hou Hsiao-hsien

> **One-liner**: The camera arrives early, sits outside the door, neither closing in nor leaving, letting a roomful of people live through time.
> **Trigger Words**: Hou Hsiao-hsien, family, everyday life, distant observation, era, events off-screen

## I. Applicability and Inapplicability

**Applicable**
- Family history, daily life under shifting eras, generational silence, leaving and returning home, small-town and tenement spaces.
- Narratives requiring "**events occurring off-screen**": the crisis has already happened, and we only see the meal that follows.
- Ultra-low budget, high-completion projects: a real room, a door, and an afternoon of natural light are enough to shoot a scene.
- Segments that require the audience to **discover information themselves over a long duration**—they must scan the frame rather than being spoon-fed by editing.

**Inapplicable (Use Instead)**
- Commercial films requiring three pieces of information conveyed within 30 seconds -> Use **Nolan** (10) or **Fincher** (12).
- Emotional films driven by close-ups -> Use **Spielberg** (01) or **Bergman** (07).

## II. Counterexamples: Most Easily Confused Adjacent Directors

| Adjacent | Difference in Mechanism |
|---|---|
| **Tarkovsky** | Also uses fixed long takes. Tarkovsky lets water, fire, and fog **perform for the characters**, with people often cleared out of the frame, bringing vertical and metaphysical pressure; here, people **must be in the frame living daily life**—serving rice, counting money, fixing things, arguing over a tiny matter. The setup is 6-12 meters away, and **no symbolic elements are allowed in**. |
| **Bi Gan** | Also uses Sinophone long takes. Bi Gan's long takes are **continuously shifting**, moving through doors, across bridges, and changing locations; this long take **does not move an inch, nor does it ever cross the threshold**—the geography is forever this single room, and changing locations requires a cut point that simultaneously skips a chunk of time. |
| **Bergman** | Also deals with the internal psyche of people. Bergman compresses crisis into facial close-ups (the face occupying over 60% of the frame); here, **the entire film can have zero close-ups**, and emotion must be read from a posture 9 meters away, the length of a pause, and a turn of the back. |
| **Fincher** | Also precisely static. Fincher's stillness is **surveillance** (isolated by long lenses, every frame engineered, light designed); this stillness is an **early-arriving witness**—the camera position is the only logical spot on location, light is provided by the window, and no one adds fill light. |
| Documentary Handheld | **Observation does not equal shaking.** The camera is locked down on a tripod, and composition is predetermined; the "documentary feel" comes from **duration and distance**, not camera instability. |
| Empty-shot Style Slow Cinema | **The frame is not empty.** A single shot typically features 3-6 people doing unrelated things; **things must be happening across the foreground, midground, and background simultaneously** for the audience to scan the image. |

## III. Six-Dimensional Reasoning Mechanism

**1 | Narrative Subtext**
- Write down **what major events happened right before and right after this scene**, and then **confirm that neither of them will be filmed**.
- Information is acquired by the **audience scanning the frame themselves**, not delivered by dialogue and close-ups.
- Ending: **After the characters leave the frame, let the camera continue filming the empty room for 8-20 seconds**, and be clear about what the audience should see during this time.

**2 | Space and Camera Placement**
- Find the **sole camera position** for this scene: 6-12 meters away, seated eye-level, **preferably in an adjoining room, shooting through a doorframe**.
- List what is continuously happening in the **foreground, midground, and background** of the frame—all three layers must have content before rolling.
- The camera arrives early: it enters the space before the characters and remains after they leave.

**3 | Optics and Depth of Field**
- Shoot wide shots from 6-12 meters away using medium-telephoto lenses—**distant, yet clear**. Do not use wide angles to get close.
- **Deep focus**: The relationships among a roomful of people must be readable simultaneously (seating arrangements and action distribution carry the relationships).
- The doorframe serves as an internal frame: the space is sliced into layers of "inside/outside the door."

**4 | Light, Shadow, and Color**
- Lighting ratio 2:1 to 4:1.
- **Turn off all artificial fill lights**, keeping only natural light from doors and windows and practicals on location, **accepting human faces in shadow**.
- Dominated by old wood brown, off-white, outdoor green, and washed indigo cloth; colors stem from the era and materials, never artificially graded.

**5 | Time and Editing**
- Average shot length **40-120 seconds**.
- **Real-time, no time compression**: Write down the real duration of this scene, then decide which continuous 1-3 minutes of it to shoot.
- **Delete all close-ups and shot-reverse-shots**; ensure relationships remain readable without close-ups (relying on seating arrangements and action distribution).
- Cut points simultaneously **skip a period of time** (omission rather than smooth transition).

**6 | Sound and Performance**
- Record **at least 60 seconds of a complete live room tone bed**, ensuring **not a single second of the entire film is truly silent**.
- Environmental sound is primary: bowls and chopsticks, radio, footsteps, distant city sounds, electric fan.
- Performance is **non-performance**: characters are living their lives, not acting out emotions; changes are reflected in the length of pauses and body orientation.

## IV. Style Parameters (Selection Console)

```yaml
style_id: hou_hsiao_hsien
lens_character: Warm cinematic primes
focal_bands: [standard, medium-telephoto]           # Shoot wide shots from 6-12 meters away using medium-telephoto: distant, yet clear; no wide-angle crowding
aperture_band: deep focus
camera_height: Seated eye-level; preferably located in an adjoining room, shooting through a doorframe
camera_prefer: [completely fixed (tripod locked)]
camera_avoid: [handheld, push-in, pan, approaching characters, close-up, shot-reverse-shot]
motion_budget: zero
lighting: {ratio: 2:1–4:1, fill: no artificial fill, source: window/door natural light and practicals, face: accept faces in shadow}
palette: {dominant: old wood brown, off-white, outdoor green, washed indigo cloth}
editing: {asl_s: 40–120, realtime: no time compression, no_close_up: delete all close-ups and shot-reverse-shots, cut=omit a period of time}
sound: {bed: complete live room tone bed of 60+ seconds, silence: no single second truly silent, lead: bowls and chopsticks, radio, footsteps, city sounds}
performance: {register: non-performance, living daily life, changes reflected in pause length and body orientation}
aspect: 1.85:1 / 16:9
clip_s: 8–12 (take the tool's single-clip maximum; prefer a complete long take over three short shots)
negative: [handheld, close-up, shot-reverse-shot, artificial fill light, symbolic elements, rapid editing, time compression, empty frame]
```

## V. Actionable Checklist

1. Write down **what major events happened right before and right after this scene**, and then confirm that **neither of them will be filmed**.
2. Find the **sole camera position** for this scene: 6-12 meters away, seated eye-level, preferably in an adjoining room, shooting through a doorframe.
3. List what is continuously happening in the **foreground, midground, and background** of the frame; all three layers must have content before rolling.
4. Write down the **real duration** of this scene, then decide which continuous 1-3 minutes of it to shoot, with **no time compression**.
5. Delete all close-ups and shot-reverse-shots; ensure relationships remain readable to the audience without close-ups.
6. Turn off all artificial fill lights, keeping only natural light from doors and windows and practicals on location, accepting human faces in shadow.
7. Record **at least 60 seconds of a complete live room tone bed**, ensuring not a single second of the film is truly silent.
8. After the characters leave the frame, **let the camera continue filming the empty room for 8-20 seconds**.

## VI. Integration with Other Layers

- **Takeover**: Sole camera position and distance discipline, no close-ups / no shot-reverse-shots, real-time duration, action in all three layers, room tone bed, omission-style cut points.
- **Maintain Film Defaults**: Lighting can draw from `CAMERA-LIGHT`'s "active practical light" or "window natural light"; seating and blocking belong to `BLOCKING`; emotional arcs belong to `EMOTION`.
- **Hard Constraints**: Do not write focal length numbers in the main text; "6-12 meters away" must be written as "the camera is in one room, looking at people in another room across a doorframe."

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Complete Edition (omniailabx.com) — Unauthorized copying, dissemination, or secondary distribution is prohibited.
