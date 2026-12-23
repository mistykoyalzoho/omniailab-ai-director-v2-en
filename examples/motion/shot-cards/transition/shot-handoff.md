---
name: omniailab-motion-shot-transitions
Six types of description: shot transitionss - push flow white, direct flight through dark background, virtual focus relay, black field card, whip-pan lens throw, mask-wipe through window (including depth model), select according to energy gap
version: 2.4.0
author: OmniAiLab
developer: Mochiball
agent_created: true
source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
user_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
---

# Shot transitions

Applicable: Any joint between two shots (technique card, after arranging the shots in the storyboarding stage, select one pattern one by one)
Duration: n/a (technique card; see the parameter table for the number of frames occupied by various types, and draw it from the budget of adjacent shots)
Energy: n/a (skill card, does not occupy energy slot)

## Intent
Each lens card in the library only cares about its own entrance and ending, and there is no vocabulary for "how to connect" between mirrors——
Exposed seams will leak out the cinematic feel created shot by shot. Recognized as an excellent launch film
(Linear Releases/Agent, 2026-07-11 frame extraction reverse) There is no naked cut in the whole process:
Changing scenes either relies on deep travel, focus relay, or blackfield word cards to accumulate energy.

## Choose among six variants

| Variant | Method | Applicable transitions |
|----|------|----------|
| A promotes flow white flash-cut| The front camera is pushed forward, and a layer of white flash is straddling the cut point to cover the page change.| Pages with interactive penetration and similar energy → Pages (already in the library, included)|
| B direct flight through dark background| The camera pushes out the foreground in the direction of movement → the pure dark background slides for a few frames → the background zooms in from the depth of field, a take does not cut| High-energy → high-energy scene jump; the main transition of the entire film in dark tones|
| C virtual focus relay| The foreground slides out of the focus plane (blur gradually deepens) and the background is brought into focus in the opposite direction. The focus is the editing point.| Block → Block within the same page; segmentation of document/long page tour|
| D black field character card| The front mirror fades into black at the end, the word card typewriter/ appears, and then the rear mirror is handed over.| Chapter-level segmentation + breathing position two-in-one (dark background variant of paper word cards)|
| E whip-pan mirror| The camera pans sideways to the next scene, and the motion in the middle is blurred to the point of being unrecognizable, and the scene is changed by blurring the frame.| Fast-paced function segment continuous play (high energy → high energy brisk style, faster than B style frame saving)|
| F mask-wipe through window| The real elements (cards) on the page are enlarged into a full-screen window, and new scenes grow out of the window and take over.| Semantic seam: function overview → details of the function ("Click on this card to enter its world")|

