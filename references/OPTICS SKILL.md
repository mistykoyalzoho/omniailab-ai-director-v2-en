---
name: omniailab-optics
description: Optics layer — field-of-view anchors, a content-driven lens decision tree, content–FOV alignment, and lens consistency across multiple shots.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repository: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Optics Layer (FOV anchors · lens decision tree · multi-shot consistency)

**Core insight**: video models respond far better to **observable lens results** than to **camera metadata**. Do not use millimeters, aperture, ISO, lens brands or vintage lens models as the primary means of control.

> **Relationship to the film-art knowledge layer**: this layer governs **choosing lens sets by observable results** (FOV anchors, lens decision tree, multi-shot consistency). **What shot size and angle mean narratively** — shot size expresses the relationship between filmmaker and audience, angle determines power and emotion, point of view determines whom the audience identifies with, a change in composition = a change in relationship — comes from `FILM-ART SKILL.md`; see `film-art/04-visual-language.md`. **For lens selection and consistency, this layer is authoritative; for narrative meaning and relationship-line constraints, the film-art layer is authoritative.**

## Role and boundaries within this pipeline

- **It governs only "how this lens is described"**, not what is in the frame: content belongs to `ACTING` / `EMOTION` / `BLOCKING` / `COMBAT`, visual style to `STYLE` / `AESTHETICS`, block order to `PROMPT-DOCTRINE`.
- **It does not override P1.** The film-wide lens family is locked in P1; this layer's angle choices **must fall within the lens family locked in P1** and may not introduce new lenses on their own.
- **How to use the degrees (important boundary)**: field of view is an **internal tool for selection and alignment**, and also the way to fill a platform's lens/FOV field; **what goes into the prompt body is the "observable lens result"** (see Sections 4 and 5). If the platform has no such field, the angle and the result may both be written into the body, but **the same film must keep a single convention**.
- **Working with "baking the optics into the still"**: the stability of the lens character is carried by the plate / first frame (see Section 3.1 of `PROMPT-DOCTRINE SKILL.md`); this layer is responsible for **choosing the right lens shot by shot and keeping it from drifting across shots**.
- **Division of labor with `CAMERA-LIGHT SKILL.md`**: this layer governs field of view, lens family and no drift across shots; selection and injection of the **camera package** (sensor format tier · lens character · focal length · aperture · movement) and the **lighting scheme** belong to that layer. If unsure what a certain kind of film / scene / character should get, first consult its staging lookup table `examples/camera-light/blocking-reverse-lookup.md`.
- **It is not counted as a separate sub-skill.**

## When to call it · how to call it

| When | How to use it |
|---|---|
| **P1 locking the lens family** | Use the anchors and decision tree in Section 2 to set 2–3 lens characters for the whole film (e.g. "84° for environment, 29° for dialogue, 8° for observation"), and write them into the "Film-wide style lock" |
| **P4 producing first frames** | Shot by shot, choose an angle by content type → take the matching language block from Section 4 → place it in the optics slot of the first-frame prompt |
| **P5 writing video prompts** | Carry one line of lens character (observable result) per shot; for multiple shots (including inserts/cut-ins), you must write Section 6's **multi-shot lens consistency** statement and anti-drift lock |
| **The frame shows a "wide-angle feel / telephoto feel" but keeps drifting** | First check against Section 3 whether **incompatible content categories have been mixed in the same shot beat** — this is the number one cause of lens drift |

## 1. General principles

**Prefer these for controlling the lens**: diagonal field of view (degrees) · physical distance between camera and subject · visible optical results · alignment of content and field of view.

**Do not use these as the primary control**: `85mm` / `35mm` / `f/1.4` / `ISO 800` / manufacturers' lens models.

## 2. FOV anchors and lens decision tree

**Seven anchors: `8° · 18° · 29° · 47° · 84° · 107°`** (plus `135°` reserved for extreme environmental immersion, used only when the entire segment is environmental action).

**Silently choose the lens by content type (finish choosing before writing the prompt):**

| Content type | What to choose |
|---|---|
| A close face, with the environment visible | **84°** intimate wide |
| Medium portrait | **29°** short-tele portrait |
| Tight emotional close-up | **18°** classic telephoto |
| Hidden observation from a distance | **8°** super-telephoto observation + foreground occlusion |
| Naturalistic documentary action | **47°** normal perspective |
| Wide environmental action | **84°** classic wide |
| Large-scale environmental geography | **107°** wide rectilinear |
| Extreme environmental immersion | **135°** wide environmental grammar (**only when the entire segment is environmental action**) |
| Standard detail | **29°** or **18°** |
| Detail within a wide environment | Use a dedicated technique only when truly necessary |
| Sports broadcast / covert surveillance / wildlife observation | **8°** super-telephoto observation |
| Compressed, surveillance-style portrait | **18°** or **8°** + foreground occlusion + atmospheric haze |

**Do not mix macro detail and wide environmental action within one shot beat**, unless using a named dedicated technique.

## 3. Content–FOV alignment rules (preventing lens drift)

- **Wide angle works when**: the content is environmental, spatial, physical, immersive, or the body is close to the camera.
- **Telephoto works when**: the content is portrait, observational, isolated, compressed, or a distant gaze.
- **Macro / detail is its own insert beat.**

**Iron rule: never mix incompatible content categories within the same shot beat.** Cramming "facial portrait + large environmental geography + micro detail" into one beat causes **lens drift**. If a scene needs different content categories, use **controlled cut-ins** and assign each shot its own lens character.

