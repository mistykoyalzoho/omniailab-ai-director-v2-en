---
name: omniailab-acting
description: Acting sub-skill: translate abstract emotion into behavior the camera can capture (objectives/obstacles/tactics/beats/listening/physical tasks). Produce master character-performance profiles and shot-specific acting passages, with an appendix on performance tasks.
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Acting system

> **Relationship to the film-art knowledge layer**: This layer governs **writing performance passages** (prompts: objectives/obstacles/tactics/beats/listening/subtext/body and voice). **Directing actors**—qualifying action verbs with adverbs instead of prescribing emotions, combining given circumstances with action, working with two layers of subtext, and casting actors who already possess the required quality—comes from `FILM-ART SKILL.md`; see `film-art/03-acting-direction.md` and `film-art/02-characters-and-casting.md`. **Use this layer for prompt construction and the film-art layer for actor direction and casting decisions.** Clarify the scene through the film-art layer first, then translate that direction into a performance passage here.

## AI video-generated character performance (Seedance 2.5)

Use this document when creating cinematic AI video and writing
**character performances** into generation prompts. Study it closely,
then apply it whenever you write, review, or revise the performance layer of a video-generation prompt.
The format is model-agnostic: regardless of the user's
prompt template, place the performance material in its
Action / Character Behavior / Performance section.

**The central axiom: acting is behavior under pressure,
not a display of emotion.** A character wants something, encounters
resistance, and acts to get it. Emotion emerges from that struggle; it is never
something to prescribe directly. The following sections develop this principle.

---

# Part One - Craft: What is good acting?

## 1. Definition

Acting is truthful behavior under imaginary circumstances (Meisner). It is not
a display of emotion, a recital of lines, or an "expressive face." The person on screen
wants something, encounters resistance, and takes action to get
what they want.

| Poor acting | Good acting |
|---|---|
| Displaying emotion ("I'm angry") | Pursuing an objective ("I'll make you return my money")—anger emerges naturally |
| Waiting for a cue | Listening and responding to the scene partner every second |
| Illustrating words with the body (gestures = words) | Giving the body an independent life that sometimes contradicts the words |
| All lines use the same rhythm and intonation| The rhythm changes with every change of strategy|
| Switching emotion on for a line and off when it ends | Sustaining a continuous state: every line has a life before and after it |
| The face is "acting" - raising eyebrows, making faces| The face is thinking - thoughts can be read in the eyes before the words are spoken|

## 2. The five pillars of every scene

Every character in every scene can be broken down into five elements. Even if one is missing,
the performance falls apart.

**2.1 Objective.** What does the character want, here and now in this scene, from a
specific person? Always use verbs directed at the scene partner: "make him confess,"
"beg for another week," "convince her I'm not afraid." Never prescribe a state
("angry," "guilty"): a state cannot be played directly. Behind the scene objective
lies a superobjective: what the character wants throughout the story.
Each scene objective is a step toward it.

**2.2 Obstacles and stakes.** What's stopping them from getting it - external barriers
(Another character wants the opposite outcome; witnesses are in the room; distance
only two hours remain before the deadline) or internal obstacles (pride prevents begging; they do not believe
their own words). Stakes determine tension: the greater the cost of failure, the tighter the scene.
Always answer "What happens if I don't get what I want?" - The answer must be
something the character fears.

**2.3 Tactics.** The specific means of pursuing the objective at this moment.
Tactics take action verbs: pressure, flatter, humiliate, plead,
provoke, bargain, threaten, stall. When one tactic fails, a living
person changes it. A lifeless performance uses one tactic for the entire scene.

**2.4 Beat.** A beat is the smallest unit of dramatic action: a span in which
A character wants something and pursues it in one way. A beat ends when:
the objective is achieved, a tactic fails, new information arrives,
or the balance of power shifts. **Every beat change must be
visible in behavior**: a pause, a change of posture or speaking pace, a shift of gaze.
A strong scene has 2–4 beat changes; if
behavior never changes, the scene falls flat.

**2.5 Subtext.** The difference between what a character thinks and wants and
what they say aloud. Subtext leaks out when a character delivers false lines
while pursuing a genuine objective. Useful signals include:
questions that are not genuine questions; repetition
(asking the same thing repeatedly - not trusting the answer); suddenly changing the subject;
joking at an inappropriate moment (a shield against vulnerability); excessively
brief replies ("Fine." "Of course."—a door closing).

