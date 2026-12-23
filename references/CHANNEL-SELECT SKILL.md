---
name: omniailab-channel-select
description: Channel Selection Layer — the same promo / product film / launch video / feature demo has two production channels: the Generation Channel (MiniMax H3–generated footage on the OmniAiLab canvas) and the Code-Render Channel (real UI screenshots + frame-by-frame code rendering). At three checkpoints — format lock, after asset verification, and when the user changes course — this layer delivers a one-line call with its rationale, helps the creator pick the right channel, and handles hybrids and hand-offs between the two. Triggers: which channel, generation or code, how to make a product film, how to make a feature demo, TV promo, channel branding, station ident, big-screen loop, can the UI be reproduced exactly.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open-source repo: https://github.com/tomatoparkdao/omniailab-ai-director
Manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Channel Selection Layer (Pick the Right Production Channel First, Then Talk Execution)

**The same film can be built in two completely different ways.** Picking wrong isn't "slightly off" — **the whole film is wasted**. The Generation Channel cannot produce "a pixel-perfect product UI," and code rendering cannot produce "real people and natural locations."

This layer does exactly one thing: **at the right moment, give a one-line call with its rationale so the creator picks the right channel**. It doesn't alter the main pipeline or how any layer works; once the call is made, it immediately hands context to `PROMO SKILL.md` (Generation Channel) or `MOTION-STUDIO SKILL.md` (Code-Render Channel).

## 1. What the Two Channels Are

| | **Generation Channel** | **Code-Render Channel** |
|---|---|---|
| Entry layer | `PROMO SKILL.md` (14 commercial short-film directions) | `MOTION-STUDIO SKILL.md` |
| Where the image comes from | The model generates it from prompts | **Real page screenshots / screen recordings** + frame-by-frame code rendering |
| Where it's output | **OmniAiLab canvas**, with **MiniMax H3** selected | Frame-by-frame rendering (engineered); can export a CapCut project for hand-back |
| Strengths | Real people, real locations, atmosphere, materials and light, imaginative imagery | Exact reproduction of UI and layout, real data, frame-accurate camera moves and beat sync |
| Weaknesses | On-screen text and numbers are unstable; precise layouts are impossible | Can't create real people or live-action locations; useless without real UI assets |
| Iteration | Edit the prompt and regenerate (stochastic) | Edit the code and re-render (deterministic, reproducible) |
| Cost profile | Billed per generation | High upfront build cost, **cheap revisions** |
| Licensing note | — | Render engine is **free for individuals and small teams; company use may require payment** |
| Typical deliverable | Finished films from 15 seconds to several minutes | 15–90 second shorts + **an editable project** |

The two channels **aren't substitutes; they run in parallel**, and they can **hand off to each other** (see Section 6).

## 2. Five Criteria (Check in Order; Stop at the First One That Decides)

### Criterion 1 | What is the hero of the frame? (The most decisive — this alone settles most cases)

- **Real people, real locations, nature, animals, emotion and atmosphere** → **Generation Channel**
- **Product UI, data, typography and layout, geometric graphics, logo animation** → **Code-Render Channel**

### Criterion 2 | Does it need to be pixel-perfect?

- Yes: pixel-level UI reproduction, word-for-word accurate text, numbers that must be real, strict layout alignment → **Code Render**
- No: the right atmosphere and feel are enough → **Generation**

### Criterion 3 | Do you have real UI assets?

- **Yes** (web / app / admin panel / mini-program / desktop — something you can screenshot or screen-record) → Code Render is **viable**
- **No** (the product isn't built yet; there's only a concept) → **Code Render is ruled out outright**; fall back to the Generation Channel

### Criterion 4 | Do you need frame-accurate camera moves and beat sync?

- Yes (hitting beats, holds, speed ramps, synchronized multi-element entrances, frame-locked transitions) → **Code Render**
- No (natural motion — a bit of randomness actually looks better) → **Generation**

### Criterion 5 | Runtime and placement?

- **15–90 seconds**, for websites / app stores / launch events / big screens / social feeds → Code Render's home turf
- **15 seconds to several minutes**, for TV / cinema / social brand campaigns → Generation's home turf
- **Over 3 minutes, or long-form series content** → frame-by-frame cost scales linearly with length, so **lead with Generation**

> **Order of evaluation**: stop if Criterion 1 decides it. Criteria 2–5 are for **confirming and correcting**; the moment **Criterion 3 fails** (no real UI assets), Code Render is out immediately, no matter how well the other criteria fit.

## 3. When to Raise It (Three Checkpoints; Stay Silent Otherwise)

