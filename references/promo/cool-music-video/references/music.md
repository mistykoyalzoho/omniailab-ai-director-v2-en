---
name: omniailab-promo-cool-music-video-music
description: "Retro trend collage music execution"—— Cool music video (15 second horizontal screen) Details of the direction: Music is the upstream of the shots, character movements and text animations, not the last piece of "ambient music".
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
Open source warehouse: https://github.com/tomatoparkdao/omniailab-ai-director
Operation manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Retro trend collage music execution

Music is the upstream of shots, character movements and text animations, not the last piece of "ambient music".15 Seconds must be like a highly completed miniature song: with an opening identity, continuous vocal content, memorable Hook, at least once flow or arrangement changes,Hook Return and clear end. When music information is missing, only allow users to select "original songs" / Purely instrumental music BGM / "Upload reference music"; no longer confirm lyrics after selection,Hook Or screen words.

When the user selects an original song but does not specify a genre, the default **K-pop hip-hop / K-hip-hop / trap-rap performance track**, giving retro collages, high-fashion character performances and large-character packaging a clear rap progression and melody Hook. explicitly specified by the user dark-pop, post-punk, boom-bap or other directions, but still retain the integrity of 15 Second song structure. Do not write "imitation of a real artist"; only describe rhythm, melody, vocals, arrangement and performance characteristics.

## 15 Eight-bar second structure

default 4/4, 128 BPM; 8 Small savings equal 15 Second.K-pop hip-hop Used by default 128 BPM double-time grid / 64 BPM half-time body feel, which can quickly cut the scene while retaining the rap placement. Write according to the following timeline `Music Prompt`, and bind each segment to a camera, action, and font:

1. **Bar 1|0.0–1.875s|Intro tag**: Use producer style vocal tag, aspirate, short sample or 4–6 Sound Master motif Establish an identity; don't overload the low frequencies at first.
2. **Bars 2–3|1.875–5.625s|Rap A**: Two consecutive rap lyric, one compact to use straight-sixteenth pocket, the next line is changed to segmentation or triplet cadence; The two semantics are connected, not isolated slogans.
3. **Bar 4|5.625–7.5s|Pre-hook lift**:reduce 808 or kick, using ascending melody, harmonic rise, and backbeat clap Or half-beat pause rap push Hook.
4. **Bars 5–6|7.5–11.25s|Melodic / chant Hook**: two sentences short Hook, using question-and-answer relationships, clear intervals and multi-layered vocals; the second sentence responds to the first sentence and cannot just be a mechanical copy of the same sentence.
5. **Bar 7|11.25–13.125s|Beat switch / response**: Only change one key fulcrum, such as removing kick, switch 808 Rhythm, short half-beat or join crowd response;Keep the same song and don't suddenly change it to an unrelated genre.
6. **Bar 8|13.125–15.0s|Final Hook tag**: Hook Keywords, main motif, character movements and final words return in the same shot; the last shot is used bass hit,short vocal tail, tape stop or clean hard stop Complete closing, no fading out, no hanging loop.

The camera can cut twice within a bar, but it cannot destroy these six musical functions. User music is obviously not 128 BPM when, press true BPM Rework paragraphs; don't fake beats just to fit a template.

## K-pop hip-hop / Rap Arranger skeleton

- **Groove**:default 128 BPM double-time / 64 BPM half-time;You can also choose according to your temperament 94–108 BPM boom-bap pocket or 136–148 BPM modern trap grid. Do not fix all items to the same BPM.
- **Drums**: short and heavy kick set aside vocal space;half-time host snare/clap If it falls on the third beat, you can add very light ghost clap; hi-hat by 1/8 or 1/16 as the base, only at the end of a sentence, transition or ad-lib do before 1/32 roll, don't roll the whole way.
- **808 / bass**:use 3–4 Each root note forms an audible low-frequency trend, with at least one short portamento or octave answer;kick and 808 Stagger, don't keep the same bass covering the lyrics.
- **Main motif**: 4–6 Sound, hummable, ups and downs of question and answer motives; priority is given to minor pentatonic scale or natural minor,Hook It can be made with a semitone approaching tone before K-pop type tension. The first sentence jumps in first, and the second sentence answers down and falls back to the tonic or fifth. Do not write random notes with no direction.
- **Section contrast**: Rap Sections maintain negative space for bass and dry drums;pre-hook Pull out a low-frequency layer and lift the melody;Hook Add harmonies, width and attack layers;beat switch Replaces only one rhythmic pivot; eventually Hook Recycler motif.
- **Sound palette**: from short brass stab,Metal pluck, distorted electric piano, sliced ​​vocals, tape rewind, copier style percussion selected 2–3 kind, don't pile up all the sounds at the same time. The sound should be sharp, stylish, and performable, not cheap. EDM preset Or a wall of melodic noise.

## Rap flow with lyrics

Original rap / K-pop hip-hop Default write **5–7 Practical and performable lyrics**, instead of just writing two or three screen slogans. Suggested format:

```text
Rap A1: "[8–12 audible syllables to create a character/conflict]"
Rap A2: "[8–12 audible syllables, semantically advanced and related to A1 Inside bet or tail bet]"
Pre-hook: "[4–7 syllables, ascending or leaving suspense]"
Hook 1: "[3–6 syllables, the most memorable word]"
Hook 2: "[3–6 syllable, answer Hook 1]"
Response / ad-lib: "[2–5 syllables, optional]"
Final tag: "[3–6 syllables, recycling master Hook]"
```