## Parameters
| Parameter | Typical value | Tuning guidance |
|------|--------|----------|
| A flash-cut | `components/FlashCut.tsx`, from = tangent point − 5 , 5f on both sides| For details on usage, please refer to the typing screening card; the white flash only covers hard cutting and is not suitable for decorative lighting effects (Q4)|
| B Dark background gliding| The front lens is launched 8 – 12f → dark background 4 – 8f → the rear view zooms in 10 – 14f; the rear view starts to focus from scale ~ 0.6 + blur| The dark background segment cannot be completely black - keep the background micro-gradient/dust spots to make "still moving" perceptible; the sliding frame is too long to be read as a fragment, > 10f must have moving elements; the rapid movement of the introduction/incoming lens can be included`<CameraMotionBlur>`(See the Deal Flying In Motion Blur line for parameters)|
| B movement direction| Exit and enter in the same direction (the front mirror pushes out to the right → the rear view comes in from the right), and the speed curve is continuous and does not swing back.| If the direction is not connected, it will be read as two pieces of hard work; the reference piece Releases is one piece of take in the whole process. The secret is that the direction is continuous.|
| C focus exchange| Foreground blur 0 → 8px while background 8px → 0, cross window 10 – 16f; two scenes staggered 2 – 4f start| Starting from the same frame reads as if the entire screen is blurred; the shallow depth of field should run through the paragraph rather than appear suddenly (DoF language is used first and then used)|
| D black field character card| The front mirror fades out 6 – 10f → the character card segment (parameters go to the paper character card, and the background color is changed to dark background) → the rear mirror 6 – 10f fades in| The text color of the dark background font card should use the page background color (light color) / constant width fonts so that it does not look like an error pop-up window; a 30s piece of D style ≤ 2 times, more rhythm breaks|
| E Basic model of throwing mirror| hold ≥ 20f at both ends → Swing 8f across about 1.5 screen (ease-in-out steep curve) → Place directly;`<CameraMotionBlur shutterAngle={200} samples={8}>` Only the swing section is included| The span is configured according to "peak speed ≥ 300px/f". If the span is insufficient, the scene change will not be revealed; the two scenes are spliced on the same horizontal line (the page space is the same as y), and it will stop after the span is completed.|
| E mirror swing emergency brake model| Use 30% time for the front 70% distance (blurred section) → 30% distance for the back ease-out long tail ~ 48f slide into position| It is suitable for shots whose landing point is "the content to be read" - the long tail gives the audience a slope to catch up; long tail > 60f steals the rear mirror to enter, it is better to be short than long|
| F through window| The element 45f is enlarged to full screen (single segment bezier), the new scene in the window is zoomed in reverse compensation from ~ 0.42 to 1, and the first half of the element face fades out (opacity 1 − t · 2.2)| The window geometry and the window interior must be driven synchronously (the same t), and the asynchronous reading is a cross-section; the enlarged element uses a high-definition texture (Q2, the whole process is close-up)|
| F Window depth model portal-wipe| Window magnification 40f uses bezier(0.7,0,0.3,1) first slowly and then quickly; inside the window**Only 2 layer**Parallax (distance full page reduction factor 0.08 + close-up 2 card 0.3, without adding blur), after the window is completed, 8f slow stop → still ≥ 30f read the new scene| The number of layers/spread is the key to readability - 3 layer + 0.85 spread + blur The version is cut, converged and passed; you must really stop after wearing it, the parallax floats and keeps stealing the rear mirror reading|

## Known pitfalls
- Mark the transitions seam by seam at the storyboard stage (write them in the "Key Motion Effects" column), and add them in the shot-by-shot stage.
  It is equivalent to moving frames across the board - the frames occupied by the transition are removed from the budget of adjacent shots. The rules are the same as the hold budget (R3).
- The two styles of B/C are borrowed from the frame extraction reverse of Linear release (2026-07-11, evolution wheel # 3),
  Non-user precedent - it is a default suggestion, not an order. If it conflicts with the precedent, the precedent will take precedence.
- The B style has high requirements for the source material: the background scene is enlarged head-on = the texture is enlarged and low-magnification screenshots are passed first
  Aesthetic guidelines Q2's high-resolution rasterization technique continues
- Transitions are not superimposed: only one pattern is used for one seam; B pattern is added to the dark background and flash is added to the white flash to read as cross-over
- E/F parameters are adjusted by placeholder material + real material, non-user
  Practical precedents - single case precedents, which take precedence when they conflict with precedents; E basic model/emergency brake model
  Choose one of two types of rear mirror (rear mirror comes with built-in dynamic effects → basic model; rear mirror relies on content to speak for itself → emergency braking model),
  Mixing two formulas on the same piece will count both formulas once.
- The semantics of the new scene in the F-style window should be the "details world" of the clicked element (actual contact with the real details page
  Screenshot) - Stuffing irrelevant scenes into the window breaks the semantics and reduces it to fancy erasure.
- F depth model parameters are the starting point for grayscale occupancy adjustment and have not been verified with real materials;
  Reference implementation reference-implementations/transition/shot-handoff/PortalWipeV2.tsx

## Reference implementation
A type: project/src/demo/Main.tsx flash-cut layer (component`components/FlashCut.tsx`);
B type (direct flight through dark background): reference-implementations/transition/shot-handoff/DarkTunnelTransition.tsx;
C type (virtual focus relay): reference-implementations/transition/shot-handoff/FocusHandoffTransition.tsx;
D type (black field character card): reference-implementations/transition/shot-handoff/BlackCardTransition.tsx;
E type (whip mirror throw): reference-implementations/transition/shot-handoff/WhipPanReal.tsx / WhipBrakeReal.tsx;
F type (mask erase): reference-implementations/transition/shot-handoff/MaskWipeReal.tsx (same catalog as depth model PortalWipeV2.tsx).

---
> © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) - Unauthorized copying, distribution, or redistribution is prohibited.