## 3. Listening and responding - the main test of quality

Acting lives between the lines. Observable signs of
genuine listening to include in a scene:

1. **The reaction starts before the partner finishes speaking.** People grasp the
   point mid-sentence; their face and body already answer. Waiting blankly until
   the partner finishes and only then "switching on" produces lifeless acting.
2. **Thought precedes speech.** Before answering a difficult question, a person takes a
   tiny pause: we see them deciding what to say. Giving
   immediate, evenly paced answers = lifeless recitation.
3. **The moment of assessment.** When something important happens (news,
   a threat, an insult), the character needs time to absorb it—from less than
   a second to a prolonged pause. Cinema lives in these
   close-ups of assessment: a face, an unfocused gaze, a world thrown off balance.
4. **Being affected by the partner.** Rhythm, volume, and energy
   change in response: if the partner shouts, shout back
   or answer with deliberate quiet—but respond rather than continuing unaffected.

## 4. Body: The physical life of the character

**4.1 Physical state precedes mental state.** Before the first line, the body tells the story.
Set the following parameters for each role:

- **Center of gravity:** High (chest, chin—confidence, aggression, status)
  or low (shoulders, hunched back - tiredness, fear, submission).
- **Tempo:** Fast/disordered (nervous, stimulant-like energy) or slow/restrained
  (Control, threat - the most dangerous people move the least).
- **Openness:** Shoulders squared, palms open, versus arms crossed, lowered
  Head, closed posture.
- **Breathing:** Shallow and rapid (panic), or deep and slow (control). Breathing is
  the most honest indicator of state; tense breathing = tense
  performance. Voice and physiology must agree: someone who has just been running cannot
  speak with a steady voice.

**4.2 Business—a physical task.** A character should almost always have something
to do: repair an engine, count money,
cook, or polish a glass while talking. Business removes artificial
theatricality by giving the hands a real task, creates scene rhythm by filling
pauses with action, and generates subtext: the way someone counts money can say more
than their words. **The interrupted-action rule:** The strongest accent
comes when the character stops the task. If a line makes someone stop slicing bread,
that line becomes an event. Use the interruption as punctuation.

**4.3 Interpersonal distance – using distance as drama.** The distance between characters is
Visual diagram of their relationship: Intimacy zone (within 0.5 m) - love or
Violence, intrusion without invitation is violation, threats whispered 10 cm away from the face,
Scarier than shouting across the room; personal zone (0.5 – 1.2 m) – trust;
the social zone (1.2–3.5 m)—business, caution; the public zone (3.5+ m)—distance,
hierarchy. A scene's drama often comes down to distance: who closes the gap,
who widens it, and who freezes. **A change in distance = a beat change.**

**4.4 Status—the invisible hierarchy.** Status is expressed through behavior, not through
identity. High status: a still head, slow movement, sustained eye contact, pauses
before answering, taking up space, touching others' belongings. Low
status: fidgeting, frequent self-touching (face, hair), broken speech,
laughter that fills silence, seeking permission with the eyes. The most compelling moments
are **status ruptures**: a boss reveals fear for a second;
a subordinate suddenly stops smiling. A powerful scene can
begin in high status and collapse, or begin in low status and reverse the balance.

## 5. Words: How does a good performance sound?

- Deliver the rhythm written into the text precisely; fast ≠ unclear.
- Overlapping dialogue is natural (one line catches the end of another), but key words
  must remain intelligible.
- **Volume Contrast: The scariest words are spoken the softest.**
  Shouting is the currency of the weak; a character who controls the room
  Will lower the volume so everyone can lean in and listen.
- A pause must contain an event:
  assessment, a decision, or a refusal to answer. Otherwise it is empty.
- Natural speech contains interruptions, half-swallowed words, repetitions,
  and unfinished phrases. Perfectly formed sentences destroy street-level authenticity.

---

# Part 2 - Writing a Performance: Prompt Structure

## 6. Character Performance Master File

Each recurring character needs a master profile: the lasting
source of truth for their performance. Write it once, then adapt it for each scene (see
Section 8). Target length: **150–220 words in one coherent paragraph**, entirely in
English, with every detail observable and filmable.

**Template (block order fixed):**