| Checkpoint | When | What to do | Weight |
|---|---|---|---|
| **A Format lock** | When the user says "promo / product film / launch video / feature demo / ad / TV spot" (`ONBOARDING SKILL.md` routing, `SKILL.md` Step 0) | **State a leaning in one line + one line of rationale**; don't elaborate, don't lay out a comparison table | Light |
| **B After asset verification** | After assets and text are verified, **before entering P4 first frame** | Formally confirm once using the five criteria; **the channel is locked here** | **Mandatory** |
| **C User changes course** | Whenever the user says "this text won't change," "can we use real people," "can it be more precise," "can we save money" | Re-evaluate immediately and explain the cost of switching channels | Anytime |

**When NOT to raise it** (avoid noise):

- The user **has already stated** which channel → just go, don't ask;
- The film **obviously has only one path** (pure narrative drama, pure live-action documentary, pure 2D animation) → this layer stays out;
- **Past P4 and the user hasn't objected** → don't reopen the decision on your own.

> **Why not lock it at Checkpoint A**: at format lock you usually don't yet know "whether real UI assets exist, or whether on-screen text must be word-for-word accurate" — asking is pointless. **A only states a leaning; B makes the call.**

## 4. How to Ask (Scripts — Use Verbatim)

**Checkpoint A | State a leaning (this is a call, not a question)**

```text
Here's my read on the route first (correct me if I'm wrong):

I'm leaning toward the "<channel name>" for this film — because <one-line reason>.
The difference with the other route: <one line on what it's good at>.

Let's lock the specs first; once assets are verified and before storyboarding, we'll finalize which route to take.
```

**Checkpoint B | Decisive confirmation (the only formal ask)**

```text
Assets are verified. Let's lock the channel before storyboarding (once locked, it won't change):

① Generation Channel (OmniAiLab canvas · MiniMax H3)
   Footage is generated by the model: suited to real people, real locations, atmosphere and materials.
   Trade-off: on-screen text and numbers are unstable; precise layouts are impossible.

② Code-Render Channel
   Footage comes from real product UI screenshots, rendered frame by frame in code: the UI is reproduced pixel-perfect,
   text and data are exact, camera moves and beat sync are controllable, and an editable project can be handed back.
   Trade-off: you need to provide a real UI that can be screenshotted; company use of the render engine may require payment.

For this film, I recommend ①/② — <reason>.

Which one? You can also say "both": concept shots go through Generation, UI shots through Code Render,
and everything is composited on a single timeline at the end.
```

**Checkpoint C | When the user changes course**

```text
The point you just raised is exactly the dividing line between the two channels.

<symptom> (e.g. "these few characters keep changing," "the UI can't be reproduced") can't be done in the Generation Channel —
for precision, we'd need to switch to the Code-Render Channel: real UI screenshots, rendered frame by frame in code.
The cost is <cost> (you'd need to provide a real UI to screenshot / longer build time / render-engine licensing).

Switch, or finish the current route first?
```

**When the user says "you decide"**: decide by the five criteria, then **state the rationale** — don't execute silently.

## 5. Full Use-Case Table (Don't Miss Any)

Grouped into four categories by **the hero of the frame**. Find your use case and follow that category's leaning.

### Category A | People as the subject (real people, performance, emotion, everyday life) → Generation Channel

| Use case | Common names |
|---|---|
| Corporate image / brand story | Corporate promo, brand image film, brand story film, customer case film |
| Narrative advertising | TV commercial, narrative ad, brand hero film, campaign series |
| Influencer / seeding / talking head | KOC, reviews, unboxing, user testimonials, expert talks, hands-on demos |
| PSA / city / cultural tourism | Public service announcement, city promo, tourism promo, government film |
| Recruiting / employer brand | Recruitment film, employer brand film, employee stories |
| Show / series trailers | Show promo, series trailer, reality-show opening |
| Feature / documentary style | Feature documentary, profile piece, documentary short |

### Category B | Objects as the subject (physical product, materials, light) → Generation Channel (Code Render can handle packaging segments)

| Use case | Common names |
|---|---|
| Product ads / FMCG & beauty | Product TVC, 15-second spot, food & beverage, fragrance & cosmetics |
| Material and lighting showcases | Glass, metal, liquid feel, micro textures |
| New product launch hero film | Launch-event key visual film, new product film |

### Category C | Screens as the subject (UI, data, text, graphics) → Code-Render Channel