## 4. Angle language blocks (copy as whole blocks)

Place these in the optics/camera slot of the prompt.

**47° normal perspective**

```text
47° diagonal field of view, normal-perspective lens character, camera 3–5 meters from the subject, natural human-eye perspective.
No perceptible distortion, natural facial and body proportions, comfortable depth of field, background readable but not exaggerated, classic solid cinematic framing.
```

**84° classic wide**

```text
84° diagonal field of view, classic wide-angle lens character, camera 1–1.5 meters from the subject, slightly low angle if needed.
Strong but natural perspective expansion from the wide angle, foreground body volume larger and closer than natural,
environment stays visible to the edges of the frame, spatial context readable in depth, architectural straight lines stay straight, no fisheye bending.
```

**107° wide rectilinear**

```text
107° diagonal field of view, wide rectilinear lens character, camera 0.5–0.8 meters from the foreground subject.
The nearest foreground objects become huge, the surrounding environment spreads out toward all four edges,
deep focus across the full frame, straight lines stay straight, slight chromatic aberration at the frame edges, no vignetting, no fisheye bulge.
```

**29° short-tele portrait**

```text
29° diagonal field of view, short-tele portrait lens character, camera 4–6 meters from the subject.
Tight framing achieved through focal length, not physical closeness.
Subject sharp, background beginning to compress in close behind the subject, flattering and stable facial proportions,
background melting into smooth, soft bokeh, the subject popping clearly out of the environment.
```

**18° classic telephoto**

```text
18° diagonal field of view, classic telephoto lens character, camera 6–8 meters from the subject.
Strong background compression, distant elements stacked closer behind the subject,
extremely shallow focus keeping only the eyes and key facial features sharp, foreground and background both dissolving into soft bokeh, the image feels observed from afar.
```

**8° super-telephoto observation**

```text
8° diagonal field of view, super-telephoto observation lens character, camera 20–25 meters from the subject.
Extreme background compression, the background flattened into soft blocks of color, only the subject sharp, everything else dissolving into smooth bokeh.
The image feels like long-range covert photography, a wildlife documentary or a sports broadcast.
Foreground occlusion is required: blurred foreground objects fill the lower 30%–45% of the frame, forming large dark bokeh shapes that frame the subject from a distance.
```

## 5. Visual result stack (include enough observable phrases)

**For any telephoto shot, include at least 4 of these**: background fully melted into soft warm color blocks · sharp focus on the subject · only the subject sharp, everything else soft · smooth bokeh spreading behind the subject · background flattened into a single plane behind the subject · subject popping sharply off the dissolved background · tight framing through focal length, not physical closeness · camera physically far from the subject · atmospheric haze hanging between camera and subject · foreground occlusion framing the subject in soft dark bokeh.

**For any wide-angle shot, include at least 3 of these**: foreground body volume larger than natural · environment visible all around the subject · deep focus across the full frame · straight lines stay straight · spatial context visible to the edges of the frame · camera physically close to the subject · immersive close-range perspective · no telephoto compression · no smooth portrait bokeh unless explicitly requested.

## 6. Multi-shot lens consistency (including cut-ins)

**Same-lens multi-shot** (several shots within one lens character):

```text
All shots in this segment are X°. Non-negotiable.
Each shot begins with "Lens lock: this shot = X°".
Each shot ends with "Lens check: X° held, no drift".
```

**Mixed-lens multi-shot**: each shot gets its own lens character **only when the content type changes**. **Use only hard cuts between different lens characters.** No smooth field-of-view transitions, no random drift within a single shot, no changing lens character without a new shot beginning.

**Every cut-in must carry over**: characters present · location geography · screen direction · eyeline targets · body orientation · lighting direction · prop state · wound state · continuity of blood / snow / dirt / sweat / water / fire / smoke · world physics.

### Anti-drift locks (use as needed)

**Telephoto**:

```text
No part of this shot becomes wide or normal-lens coverage. Wider framing comes from the camera backing further away
while keeping the same telephoto reach, not from changing lenses. The background stays compressed and dissolved in every frame.
```

**Wide**:

```text
No part of this shot becomes telephoto portrait coverage. The environment is always visible around the subject,
the camera always stays physically close, and the image keeps wide-angle spatial expansion with readable depth context.
```

**Normal**:

```text
No extreme wide-angle distortion, no telephoto compression. The image stays natural, solid and human-eye neutral.
```

## 7. Optics anti-patterns (don't write these)

Don't write: extreme / ultra-wide lens · "wide-angle lens" as a lens instruction · "establishing shot" as a lens instruction · zoom out + wide angle · tight wide-angle framing · aperture / ISO / lens-manufacturer metadata as the primary control · stacked compound camera moves in one shot · incompatible content categories mixed in one beat · purely negative lens control.

## 8. Pre-delivery QC

- [ ] Has every shot had its angle chosen by **content type**, falling within the **lens family locked in P1**?
- [ ] No incompatible content categories mixed within the same shot beat?
- [ ] Telephoto shots carry at least **4** observable result phrases; wide shots at least **3**?
- [ ] The body contains no millimeters / aperture / ISO / lens-manufacturer models as the primary control?
- [ ] When the same lens character appears across several shots, is a **lens consistency statement** written?
- [ ] When the lens character needs to change, is it **hard cut only where the content type changes**, with no smooth transitions or random drift?
- [ ] Does every cut-in carry over the twelve continuity items one by one?

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Copying, distribution or redistribution without authorization is prohibited.