```
Character performance by [NAME]. [Age, build, physical structure, posture—the body as an
archive of lived experience]. [One clause identifying the psychological engine:
the inner drive behind the physical behavior]. Voice profile: [pitch/timbre,
accent/origin, speaking pace and delivery, and how the voice
breaks or changes under emotion]. Key physical habits and tics: [signature tics and their
triggers; stress tics and their triggers; masking behavior—what they do
to conceal their feelings; the facial mask and the precise conditions under which it
cracks]. Gait: [a named, specific walk that builds character,
including weight, rhythm, and foot placement]. However, when [emotional
trigger], [change in posture, gait, and expression].
[Optional: the one person, animal, or object that makes
the face genuinely soften].
```

**Writing rules for each block:**

1. **Write only observable behavior.** Give every inner state a physical sign.
   Instead of "he is nervous," describe a trembling lower lip, a hard
   swallow, a long open-mouthed inhalation, and a sharp exhalation
   through pursed lips.
2. **Give every tic a trigger.** Instead of "he cracks his knuckles," write "he cracks his
   knuckles during casual conversation to project confidence." Format:
   [tic] + [when/why]. Without a trigger, a tic is decoration; with a
   trigger, it becomes dramaturgy.
3. **Name the gait.** A memorable, self-created name within quotation marks can anchor
   Biomechanics: "Power Step", "Peacock Strut", "Gallery Step",
   "Battering ram stride", "Dreadnought stride". Then expand it: weight,
   The stride, how the torso and arms move, how the head moves.
4. **Build both the mask and its crack.** The most cinematic device in a profile
   is a conditional shift: an outward appearance and the exact
   trigger that breaks it. Rejection collapses a swaggering posture into
   a childlike hunch; mentioning family exposes a flash of panicked helplessness
   on a loudmouth's face; severe restraint around one particular person
   melts into a radiant smile. **Every profile
   must include at least one "However, when X..." clause.** A character
   living two truths at once marks the difference between a puppet and
   a person.
5. **Choose one soft spot.** Where appropriate, name exactly one
   person, animal, or object that genuinely softens the character's face.
   One - not two. This gives humanity without diminishing the character.
6. **Omit wardrobe.** Clothing belongs in the scene/styling block of the prompt,
   never in the performance profile. The profile must survive any
   costume change.
7. **Omit camera and color directions.** Performance covers acting, expression, voice, and
   movement. Camera, grading, and lighting belong elsewhere in the prompt.
8. **Let the body carry the backstory.** Choose age, build, and posture to
   tell a history: a physique "worn by past struggles," shoulders
   "permanently braced," a posture "overcorrected to project authority."
   The body is an archive – career, old injuries and self-image must
   remain legible in it.

## 7. Living eyes—required in every profile and scene

Lifeless eyes are the clearest giveaway in AI-generated acting. Give every
character continuous, naturalistic eye behavior:

- **Microsaccades and gaze shifts** track the person or object receiving attention;
  the eyes keep working—glancing away to think, checking a
  detail, then returning. They never lock mechanically onto one point.
- **Natural blink rate and texture** reflect the character's state: rapid clusters under stress;
  slow, calm eyelids when in control; a blink followed by
  an unfocused gaze during a moment of dissociation.
- **Lively catchlights** make the eyes look moist, luminous, and alive.
- **Controlled stillness is an active choice.** If the character's baseline is
  an almost unblinking, predatory calm, make blinks rare, slow, and
  deliberate—a decision rather than a freeze—while the gaze continues
  to move slowly and purposefully.
- **The eyes lead thought.** They reach the target before the head
  turns. Thought becomes visible in the eyes before words emerge.
- **Eye behavior responds to beat changes:** When a beat shifts,
  blink rate, gaze stability, and the warmth of the eyes shift with it.

## 8. Scene adaptation—rewrite the master profile; never paste it unchanged

The master profile defines who the character is. For each scene, rewrite it into
the present moment:

1. **Write only for characters present.** Include performance passages only for
   characters visible in the shot. No character on screen → no performance passage.
2. **Preserve the constant core.** Identity, voice profile, signature tics, eye
   behavior, and emotional throughline remain consistent across scenes. This
   maintains continuity across cuts. Never contradict the
   master profile.
3. **Recast the behavior for this scene.** Select, emphasize, modify, or omit
   Specific behavior to suit the posture in the scene (sitting/standing/
   running/hiding), action, beats, emotional state, and time of day.
4. **Translate behavior rather than deleting it.** When the scene physically prevents a habitual action,
   give it another outlet: if a restless pacer slumps on a sofa,
   the same nervous energy moves into small rocking motions,
   flicking wrists, or tearing paper. The energy remains; its outlet
   changes.