| Use case | Common names |
|---|---|
| Software / SaaS launch | App launch, mini-program launch, product launch video, website hero video |
| Feature demos / tutorials | Feature demo, workflow walkthrough, getting-started tutorial, SaaS UI animation |
| Data visualization | Annual report film, earnings film, data briefing, business review, big-screen data animation |
| Type and layout packaging | Motion graphics, kinetic typography, logo animation, title sequences, station idents |
| TV packaging / big screens | Program branding, channel ident, gala LED visuals, trade-show loops, backdrop screens |
| E-commerce visuals | Main-image video, product-detail video, selling-point cards |

### Category D | Hybrid (people + screens) → Hand-off (see Section 6)

| Use case | Division of labor |
|---|---|
| Franchise / investment promotion | Brand and store atmosphere → Generation; data and policy pages → Code Render |
| Launch event opener | Brand emotional build-up → Generation; product and feature segments → Code Render |
| Corporate annual report / year-in-review film | Employees and on-site operations → Generation; business data and layouts → Code Render |
| Education / courses | Instructor and real locations → Generation; concept animations / worked-problem whiteboards → Code Render |

### TV Promos, Separately

**"TV promo" isn't a channel; it's an umbrella term for a bunch of film types** — figure out which one first, then choose:

| What kind of TV piece | Leaning |
|---|---|
| Channel ident / station logo animation, program branding, title sequences | **Code Render** (type and layout must be exact) |
| Show trailers / series promos / gala promos | **Generation** (real people, show footage) |
| TV commercial (TVC) | **Generation** |
| PSA / city image film | **Generation** |
| Big-screen / LED visuals, trade-show loops | **Code Render** |
| Gala / competition visual packaging | **Hybrid** (emotional segments generated, layout segments code-rendered) |

## 6. Hybrids and Hand-offs (Most Often Overlooked — and Often the Right Answer)

**"Both" is often the optimal answer**, but the division of labor must be spelled out, or you end up with two styles crudely spliced together.

**Division boundary (one-line rule of thumb)**: **Real people and physical things in motion go through Generation; everything on a screen goes through Code Render.**

- **Generated segments**: concept shots, character shots, location and atmosphere shots → `PROMO SKILL.md`
- **Code-rendered segments**: product UI, data charts, typography and layout, logo animation, transition packaging → `MOTION-STUDIO SKILL.md`
- **Three things that must be unified**: one composited timeline, one set of beat sync points, one sound-effects tone
- **Visuals must share a source**: colors and fonts in code-rendered segments **come from the brand's own design system** (see `MOTION-STUDIO SKILL.md` Section 4); generated segments use **the same color-constitution sentence** in their prompts (see `PROMPT-DOCTRINE SKILL.md`)

**Which goes first**: lock the **style of the generated segments first (P1)**; code-rendered segments start from the same set of tokens. **Reverse the order and the code segments "grow a separate skin"** — this is the most common failure point in hybrid films.

## 7. Efficiency and Human-Centered Principles (Hard Rules)

1. **Make the call first, then give options** — don't throw a comparison table at the creator and make them choose; say which way you lean and why.
2. **Ask only once per checkpoint** — once the user answers, move on; don't reconfirm. Repeated asking stalls the whole pipeline.
3. **State the cost** — each route has its own cost (Generation can't fix text; Code Render needs real assets and company licensing may cost money); mention it when you make the call.
4. **Don't wait for the user to understand** — creators don't know there are two routes; explaining it is our job. **They shouldn't have to learn it first to get the right answer.**
5. **When information is missing, ask only what's essential** — ask only two things: "is there a real UI that can be screenshotted" and "must the on-screen text be word-for-word accurate"; judge the rest yourself by the criteria.
6. **Once chosen, it's locked** — after P4 first frame, don't reopen the decision on your own; a switch must come from the creator, with the rework scope spelled out.
7. **Re-evaluate the moment they change course** — when the creator says "it won't change," "that's not right," "can we do it another way," **re-evaluate the channel immediately**; don't stubbornly push on.
8. **Don't recommend something just because a template exists** — Code Render has ready-made projects, but if the film type is wrong, say no clearly.

## 8. Pre-Delivery Self-Check

- [ ] The channel call **has grounds** (you can name which criterion it hit), not gut feeling;
- [ ] The call happened **after asset verification and before P4**, with **a real pause** at least once;
- [ ] When making the call, **the rationale and cost were stated**, not just the conclusion;
- [ ] For **hybrid** films, the division of labor **is written into the storyboard** (which shot goes through which channel);
- [ ] Code-rendered segments **did not invent a separate "promo skin"**; colors and fonts come from the brand design system;
- [ ] If the channel was switched midway, **the rework scope has been explained**;
- [ ] The render-engine licensing note (company use may require payment) was not withheld from the creator.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, distribution, or redistribution is prohibited.