Rap A1 and A2 It must be the continuous meaning of the same paragraph, and write at least one set of internal rhymes and one set of final rhymes; give priority to strong consonants, clear vowels and natural English word order, and do not generate meaningless short sentences for the sake of rhyme.A1 The accent can be closer to the forebeat,A2 At least one time it fell early snare before or across the bar line to form push-pull. two rap Switch at least once cadence: straight sixteenth → triplet, short long → long, short, or dense syllables → Half-beat pause. Keep a very short breath at the end of the sentence and don't cram all the syllables into a machine gun.

The amount of lyrics and on-screen text are two different things: Singing/Rap can have 5–7 OK, the picture is still extracted from the lyrics and plot 3–6 The most visually valuable English phrase. Don't subtitle all lyrics verbatim.

## Hook Hard rules with good melodies

- Hook Use "main clause" + "Response Sentence," two short sentences that differ in rhythmic contours but share a core interval or key word.
- The main melody must have a clear highest note, direction and landing point; it cannot just be repeated at the same pitch, nor can it randomly change notes every beat.
- Rap Mainly based on rhythm,pre-hook Let the pitch range expand,Hook re-enter chant-singing or melodic rap; The changes in roles must be heard in these three paragraphs.
- final Hook Add an octave lower double, third degree/Fifth harmonic or short left and right channels ad-lib, but the lead singer is still in the center and cannot be covered by the harmonies.
- mix hold vocal Front, clear consonants, short, dry space;rap Use a mono master track and a few rhyme-word doubles, Hook Just expand the width. Don't cover the consonants corresponding to the mouth shape with low frequencies.

## Other music routes

- **Dark-pop / Cyber-grunge**: 116–124 BPM;Sexy minor or Dorian key, distorted but singable motif,Dry kick, wide but not excessive bass; Still arranged rap-like rhythmic verse or continuously lyric phrase, Hook Add an octave lower and the harmony, and take a break in the middle of the beat.
- **Boom-bap / Underground Rap**: 94–108 BPM; swing Make it light, not baggy,kick/snare Leave the head to click, sample slices and bass line form question and answer; two verse flow Not exactly in sync.
- **Post-punk / Breakbeat**: 124–132 BPM;dry drums, monobass, short guitar or metal motif, backbeat syncopation and a drum kit fill;The human voice can be pronounced calmly, but it still requires continuous sentences and memorability. refrain.
- **Instrumental BGM**: Write clearly `instrumental only, no vocals, no lyrics`; still needed 4–6 Sound Master motif, low-frequency root note, drum group layer, mid-range change,Hook The equivalent instrumental return and final landing point must not be repeated from beginning to end.

## Gender, voice and performance

The voice line must follow the character reference: obviously the male protagonist is used `male / masculine timbre`, obviously the female protagonist uses `female / feminine timbre`, multiple people are assigned according to actual roles, and only used when it is difficult to judge. `neutral timbre`. Male characters may not be written as female by default, nor may they 15 There is no reason to change the voice line in the middle of the second.

Write clearly vocal delivery: low/Bright and close to the ear/release, relax/Aggression, articulation position, breath and ad-lib Way.Rap It's not "reading words while standing": mouth shape, jaw, shoulders, gestures, steps, turns and sudden stops must be followed syllable stress, rhyme word, snare, 808 and breath gap synchronous.

## Music to picture mapping

- intro tag / motif → The first shot establishes the character and main character family;Rap A stress → Active character movement and short hard cuts;cadence switch → Change camera distance, direction or split screen structure.
- pre-hook lift → The character suddenly stops, the camera hovers, or the text returns to clarity;Hook 1/2 → Hero type main clause/The response sentences are pressed on the screen one by one;beat switch → Scenes, scenes and layouts change simultaneously.
- kick/808 → Stepping, landing, shoulder-to-shoulder turning, wide-angle push or vertical pull;snare/clap → Text enlargement, overprint return, shoulder pressing or flash white hard cutting.
- hi-hat roll → Text edges are slightly shaken, frames are skipped, and characters are reorganized;rhyme word double → Same word Print plate laminated;final tag → The final word is pressed on the screen and hard cut.

## failure mode

In any of the following situations, the instructions must be rewritten before generating: only 2–4 an isolated slogan;rap No continuity semantics, intension/tail bet or cadence change;Hook There are no questions and answers, top notes or landing points; the main melody only repeats the same pitch; the drum kit remains unchanged from beginning to end;808 There is only one sustained root note;K-pop It is only written as "big production, very catchy" but there is no paragraph comparison; the gender of the vocals does not match the role; the lyrics are too dense to breathe; the ending fades out, hangs in the air, or is cut off hard.

## 

- [Sound On Sound — How To Make It In K-Pop](https://www.soundonsound.com/techniques/how-make-it-k-pop) Hook/
- [Berklee — BTS and Beyond: What K-Pop Does Differently](https://www.berklee.edu/global-initiatives/news/bts-and-beyond-what-k-pop-does-differently): K-pop  K-hip-hop, K-R&B  Hook
- [Kyle Adams — On the Metrical Techniques of Flow in Rap Music](https://doi.org/10.30535/mto.15.5.1): rap flow Key to this include the placement of stressed syllables, rhyming syllables, and syntax within the time signature, and how these parameters form new rhythmic layers.

---
> © OmniAiLab | Developer:Mochiball | OmniAiLab AIDirector's full version (omniailabx.com) — Unauthorized reproduction, transmission or redistribution is prohibited.