5. **Use one coherent paragraph.** Integrate the adaptation into
   prose that matches the character's performance register—no bullets, headings, or "adjustments" lines inside the prompt.
6. If your process uses asset references,**Begin by writing a reference tag for the character**,
   So that the model binds the performance to the correct person.

## 9. Voice—a fixed identity, never adapted by scene

Rewrite performance for each scene; **keep the voice locked**. Every character has one
voice prompt that defines their permanent vocal identity. When the character has
spoken dialogue, paste that voice prompt verbatim into
the prompt's audio/voice field. Never alter it for a scene. If the character appears but
does not speak, omit it.

**Voice-prompt formula (1–2 quoted sentences):**

```
"A [age]-year-old [origin/accent description]. [Timbre and register];
[speaking pace and delivery]; [emotional qualities and how they
change under pressure]."
```

The voice profile within a performance passage describes dramatic delivery
(changes in pace, register breaks, whispers); the voice prompt in the audio field
locks the vocal identity itself. Keep the two consistent.

## 10. Write states, not the process of becoming

Video-generation models handle states more reliably than transitions into them. Describe
The character is already in action—throwing, punching, pacing,
arguing—rather than the steps leading there ("reaches into a bag,
takes it out, winds up" breaks down; "throwing, arm extended" works). Link
states beat by beat instead of narrating a continuous process.

## 11. Ensemble scenes and space

- **Group reactions travel in waves and are never synchronized.** A person understands first
  the joke; the next gets it half a beat later; a third never understands.
  Identical simultaneous reactions feel false, unless deliberately
  choreographed comic synchronization is the point.
- **Reactions are more valuable than actions.** After each event,
  The most valuable images are those of the witnesses.
- **Freeze at the threat.** Let the group maintain small movements—shifting
  weight, gesturing, leaning—until the critical threat stops everything.
  The contrast from bustle → stillness supplies punctuation.
- **Movement = motivation.** Nobody crosses a room without an inner
  impulse: moving toward something or away from it. Strong, motivated
  actions include closing in (escalation), turning away (contempt or
  hiding face), standing up when the other person is sitting (fighting for dominance),
  sitting down mid-conflict (paradoxical power), stopping at a doorway
  (threshold = decision point), and starting to pack (delivering
  an ultimatum through the body).
- **The strong are still and quiet; the weak fidget and shout.** Danger
  registers through the tension of everyone around the dangerous person.
  Do not telegraph a threat with ominous pauses or slow-motion turns—
  real-world violence arrives without a warning cue.
- **Wear accumulates.** If the story gradually exhausts a character,
  let that exhaustion accumulate physically—duller, heavier, slower—
  Never reset between scenes.

---

# Part 3 - Quality Control

## 12. Poor acting—how to identify and correct it in prompts

| # | Symptom | On-screen behavior | Prompt-level correction |
|---|---|---|---|
| 1 | Indicating emotion | Raised eyebrows and grimaces "illustrate" feelings | Stop directing the face; specify the objective and give the hands a task |
| 2 | Playing the result | The character plays the ending from the first second | Write only what the character knows now |
| 3 | Waiting for a cue | The face goes blank while the partner speaks | Start the reaction midway through the partner's line |
| 4 | One tactic | The scene stays in one register: all shouting or all pleading | Mark beats and assign a new tactical verb to each |
| 5 | Illustrative gestures | Gestures repeat words ("big"—arms spread) | Let gestures precede thought, contradict speech, or disappear |
| 6 | Unearned emotion | Tears or rage without preparation or a trigger | Build restraint → rupture; emotion must carry a cost |
| 7 | Body/backstory mismatch | A thug moves like a dancer; an addict has fresh, supple physicality | Define center of gravity, tempo, and accumulated wear |
| 8 | Implausibly polished speech | Street characters speak in complete literary sentences | Add interruptions, dropped endings, and repetition |
| 9 | Telegraphing violence | An ominous pause, squint, or slow turn announces an attack | Keep threats matter-of-fact; do not announce the violence |
| 10 | Synchronized ensemble | Everyone reacts identically at once | Stagger reactions in waves and vary their intensity |
| 11 | Empty pause | Silence contains no action | Fill it with assessment or physical business; otherwise cut it |
| 12 | Emotional reset | The character instantly recovers after an intense event | Carry the state and its aftermath into the next beat |
| 13 | Commenting on the role | Winking at the audience ("We all know this is funny") | Believe the situation completely; play comedy with total seriousness |
| 14 | Overacting in close-up | Overtly demonstrative expression | The tighter the shot, the less performance: let eyes and thought carry it |
| 15 | Lifeless eyes | Fixed gaze, no blinking or scanning, glassy emptiness | Apply Section 7 in full; living eyes are mandatory |

## 13. Performance scale (self-check)

- **0 — Mannequin.** Words are spoken, but no action is pursued.
- **1 — Reciter.** "Expressive" delivery, indicated emotions, and a body that illustrates words.
- **2 — Diligent.** An objective is discernible, but the performance has one tactic, delayed reactions, and empty pauses.
- **3 — Craftsperson.** Clear objective and beats, active listening, and appropriate physical behavior. Missing: subtext, unexpected tactics, and emotional carryover.
- **4 — Alive.** Continuous behavior, contrasting tactics, subtext at odds with speech, physically legible status, reactions before lines, and at least one unexpected but truthful choice.
- **5 — Magnetic.** Everything in "4," plus a paradox: funny and terrifying, cruel and charming, deceptive and moving. **Double-truth rule: at level 5, the character lives two realities simultaneously** (helping while resenting it; apologizing while defending themselves; loving while leaving). A single, unambiguous emotion can look synthetic in close-up.

Aim for 4+ in every hero shot. Any passage scoring 2 or below
must be rewritten before delivery.

## 14. Checklist before sending

- [ ] Every character on screen has an objective expressed as a verb directed at the scene partner
- [ ] Obstacles and stakes are present, with a real cost of failure
- [ ] There are 2–4 beat changes, visible through pauses, posture, tempo, or gaze
- [ ] Reactions begin before the partner finishes speaking; assessment is visible
- [ ] Every character has physical business; interruptions provide deliberate accents
- [ ] Changes in distance are motivated; the body expresses status
- [ ] Every tic has a trigger; every mask has a crack ("However, when X...")
- [ ] Eye behavior is explicit: glances, blink texture, catchlights, eyes preceding thought
- [ ] Paste the voice prompt verbatim for speech; omit it for silence
- [ ] Describe states, not transitions; omit wardrobe, camera, and color from the performance
- [ ] Ensemble reactions are staggered; strong = still, weak = fidgety
- [ ] Performance score: does this passage reach 4+?

---

# Part 4 - Complete example (fictional character, used as paradigm)

## 15. Master profile

```
Character performance by VIKTOR. A man in his early sixties, a retired night-shift taxi
driver and former amateur boxer; heavyset, thick-necked, soft around the middle.
His nose bridge is flattened, with old scar tissue above the brows. Seated
or standing, he holds his center of gravity low and steady, weight settled
through the whole foot. One engine drives him: decades of waiting—for passengers,
for rounds, for trouble—have made patience his weapon. Voice profile: a low,
rough, unhurried baritone with a working-class grain, delivered in plain,
restrained, short sentences. As the stakes rise, his voice becomes
slower and softer; he never speeds up. Key physical habits and tics:
he rolls an old coin across his knuckles while assessing a situation; when saying "no,"
he exhales slowly and audibly through his nose; when someone
lies to his face, he becomes completely still and applies pressure through long silences.
His default expression is a heavy-lidded mask of boredom concealing concentration.
Eye behavior: sleepy, hooded eyes with slow, deliberate blinks and constant,
quiet checks of the rearview mirror, hands, and exits; his eyes reach
the speaker a beat before his head turns. The gaze is dim but alive. Gait:
a heavy, rolling "old boxer's walk," with short, restrained steps and level shoulders,
hands loose but ready, never hurried. However, when someone near him
raises a hand, the sleepy mask vanishes for half a second: chin tucked,
hands halfway up, feet back in their old stance—then he catches
himself and awkwardly releases it. His face genuinely softens only
for stray dogs, which he feeds from his coat pocket.
```

**Voice (paste verbatim whenever VIKTOR speaks):** "A 60-year-old former boxer and
night-shift taxi driver with a working-class urban accent. A low, rough, unhurried
baritone; short, plain, restrained sentences with long, easy pauses;
calm, with a trace of a smile. The more serious things become,
the softer his voice—never louder."

## 16. Scene adaptation example

Scene: VIKTOR sits in a parked taxi at night; a nervous young passenger in the back seat
lies about having enough money for the fare.

```
VIKTOR sits motionless in the driver's seat, heavy and grounded, without turning.
He watches the passenger through the rearview mirror, his hooded eyes
moving quietly between the reflection, the passenger's hands, and the door lock. Blinks are rare and deliberate;
his gaze reaches the target a beat before his head moves,
returning to the mirror. An old coin rolls across the knuckles of the hand resting on the armrest,
slowly and evenly. As the passenger's story begins to
unravel, the coin stops mid-roll. He lets the silence hang, then slowly
exhales once through his nose and answers in a low, rough baritone,
more even and softer than before, never faster. Only when the young man's
voice cracks does the sleepy mask ease: a long exhalation, a slow
blink, and the coin starts rolling again—patience has, for now, chosen
goodwill.
```

Here, the seated position makes gait irrelevant, so its energy shifts
into stillness and the coin. Signature tics keep their triggers (coin =
assessment; stopped coin = interrupted action as punctuation; nasal exhalation =
refusal; stillness + silence = pressure on the liar). Eye behavior follows the
master profile but targets the mirror, hands, and door lock. Beat changes remain
visible (coin stops → silence → softer voice → softening). The voice prompt
stays unchanged and is pasted verbatim into the audio field.

---

# final axiom

1. Acting is an act under pressure, not a display of emotion.
2. Listening is more important than speaking; responding is more important than reciting.
3. Emotions are the result of battles won and lost, and they are costly.
4. The body is smarter than words: when text conflicts with the body, the audience believes the body.
5. The strong are still and quiet; the weak are busy and shouting. Exceptions themselves are events.
6. Every tic needs a trigger; every mask needs a crack.
7. Every scene is someone's failure. If no one loses, there is no play.
8. Subtext is not displayed; it escapes concealment.
9. Write about the state, not the transformation process; the model shoots "is", not "becomes".
10. When in doubt, cut it. Less acting = greater authenticity.

---

# Appendix: Performance Task Method (use "task" to drive performance instead of "emotion")

This appendix addresses a common failure in AI acting: **writing "sad" produces caricature or a lifeless face**. Give each character **tactics to pursue an objective**. Emotion emerges from the struggle and appears on screen, rather than in a list of adjectives.

## A.1 Core Principles

**Performance task = a character fully engaged in tactics to achieve an objective.**

- It is **not** a description of outward behavior ("a flicker in his eyes," "a frown," "he looks sad"). That prescribes the result and produces a lifeless face.
- It **need not involve** physical movement. Tactics can unfold entirely through the eyes: the same words look different when spoken under humiliation or in response to pleading. Someone arguing from conviction will **keep checking the other person's eyes** for a spark of trust, assess interest or disengagement, and **adjust to what they read**.
- **Eye movement is "doing".** The definition of being alive = the mind is visibly working on a task moment by moment.
- **Never use lighting tricks, such as catchlights, to rescue lifeless eyes.** The remedy is **to give the eyes a task**.

## A.2 The sequence (follow this order strictly)

**Step 0: Read the entire dialogue first.** Never invent a task from one line. The task lives in **the full exchange**: where it holds and where it breaks. Before directing any character, read every line spoken by **everyone**.

**Step 1: Shared scene direction.** A scene has **one** direction that **everyone** pursues, usually **without stating it**: a tacit agreement about how to get through this encounter. It is **not** the scene's dramatic function in the film (a reversal or theme). **Characters neither know nor play the film's purpose**; that purpose is fulfilled **through them**.

**Step 1a: Name the event from the ending.** Before naming it, **look at how the scene ends**. The last line or beat provides the key: use it to read the scene **backward**. Watch for **double-edged closing lines** that say one thing while meaning another.

**Step 1b: The event must include everyone present.** It must encompass **every character**, including silent or unconscious people, as participants in or mirrors of the same process. If anyone falls outside the event you have named, **the name is wrong**.

**Step 1c: Physical action provides the channel.** Keep the scene's surface activity ("routine rounds," "packing luggage") as its **physical action**. Each character pursues the shared event **through it**, with **a distinct visible physical channel**. An invisible task needs an expression the camera can read: the same event and terrain, different behavior.

**Step 2: Individual motivations—shared direction, different fuel.** Everyone advances the same scene direction, but **for their own reasons**. Motivation differentiates the performances while keeping the scene coherent. Several motivations may be plausible; **the director chooses one**. Given circumstances constrain the choice: someone already implicated **cannot play innocence**.

**Step 3: Personal objective—the character's own battle.** Derive it from motivation: what are they fighting to gain for themselves? Make it **ordinary, private, and playable**. **Never word it identically to the shared scene direction or turn it into a theme.**

**Step 4: Obstacle—the pressure against the shared direction.** Identify what could break the scene's thread at any moment: real feelings rising, or something too horrifying to treat as routine. **One crack can collapse the shared direction.** The audience feels this pressure because **nobody plays the emotion; everyone plays the effort to suppress it**.

**Step 5: Tactics—the actual performance task.** Describe the committed, moment-to-moment pursuit: **what is the character doing to the scene partner?** Treat the eyes as **purposeful action**: search for trust; check after each point whether it landed, sparked interest, or provoked contempt; steal a glance and withdraw before being caught; size someone up, remember them, compare inner feeling with outward behavior. Anchor beats **to the actual dialogue**. Where the script requires it, mark **the point where the fuel runs out and the sentence breaks**. That rupture delivers the scene.

## A.3 Performance task block (write in prompts)

```text
Performance task — [Character name] (fully absorbed in their tactics; the work happens in the eyes):
Scene direction (shared, not revealed): [one sentence]
Motivation (their fuel): [Why they push in this direction]
Objective: [What they are fighting to gain for themselves]
Obstacle: [What threatens the shared direction; what a crack would cost]
Tactics: [What they do to the scene partner; describe eye behavior as action]
Beat by beat:
— "[Original dialogue]" — [verb directed at the partner + what the eyes check]
— "[Original dialogue]" — [verb + purposeful eye behavior]
— [Where the sentence breaks]
(Safeguard: Keep the gaze engaged in the task—never dull, blank, or unfocused; maintain natural blinking.)
```

**Rules**:

- Direct the verb at the **scene partner**; do not use emotional descriptors as instructions ("sadly," "nervously").
- No facial choreography ("eyebrows raised", "mouth trembling") - external movements are allowed only in the form of "safety sentences".
- **No one plays the emotion, everyone plays the direction**, the audience receives feelings through pressure.
- Retain **one safeguard sentence against lifeless eyes**; this is allowed and recommended for AI generation.
- **Every character on screen needs living eyes**, including silent listeners. Their task must also be real ("decide whether he means it," "wait for the punchline," "hold the atmosphere").

## A.4 Contrast pairs (use +/− mirroring to build a two-person scene)

Build a two-person scene around **contrast**: give each character a positive and a negative trait, mirrored by the partner. **One axis matters most**; that is the contrast the audience reads.

- **Rule 1**: Give each character a + and a −, **the opposite of the partner's**.
- **Rule 2**: **Identify the scene's key axis**. That opposition carries the scene; other traits add color.
- **Rule 3**: Both characters still pursue **the same scene direction**. Contrast lives **beneath** that shared direction and leaks through tactics and gaze. For the indifferent person, "routine" is genuine; for the invested person, "routine" is armor that can crack.
- **Rule 4**: Motivation grows out of +/− structures and events.
- **Rule 5**: **A surface trait is often the scar left by its opposite.** "Not caring" can mean hope has died, rather than that concern never existed. **Direct the history, not the surface.**

## A.5 Boundary with the EMOTION layer

- This appendix governs **action intention**: what the character wants, from whom, through which tactics, and what the eyes are checking.
- `EMOTION SKILL.md` governs **emotional propositions and beats**: how the character processes events within a relationship, inner and outer emotional lines, gaze targets, and the vocal envelope.
- **Write both layers; neither replaces the other.** First use this appendix to establish "what the character is doing," then EMOTION to establish "what it does to them." Place the performance task in block 8 of `PROMPT-DOCTRINE SKILL.md` and pass it with the emotion layer to CINEDANCE for synthesis.

## A.6 Common failures

- Create tasks from one sentence, not the entire dialogue → Reread the entire play first.
- Assigning the plot/theme of the film to a character → The character never plays the purpose of the film.
- Conflating shared scene direction with personal objectives → Keep the direction shared and the objectives private and distinct.
- Ignoring given circumstances when choosing motivation (playing innocence despite already being implicated) → Derive the motivation again.
- Choreographing eyes or facial muscles instead of giving the gaze purposeful action → Rewrite as a verb directed at the scene partner.
- Using emotional adjectives as direction → Replace them with tasks that can generate the emotion.

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
